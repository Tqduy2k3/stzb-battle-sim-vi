/**
 * 声明（非官方身份 / 素材版权 / 使用限制 / 侵权处理）：把 `NOTICE.md` 的条款搬进页面。
 *
 * 两个入口（`web/main.ts` 接入）：
 *  - 底栏「声明」按钮（随时可查）
 *  - 首次进入自动弹一次（水位 `stzb_disclaimer_seen`）
 *
 * ⚠️ 口径必须与 `NOTICE.md`、`README.md` 顶部「声明」块保持一致（三处同步，见 `NOTICE.md` §八）：
 *    - 非官方：与网易公司及其关联方无关，未获授权；
 *    - 素材（名称 / 立绘 / 标识 / 战法文案 / 数值）版权归权利方，**不适用 MIT**，MIT 只覆盖自编代码；
 *    - 本站与仓库**确实包含**官方素材，仅用于功能演示，不得再分发 / 训练模型；
 *    - 严禁任何形式的盈利；权利人可通过 Issue 联系，收到通知立即下架。
 *
 * 视觉全部复用主站既有骨架与变量：`.modal-mask / .modal / .m-head / .m-close / .m-body`
 * （与公告栏、武将详情、教程、预设同一套）。
 */
import { SITE_VERSION } from './changelog';

/** localStorage 水位：声明**已展示**过（只在第一次进入时自动弹一次） */
export const DISCLAIMER_SEEN_KEY = 'stzb_disclaimer_seen';

/** 仓库与联系入口：权利人异议处理用（只写仓库根，不写死分支名，避免默认分支改名后失效） */
export const REPO_URL = 'https://github.com/ybytlai78-dev/stzb-battle-sim';
export const ISSUE_URL = `${REPO_URL}/issues`;

/** 声明正文（纯函数，便于直接断言） */
export function renderDisclaimerBody(): string {
  return `
    <p class="dp-lead">
      Đây là dự án nghiên cứu và học tập <strong>không chính thức</strong> do người chơi tự làm.
      Dự án không liên kết với <strong>NetEase và các bên liên quan</strong>, đơn vị phát triển và vận hành
      trò chơi <cite>率土之滨</cite>, và chưa được họ cấp phép, công nhận hay tài trợ.
      Dự án không phải ứng dụng trò chơi, máy chủ riêng hay công cụ gian lận, không cung cấp dịch vụ trò chơi
      và không mạo danh ứng dụng chính thức.
    </p>

    <h4 class="dp-h">1. Bản quyền tư liệu</h4>
    <ul class="dp-list">
      <li>Tên gọi, tướng, hình minh họa, biểu trưng, mô tả chiến pháp, chỉ số và bảng dữ liệu chính thức của <cite>率土之滨</cite> thuộc về chủ sở hữu quyền.</li>
      <li><strong>Giấy phép MIT không áp dụng cho các tư liệu này.</strong> Giấy phép chỉ áp dụng cho mã do dự án tự viết.</li>
      <li>Trang web và kho mã có chứa <strong>tư liệu chính thức</strong>, gồm ảnh tướng và ảnh đại diện từ CDN của NetEase, biểu trưng 「率」, cùng dữ liệu và văn bản từ các trang công khai và dữ liệu JSON trên máy chủ chính thức.
        Tư liệu chỉ dùng để minh họa tính năng của dự án. Vui lòng không dùng ngoài dự án, phân phối riêng, huấn luyện mô hình hoặc xây dựng tập dữ liệu.</li>
    </ul>

    <h4 class="dp-h">2. Giới hạn sử dụng</h4>
    <ul class="dp-list">
      <li>Chỉ dùng để học tập, trao đổi và phục vụ mục đích cá nhân phi thương mại. <strong>Nghiêm cấm mọi hình thức kiếm tiền</strong>, gồm bán dự án hoặc gói tích hợp, thu phí tải xuống hoặc phân phối, thu phí máy chủ hoặc dịch vụ vận hành hộ, quảng cáo, nhận tiền ủng hộ, thu phí thành viên, tài trợ và các mục đích thương mại khác.</li>
      <li>Khi đăng lại hoặc chia sẻ, hãy giữ nguyên tuyên bố này và liên kết nguồn. Không xóa, ẩn hoặc sửa chúng trước khi phân phối lại.</li>
    </ul>

    <h4 class="dp-h">3. Xử lý khiếu nại của chủ sở hữu quyền</h4>
    <ul class="dp-list">
      <li>Nếu cho rằng dự án xâm phạm quyền của mình, chủ sở hữu quyền có thể liên hệ qua
        <a href="${ISSUE_URL}" target="_blank" rel="noopener noreferrer">GitHub Issues</a>
        và cung cấp bằng chứng về quyền sở hữu. Khi nhận được thông báo hợp lệ, dự án sẽ <strong>gỡ ngay</strong>
        nội dung liên quan khỏi cả kho mã và trang web. Nếu tư liệu còn trong lịch sử Git, dự án sẽ viết lại
        lịch sử hoặc gỡ toàn bộ kho mã theo yêu cầu của chủ sở hữu quyền.</li>
    </ul>

    <h4 class="dp-h">4. Miễn trừ trách nhiệm</h4>
    <ul class="dp-list">
      <li>Dự án được cung cấp theo hiện trạng và không kèm bảo đảm. Các chỉ số, công thức và kết quả mô phỏng được dựng lại để nghiên cứu và <strong>không đại diện cho dữ liệu hay cách tính chính thức</strong>. Người dùng tự chịu rủi ro khi sử dụng.</li>
    </ul>

    <p class="dp-foot">
      Xem đầy đủ điều khoản và danh sách tư liệu trong <strong>NOTICE.md</strong> của
      <a href="${REPO_URL}" target="_blank" rel="noopener noreferrer">kho mã GitHub</a>.
      Giấy phép mã nguồn nằm trong <strong>LICENSE</strong> (MIT).
    </p>
  `;
}

/**
 * 读水位；存储不可用（隐私模式 / 原生壳异常）时返回 null，不抛错。
 * 注意：读不到 = 按「没看过」处理 → **宁可多提示一次，也不漏提示**（声明是防侵权的凭据）。
 */
function readSeen(): string | null {
  try {
    return localStorage.getItem(DISCLAIMER_SEEN_KEY);
  } catch {
    return null;
  }
}

/** 记下「声明已展示过」（打开弹窗时调用；`web/smoke.test.ts` 的 boot 也先调它，免得抢在别的弹窗前面） */
export function markDisclaimerSeen(): void {
  try {
    localStorage.setItem(DISCLAIMER_SEEN_KEY, SITE_VERSION);
  } catch {
    /* 存储不可用：记不住水位，本次浏览不受影响 */
  }
}

/** 本机是否已经看过声明（存储不可用 → 恒为 false，即每次进入都会提示一次） */
export function hasSeenDisclaimer(): boolean {
  return readSeen() !== null;
}

/**
 * 打开声明弹窗（× 或点遮罩空白处关闭，与主站其它弹窗同款）。
 * **打开即记账**（写水位）→ 之后不再自动弹，但底栏入口随时能再打开。
 */
export function openDisclaimerPanel(): void {
  document.querySelector('.disclaimer-mask')?.remove(); // 重复点不叠面板
  const mask = document.createElement('div');
  mask.className = 'modal-mask page-mask disclaimer-mask';
  const modal = document.createElement('div');
  modal.className = 'modal page-modal disclaimer-modal';
  modal.innerHTML = `
    <div class="m-head">
      <h3>Tuyên bố<span class="dp-cur">Dự án không chính thức · v${SITE_VERSION}</span></h3>
      <span class="m-close">×</span>
    </div>
    <div class="m-body dp-body">${renderDisclaimerBody()}</div>
  `;
  mask.appendChild(modal);
  document.body.appendChild(mask);
  const close = () => mask.remove();
  modal.querySelector('.m-close')!.addEventListener('click', close);
  mask.addEventListener('click', (e) => {
    if (e.target === mask) close();
  });
  markDisclaimerSeen();
}

/**
 * 首次进入自动弹一次声明（规则由 `web/disclaimer.test.ts` 锁定）：
 *  - 已经看过（本机水位）→ 什么都不做；
 *  - 公告弹窗正开着（新版本上线那一次）→ **让路**：本次不弹也**不记账**，下次进入再弹（不叠两个遮罩）；
 *  - 存储不可用 → 每次进入都会提示一次（记不住水位；宁可多提示，也不漏提示）。
 */
export function maybeAutoOpenDisclaimer(): void {
  if (hasSeenDisclaimer()) return;
  if (document.querySelector('.announcement-mask')) return;
  openDisclaimerPanel();
}
