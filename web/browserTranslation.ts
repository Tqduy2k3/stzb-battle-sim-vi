interface LocalTranslator {
  translate(text: string): Promise<string>;
  destroy(): void;
}

interface LocalTranslatorFactory {
  create(options: { sourceLanguage: string; targetLanguage: string }): Promise<LocalTranslator>;
}

/** Translate only the marked catalog text, keeping the original available. */
export function bindBrowserTranslation(modal: HTMLElement): void {
  const button = modal.querySelector<HTMLButtonElement>('.sd-translate');
  const status = modal.querySelector<HTMLElement>('.sd-translate-status');
  const paragraphs = Array.from(modal.querySelectorAll<HTMLElement>('[data-sd-original]'));
  if (!button || !status || paragraphs.length === 0) return;

  const originals = paragraphs.map((paragraph) => paragraph.textContent ?? '');
  let translated: string[] | undefined;
  let showOriginal = true;

  button.addEventListener('click', async () => {
    if (!translated) {
      const factory = (globalThis as typeof globalThis & { Translator?: LocalTranslatorFactory }).Translator;
      if (!factory) {
        status.textContent = 'Trình duyệt này chưa hỗ trợ dịch tại chỗ. Bạn có thể chọn đoạn văn rồi dùng chức năng dịch của trình duyệt.';
        return;
      }
      let translator: LocalTranslator | undefined;
      button.disabled = true;
      status.textContent = 'Đang dịch. Lần đầu trình duyệt có thể cần tải gói ngôn ngữ.';
      try {
        translator = await factory.create({ sourceLanguage: 'zh', targetLanguage: 'vi' });
        const result: string[] = [];
        for (const original of originals) result.push(await translator.translate(original));
        translated = result;
      } catch {
        status.textContent = 'Chưa dịch được. Bạn có thể thử lại hoặc đọc bản gốc.';
        return;
      } finally {
        translator?.destroy();
        button.disabled = false;
      }
    }

    const localized = translated;
    showOriginal = !showOriginal;
    paragraphs.forEach((paragraph, index) => {
      paragraph.textContent = showOriginal ? originals[index] : localized[index];
      paragraph.lang = showOriginal ? 'zh-CN' : 'vi';
    });
    button.textContent = showOriginal ? 'Dịch bằng trình duyệt' : 'Xem bản gốc';
    status.textContent = showOriginal ? '' : 'Bản dịch tự động. Có thể đối chiếu thuật ngữ và số liệu với bản gốc.';
  });
}
