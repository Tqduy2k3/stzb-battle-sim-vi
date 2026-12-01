using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Net.Sockets;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;

internal static class WindowsLauncher
{
    private const int Port = 17419;
    private const string Host = "127.0.0.1:17419";
    private const string Url = "http://" + Host + "/";
    private const string Title = "Mô phỏng trận đấu – Bản Việt";

    private static readonly Dictionary<string, string> Types = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) {
        { ".html", "text/html; charset=utf-8" }, { ".js", "text/javascript; charset=utf-8" },
        { ".css", "text/css; charset=utf-8" }, { ".json", "application/json" },
        { ".webmanifest", "application/manifest+json" }, { ".png", "image/png" },
        { ".jpg", "image/jpeg" }, { ".jpeg", "image/jpeg" }, { ".webp", "image/webp" },
        { ".svg", "image/svg+xml" }, { ".ico", "image/x-icon" }, { ".mp4", "video/mp4" },
        { ".webm", "video/webm" }, { ".woff2", "font/woff2" }, { ".woff", "font/woff" },
        { ".txt", "text/plain; charset=utf-8" }, { ".md", "text/plain; charset=utf-8" },
    };

    [STAThread]
    private static void Main()
    {
        Application.EnableVisualStyles();
        bool first;
        using (var instance = new Mutex(true, @"Local\StzbVietWindowsLauncher", out first))
        {
            try
            {
                if (first) Run();
                else OpenBrowser();
            }
            catch (Exception ex)
            {
                MessageBox.Show("Không mở được trình mô phỏng.\n\n" + ex.Message, Title,
                    MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }
    }

    private static void OpenBrowser()
    {
        Process.Start(new ProcessStartInfo(Url) { UseShellExecute = true });
    }

    private static void Run()
    {
        using (Stream input = Assembly.GetExecutingAssembly().GetManifestResourceStream("web.zip"))
        using (var archive = new ZipArchive(input, ZipArchiveMode.Read))
        using (var menu = new ContextMenuStrip())
        using (var tray = new NotifyIcon())
        {
            var entries = new Dictionary<string, ZipArchiveEntry>(StringComparer.Ordinal);
            foreach (ZipArchiveEntry entry in archive.Entries)
            {
                if (!entry.FullName.EndsWith("/")) entries.Add(entry.FullName, entry);
            }

            var listener = new TcpListener(IPAddress.Loopback, Port);
            listener.Start();
            try
            {
                var accept = new Thread(delegate()
                {
                    while (true)
                    {
                        TcpClient client;
                        try { client = listener.AcceptTcpClient(); }
                        catch (SocketException) { return; }
                        catch (InvalidOperationException) { return; }
                        TcpClient connection = client;
                        ThreadPool.QueueUserWorkItem(_ => Handle(connection, entries));
                    }
                });
                accept.IsBackground = true;
                accept.Start();

                menu.Items.Add("Mở trình mô phỏng", null, delegate { OpenBrowser(); });
                menu.Items.Add("Thoát", null, delegate { Application.ExitThread(); });
                tray.Icon = SystemIcons.Application;
                tray.Text = Title;
                tray.ContextMenuStrip = menu;
                tray.DoubleClick += delegate { OpenBrowser(); };
                tray.Visible = true;
                OpenBrowser();
                Application.Run();
            }
            finally
            {
                tray.Visible = false;
                listener.Stop();
                // Active readers finish before the shared archive is disposed.
                lock (entries) { }
            }
        }
    }

    private static void Handle(TcpClient client, Dictionary<string, ZipArchiveEntry> entries)
    {
        using (client)
        {
            client.ReceiveTimeout = 5000;
            client.SendTimeout = 10000;
            try
            {
                NetworkStream stream = client.GetStream();
                string request = ReadHeaders(stream);
                if (request == null) return;
                string[] lines = request.Split(new[] { "\r\n" }, StringSplitOptions.None);
                string[] firstLine = lines[0].Split(' ');
                if (firstLine.Length != 3) return;
                bool head = firstLine[0] == "HEAD";
                if (!head && firstLine[0] != "GET") { Send(stream, "405 Method Not Allowed", 0, null, null); return; }
                if (!String.Equals(Header(lines, "Host"), Host, StringComparison.OrdinalIgnoreCase))
                {
                    Send(stream, "400 Bad Request", 0, null, null);
                    return;
                }

                string rawPath = firstLine[1].Split('?')[0];
                if (!rawPath.StartsWith("/", StringComparison.Ordinal)) return;
                string path = Uri.UnescapeDataString(rawPath.Substring(1));
                if (path.Length == 0) path = "index.html";
                ZipArchiveEntry entry;
                if (!entries.TryGetValue(path, out entry))
                {
                    Send(stream, "404 Not Found", 0, null, null);
                    return;
                }

                string type;
                if (!Types.TryGetValue(Path.GetExtension(path), out type)) type = "application/octet-stream";
                long total = entry.Length;
                long start = 0, end = total - 1;
                string range = Header(lines, "Range");
                bool partial = !String.IsNullOrEmpty(range);
                if (partial && !ReadRange(range, total, out start, out end))
                {
                    Send(stream, "416 Range Not Satisfiable", 0, type, "bytes */" + total);
                    return;
                }
                int length = checked((int)(end - start + 1));
                Send(stream, partial ? "206 Partial Content" : "200 OK", length, type,
                    partial ? String.Format(CultureInfo.InvariantCulture, "bytes {0}-{1}/{2}", start, end, total) : null);
                if (head || length == 0) return;

                var bytes = new byte[length];
                lock (entries)
                {
                    using (Stream body = entry.Open())
                    {
                        var skip = new byte[8192];
                        long left = start;
                        while (left > 0)
                        {
                            int count = body.Read(skip, 0, (int)Math.Min(left, skip.Length));
                            if (count == 0) return;
                            left -= count;
                        }
                        for (int offset = 0; offset < length;)
                        {
                            int count = body.Read(bytes, offset, length - offset);
                            if (count == 0) return;
                            offset += count;
                        }
                    }
                }
                stream.Write(bytes, 0, bytes.Length);
            }
            catch (IOException) { }
            catch (SocketException) { }
            catch (ObjectDisposedException) { }
            catch (UriFormatException) { }
        }
    }

    private static string ReadHeaders(Stream stream)
    {
        var bytes = new byte[16384];
        int length = 0, checkedInto = 0;
        while (length < bytes.Length)
        {
            int read = stream.Read(bytes, length, bytes.Length - length);
            if (read == 0) return null;
            length += read;
            for (int i = checkedInto; i + 3 < length; i++)
            {
                if (bytes[i] == 13 && bytes[i + 1] == 10 && bytes[i + 2] == 13 && bytes[i + 3] == 10)
                    return Encoding.ASCII.GetString(bytes, 0, i);
                checkedInto = i + 1;
            }
        }
        return null;
    }

    private static string Header(string[] lines, string name)
    {
        string prefix = name + ":";
        foreach (string line in lines)
        {
            if (line.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
                return line.Substring(prefix.Length).Trim();
        }
        return null;
    }

    private static bool ReadRange(string value, long total, out long start, out long end)
    {
        start = 0;
        end = total - 1;
        if (total == 0 || !value.StartsWith("bytes=", StringComparison.OrdinalIgnoreCase)) return false;
        string[] parts = value.Substring(6).Split('-');
        long n;
        if (parts.Length != 2) return false;
        if (parts[0].Length == 0)
        {
            if (!Int64.TryParse(parts[1], out n) || n <= 0) return false;
            start = Math.Max(0, total - n);
            return true;
        }
        if (!Int64.TryParse(parts[0], out start) || start < 0 || start >= total) return false;
        if (parts[1].Length == 0) return true;
        if (!Int64.TryParse(parts[1], out n) || n < start) return false;
        end = Math.Min(n, end);
        return true;
    }

    private static void Send(Stream stream, string status, long length, string type, string contentRange)
    {
        string headers = "HTTP/1.1 " + status + "\r\nConnection: close\r\n"
            + "Content-Length: " + length.ToString(CultureInfo.InvariantCulture) + "\r\n"
            + "Cache-Control: no-cache\r\nX-Content-Type-Options: nosniff\r\nAccept-Ranges: bytes\r\n"
            + (type == null ? "" : "Content-Type: " + type + "\r\n")
            + (contentRange == null ? "" : "Content-Range: " + contentRange + "\r\n")
            + "\r\n";
        byte[] bytes = Encoding.ASCII.GetBytes(headers);
        stream.Write(bytes, 0, bytes.Length);
    }
}
