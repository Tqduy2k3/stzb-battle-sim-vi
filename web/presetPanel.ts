/**
 * 预设面板（顶栏「预设」）＋ 预设命名弹窗。
 *
 * 左列：搜索框（预设名 / 武将名 / #编号）+ **两个来源之间的切换**（用户 2026-11-05 口径：一次只看一组）：
 *   · 热门预设（内置固定层，删不掉、改不了，只能上场 / 另存为我的预设）
 *   · 我的预设（用户自己存的，编号升序，可上场 / 重命名 / 删除）
 * 切换器带各组条数，默认热门；搜索只作用于当前这一组。不注入内置层的老调用方隐藏切换器，只显示「我的预设」。
 * 右详情：三将配置明细（战法 / 兵种转换 + 兵系特性 / 宝物 + 词条 / 加点 / 红度 / 等级）+ 动作（按来源分档）。
 *
 * 面板只负责展示与转发：存档读写、配将区改动都由调用方（main.ts）注入，便于单测直接喂假数据。
 * 按钮一律走项目按键标准 `class="btn beige"`（见 styles.css「项目按键标准」），不用裸文字 .btn.ghost
 * —— 用户 2026-09-22：「所有的按键都为按钮，用按钮的统一 UI 设计」。
 */
import { PRESET_MAX, SIDE_LABEL, searchPresets, type TeamPreset, type TeamSide } from './presetStore';
import { hotVersion, isHotId } from './hotPresets';
import { getHeroById, avatarSrc, rednessStars, skillGrade } from './heroes';
import { SKILL_REGISTRY } from '../src/data/skills';
import { TREASURES_BY_ID, AFFIXES } from '../src/data/treasures';
import { SECONDARY_TROOPS } from '../src/engine/secondaryTroop';
import { openPresetUploadDialog, type PresetScanSaveInput } from './presetUpload';
import type { SlotState } from './teamEditor';
import { heroNameVi, skillNameVi, teamTermVi } from './vi';

/** 面板动作结果：`error` 有值 = 失败（面板内提示），`presetId` = 新建/覆盖后的预设（自动选中） */
export interface PresetActionResult {
  error?: string;
  presetId?: string;
}

export interface PresetPanelDeps {
  /** 当前全部预设（编号升序） */
  getPresets: () => TeamPreset[];
  /** 内置热门预设（固定层，删不掉、改不了）；不提供 = 面板只显示「我的预设」 */
  getHotPresets?: () => TeamPreset[];
  /** 保存当前某边队伍；同边同名由实现方按「覆盖」处理 */
  saveCurrent: (side: TeamSide, name: string) => PresetActionResult;
  /**
   * 「另存为我的预设」：把一条内置热门复制成用户自己的预设（同边同名 = 覆盖）。
   * 与 `saveCurrent` 的区别只在槽位来源。不提供 = 不显示该动作。
   */
  saveAsMine?: (preset: TeamPreset, name: string) => PresetActionResult;
  /** 用预设替换该边队伍 */
  apply: (preset: TeamPreset, side: TeamSide) => void;
  /**
   * 木桩队伍：把这支预设的阵容设为伤害测试的「木桩队伍」并跳转实验室（实验室里可「切回侍卫」）。
   * 面板只转发；不提供则不显示该动作。
   */
  useAsDummy?: (preset: TeamPreset) => void;
  rename: (id: string, name: string) => PresetActionResult;
  remove: (id: string) => void;
  /**
   * 「上传图片」识图建预设（用户 2026-10-21）：把截图识别出的三槽直接写进「我的预设」。
   * 不提供 = 不显示该入口（老调用方 / 单测向后兼容）。
   */
  saveScanned?: (input: PresetScanSaveInput) => PresetActionResult;
  /** 木桩模式（从伤害测试实验室打开）：「设为木桩队伍」当主按钮，上场按钮退成米黄 beige */
  dummyMode?: boolean;
  /** 关闭面板（可选） */
  onClose?: () => void;
}

export interface PresetPanelHandle {
  close: () => void;
}

/** 左列当前看的是哪一组来源 */
type PresetTab = 'hot' | 'mine';

const TAB_LABEL: Record<PresetTab, string> = { hot: 'Đội mẫu phổ biến', mine: 'Đội mẫu của tôi' };

const POS_LABEL = ['Đại doanh', 'Trung quân', 'Tiền phong'];
const FREE_LABEL: Array<[keyof SlotState['freePoints'], string]> = [
  ['attack', 'Công'],
  ['defense', 'Thủ'],
  ['strategy', 'Mưu'],
  ['speed', 'Tốc'],
];
const TYPE_NAME: Record<string, string> = { cavalry: 'Kỵ binh', infantry: 'Bộ binh', archer: 'Cung binh' };

/** 时间格式化：MM-DD HH:mm（列表与详情共用，测试可断言固定格式） */
export function fmtTime(ts: number): string {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return '—';
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** 槽位一行摘要（三将名，用「、」连接；空槽标「空缺」） */
export function slotsSummary(slots: SlotState[]): string {
  const names = slots.flatMap((slot) =>
    slot.heroId ? [heroNameVi(getHeroById(slot.heroId)?.name ?? slot.heroId)] : [],
  );
  return names.length ? names.join(', ') : 'Trống';
}

/** 战法名（主战法在左，其后装配战法；未实装的主战法回退到武将档案里的名字） */
function skillNames(slot: SlotState): Array<{ name: string; main: boolean; grade: string }> {
  const hero = slot.heroId ? getHeroById(slot.heroId) : undefined;
  const out: Array<{ name: string; main: boolean; grade: string }> = [];
  if (slot.heroId && hero?.mainSkillId) {
    const s = SKILL_REGISTRY[hero.mainSkillId];
    out.push({ name: s?.name ?? hero.mainSkillName ?? '(Chiến pháp chính)', main: true, grade: skillGrade(hero.mainSkillId) });
  }
  for (const id of slot.extraSkillIds) {
    const s = SKILL_REGISTRY[id];
    if (s) out.push({ name: s.name, main: false, grade: skillGrade(id) });
  }
  return out;
}

/** 加点摘要：只列非 0 项（如「谋略+20 速度+10」） */
function freePointsText(slot: SlotState): string {
  const parts = FREE_LABEL.filter(([k]) => slot.freePoints[k] > 0).map(([k, label]) => `${label}+${slot.freePoints[k]}`);
  return parts.length ? parts.join(' ') : 'Chưa cộng điểm';
}

/** 宝物摘要：名称 +（锻造词条 数值） */
function treasureText(slot: SlotState): string {
  const cur = slot.treasure;
  const t = cur ? TREASURES_BY_ID[cur.treasureId] : null;
  if (!cur || !t) return 'Chưa trang bị bảo vật';
  const affix = cur.affix ? AFFIXES[cur.affix.name] : null;
  const v = cur.affix && affix ? ` ${cur.affix.value}${affix.unit === 'percent' ? '%' : ''}` : '';
  return `${teamTermVi(t.name)}${cur.affix ? `（${teamTermVi(cur.affix.name)}${v}）` : '(chưa rèn)'}`;
}

/** 兵种摘要：二级兵种（+兵系家族）或基础兵种 */
function troopText(slot: SlotState, heroTroop: string | undefined): string {
  if (slot.secondaryTroop) {
    const d = SECONDARY_TROOPS[slot.secondaryTroop];
    const traits = (slot.secondaryTraits ?? []).filter(Boolean);
    return `${teamTermVi(slot.secondaryTroop)} (${teamTermVi(d?.family ?? '')}${traits.length ? ` · Đặc tính ${ traits.map(teamTermVi).join('/')}` : ''}）`;
  }
  return TYPE_NAME[heroTroop ?? ''] ?? '—';
}

/** 单槽明细（空槽 → 一行占位）。导出给伤害测试实验室的「木桩队伍」面板复用（用户 2026-09-22）。 */
export function slotDetailHtml(slot: SlotState, i: number): string {
  const pos = POS_LABEL[i] ?? '';
  const hero = slot.heroId ? getHeroById(slot.heroId) : undefined;
  if (!slot.heroId || !hero) {
    return `<div class="pd-slot empty"><span class="pd-pos">${pos}</span><span class="pd-empty">Trống</span></div>`;
  }
  const skills = skillNames(slot);
  const skillHtml = skills.length
    ? skills
        .map((s) => `<span class="pd-skill${s.main ? ' main' : ''}" data-grade="${s.grade}" title="${s.main ? 'Chiến pháp chính' : 'Chiến pháp trang bị'}">${skillNameVi(s.name)}</span>`)
        .join('')
    : `<span class="pd-skill none">Chưa mô phỏng chiến pháp chính</span>`;
  return `<div class="pd-slot">
      <span class="pd-pos">${pos}</span>
      <img class="pd-av" src="${avatarSrc(hero.id)}" alt="" onerror="this.style.display='none'" />
      <div class="pd-slot-main">
        <div class="pd-hero-line">
          <span class="pd-hero-name">${heroNameVi(hero.name)}</span>
          <span class="pd-lv">Lv.${slot.level}</span>
          <span class="pd-red" title="Sao đỏ ${slot.redness}/5">${rednessStars(slot.redness)}</span>
          <span class="pd-troop">${troopText(slot, hero.troopType)}</span>
        </div>
        <div class="pd-skills">${skillHtml}</div>
        <div class="pd-meta">Cộng điểm ${ freePointsText(slot)}<i>·</i>${treasureText(slot)}</div>
      </div>
    </div>`;
}

/**
 * 预设命名弹窗（每队「保存预设」按钮与管理面板的「保存红队/蓝队」共用）。
 * `onSubmit` 返回错误文案 → 弹窗保留并内联显示；返回 null → 关闭。
 */
export function openPresetNameDialog(opts: {
  title: string;
  hint?: string;
  initial?: string;
  placeholder?: string;
  confirmText?: string;
  onSubmit: (name: string) => string | null;
}): void {
  const mask = document.createElement('div');
  mask.className = 'modal-mask';
  const modal = document.createElement('div');
  modal.className = 'modal preset-name-modal';
  modal.innerHTML = `
    <div class="m-head"><h3>${opts.title}</h3><span class="m-close">×</span></div>
    <div class="m-body">
      <div class="pn-hint">${opts.hint ?? 'Đặt tên để lần sau có thể chọn lại đội hình này.'}</div>
      <input class="pn-input" type="text" maxlength="20" placeholder="${opts.placeholder ?? 'Tên đội mẫu'}" />
      <div class="pn-error"></div>
    </div>
    <div class="m-foot">
      <button class="btn beige pn-cancel" type="button">Hủy</button>
      <button class="btn pn-ok" type="button">${opts.confirmText ?? 'Lưu đội mẫu'}</button>
    </div>
  `;
  const input = modal.querySelector('.pn-input') as HTMLInputElement;
  const err = modal.querySelector('.pn-error') as HTMLElement;
  input.value = opts.initial ?? '';
  const close = (): void => mask.remove();
  const submit = (): void => {
    const message = opts.onSubmit(input.value);
    if (message) {
      err.textContent = message;
      input.focus();
      input.select();
      return;
    }
    close();
  };
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submit();
  });
  input.addEventListener('input', () => {
    err.textContent = '';
  });
  (modal.querySelector('.pn-ok') as HTMLElement).addEventListener('click', submit);
  (modal.querySelector('.pn-cancel') as HTMLElement).addEventListener('click', close);
  (modal.querySelector('.m-close') as HTMLElement).addEventListener('click', close);
  mask.addEventListener('click', (e) => {
    if (e.target === mask) close();
  });
  mask.appendChild(modal);
  document.body.appendChild(mask);
  input.focus();
}

/**
 * 打开阵容预设面板。列表与详情都从 `deps.getPresets()` 现取现渲染——
 * 存档变更后不必重建面板，重新渲染即可。
 */
export function openPresetPanel(deps: PresetPanelDeps): PresetPanelHandle {
  let query = '';
  let selectedId: string | null = null;
  let armedDelete = false;
  /** 当前看的那一组：默认热门；没有内置层 / 热门为空时落到「我的预设」 */
  let tab: PresetTab = (deps.getHotPresets?.() ?? []).length ? 'hot' : 'mine';

  const mask = document.createElement('div');
  mask.className = 'modal-mask page-mask';
  const modal = document.createElement('div');
  modal.className = 'modal page-modal preset-modal';
  // 「上传图片」入口在标题行右端（× 左边，用户 2026-10-21 在截图上标注的位置）
  const uploadBtn = deps.saveScanned
    ? '<button class="btn beige preset-upload" type="button" title="Tải ảnh chi tiết đội hình để nhận diện tướng, sao đỏ và chiến pháp rồi lưu vào đội mẫu của bạn">Tải ảnh lên</button>'
    : '';
  modal.innerHTML = `
    <div class="m-head">
      <h3>Đội mẫu</h3>
      <input class="preset-search" type="text" placeholder="Tìm tên đội, tên tướng hoặc #mã…" />
      ${uploadBtn}
      <span class="m-close">×</span>
    </div>
    <div class="m-body preset-body">
      <div class="preset-col">
        <div class="preset-tabs" role="tablist" aria-label="Nguồn đội mẫu"></div>
        <div class="preset-list"></div>
      </div>
      <div class="preset-detail"></div>
    </div>
    <div class="m-foot preset-foot">
      <span class="preset-count"></span>
      <span class="spacer"></span>
      <button class="btn beige preset-save" data-side="red" type="button">Lưu đội đỏ</button>
      <button class="btn beige preset-save" data-side="blue" type="button">Lưu đội xanh</button>
      <button class="btn beige preset-done" type="button">Xong</button>
    </div>
  `;
  const tabsBar = modal.querySelector('.preset-tabs') as HTMLElement;
  const listBox = modal.querySelector('.preset-list') as HTMLElement;
  const detailBox = modal.querySelector('.preset-detail') as HTMLElement;
  const countBox = modal.querySelector('.preset-count') as HTMLElement;
  const search = modal.querySelector('.preset-search') as HTMLInputElement;

  const heroNameOf = (id: string): string => {
    const original = getHeroById(id)?.name ?? '';
    return `${original} / ${heroNameVi(original)}`;
  };

  /** 内置热门（固定层）；未注入 = 空 */
  const hots = (): TeamPreset[] => deps.getHotPresets?.() ?? [];

  /** 一条列表项：热门 = 金色「热门」标签 + 内置说明；我的 = #编号 + 更新时间 */
  const presetItem = (p: TeamPreset): HTMLElement => {
    const hot = isHotId(p.id);
    const item = document.createElement('div');
    item.className = `preset-item${p.id === selectedId ? ' on' : ''}`;
    item.dataset.presetId = p.id;
    item.dataset.no = String(p.no);
    item.innerHTML = `
        ${hot ? '<span class="pi-tag hot">Phổ biến</span>' : `<span class="pi-no">#${p.no}</span>`}
        <div class="pi-main">
          <div class="pi-head">
            <span class="pi-name" title="${p.name}">${p.name}</span>
            <span class="pi-side ${p.side}">${SIDE_LABEL[p.side]}</span>
          </div>
          <div class="pi-heroes">${slotsSummary(p.slots)}</div>
          <div class="pi-time">${hot ? 'Đội có sẵn · Chỉ xem' : fmtTime(p.updatedAt)}</div>
        </div>
      `;
    item.onclick = () => {
      selectedId = p.id;
      armedDelete = false;
      renderList();
      renderDetail();
    };
    return item;
  };

  /** 左上切换器：两组各一个页签（带各组条数）；老调用方没注入内置层 → 整条隐藏 */
  const renderTabs = (): void => {
    if (!deps.getHotPresets) {
      tabsBar.hidden = true;
      tabsBar.innerHTML = '';
      return;
    }
    tabsBar.hidden = false;
    const counts: Record<PresetTab, number> = { hot: hots().length, mine: deps.getPresets().length };
    tabsBar.innerHTML = '';
    for (const key of ['hot', 'mine'] as PresetTab[]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `preset-tab${tab === key ? ' on' : ''}`;
      btn.dataset.tab = key;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(tab === key));
      btn.innerHTML = `${TAB_LABEL[key]}<span class="pt-n">${counts[key]}</span>`;
      btn.addEventListener('click', () => {
        if (tab === key) return;
        tab = key;
        armedDelete = false;
        renderList();
        renderDetail();
      });
      tabsBar.appendChild(btn);
    }
  };

  /** 空态：分「搜不到」与「这一组本来就空」两种，按组给下一步 */
  const emptyHtml = (poolSize: number, filtered: boolean): string => {
    if (filtered && poolSize > 0) {
      const other = tab === 'hot' ? 'Đội mẫu của tôi' : 'Đội mẫu phổ biến';
      return `<div class="preset-empty">Không tìm thấy đội mẫu khớp với «${query.trim()}»<br /><span>Hãy thử từ khóa khác hoặc chuyển sang ${other}.</span></div>`;
    }
    if (tab === 'hot') {
      return `<div class="preset-empty">Chưa có đội mẫu phổ biến<br /><span>Mở Đội mẫu của tôi để xem đội đã lưu.</span></div>`;
    }
    return `<div class="preset-empty">Bạn chưa lưu đội mẫu nào<br /><span>Xếp đội rồi nhấn Lưu mẫu, Lưu đội đỏ hoặc Lưu đội xanh. Bạn cũng có thể lưu một bản sao từ Đội mẫu phổ biến.</span></div>`;
  };

  /**
   * 只渲染当前这一组（切换器已写明组名与条数，列表里不再重复分组标题）：
   * 选中项若不在本组 → 清空并落到本组第一条；搜索只作用于本组。
   */
  const renderList = (): void => {
    const hotAll = hots();
    const mineAll = deps.getPresets();
    if (!deps.getHotPresets) tab = 'mine';
    const pool = tab === 'hot' ? hotAll : mineAll;
    const list = searchPresets(pool, query, heroNameOf);
    if (selectedId && !list.some((p) => p.id === selectedId)) selectedId = null;
    if (!selectedId && list.length) selectedId = list[0].id;

    renderTabs();

    const filtered = query.trim().length > 0;
    countBox.textContent = filtered
      ? `Hiện ${list.length} / ${pool.length} đội`
      : tab === 'hot'
        ? `${hotAll.length} đội phổ biến`
        : `Đã lưu ${mineAll.length} / ${PRESET_MAX} đội`;

    listBox.innerHTML = '';
    if (list.length === 0) {
      listBox.innerHTML = emptyHtml(pool.length, filtered);
      return;
    }
    for (const p of list) listBox.appendChild(presetItem(p));
  };

  const renderDetail = (): void => {
    const preset = [...hots(), ...deps.getPresets()].find((p) => p.id === selectedId);
    detailBox.innerHTML = '';
    if (!preset) {
      detailBox.innerHTML = `<div class="hist-empty">${
        tab === 'hot' ? 'Chọn một đội phổ biến bên trái để xem chi tiết' : 'Chọn một đội mẫu của bạn bên trái để xem chi tiết'
      }</div>`;
      return;
    }
    const hot = isHotId(preset.id);
    const head = document.createElement('div');
    head.className = 'pd-head';
    head.innerHTML = `
      ${hot ? '<span class="pi-tag hot">Phổ biến</span>' : `<span class="pi-no">#${preset.no}</span>`}
      <span class="pd-title">${preset.name}</span>
      <span class="pi-side ${preset.side}">${SIDE_LABEL[preset.side]}</span>
      <span class="pd-time">${
        hot
          ? `Đội phổ biến có sẵn · Phiên bản ${hotVersion()}`
          : `Đã lưu ${fmtTime(preset.createdAt)}${preset.updatedAt !== preset.createdAt ? ` · Cập nhật ${fmtTime(preset.updatedAt)}` : ''}`
      }</span>
    `;
    const slots = document.createElement('div');
    slots.className = 'pd-slots';
    slots.innerHTML = preset.slots.map((s, i) => slotDetailHtml(s, i)).join('');
    const actions = document.createElement('div');
    actions.className = 'pd-actions';
    // 木桩模式（从实验室打开）＝「设为木桩队伍」当主按钮（金色 btn），上场按钮退成米黄 beige（用户 2026-09-22 按键标准）
    const primaryApply = (side: TeamSide): string => (preset.side === side && !deps.dummyMode ? '' : ' beige');
    const dummyBtn = deps.useAsDummy
      ? `<button class="btn${deps.dummyMode ? '' : ' beige'}" data-act="dummy" type="button" title="Mở Thử sát thương với đội này làm mục tiêu">Dùng làm đội mục tiêu</button>`
      : '';
    // 内置热门是固定层：只能上场 / 设为木桩 / 另存为我的预设，不提供改名与删除（用户 2026-10-16 口径）
    const copyBtn =
      hot && deps.saveAsMine
        ? `<button class="btn beige" data-act="copy" type="button" title="Lưu bản sao để chỉnh sửa trong Đội mẫu của tôi">Lưu vào đội mẫu của tôi</button>`
        : '';
    const editBtns = hot
      ? ''
      : `
      <button class="btn beige" data-act="rename" type="button">Đổi tên</button>
      <button class="btn beige danger" data-act="remove" type="button">${armedDelete ? 'Nhấn lại để xác nhận xóa' : 'Xóa'}</button>
    `;
    actions.innerHTML = `
      <button class="btn${primaryApply('red')}" data-act="apply-red" type="button">Dùng cho đội đỏ</button>
      <button class="btn${primaryApply('blue')}" data-act="apply-blue" type="button">Dùng cho đội xanh</button>
      ${dummyBtn}
      ${copyBtn}
      ${editBtns}
    `;
    // 上场 = 整边替换 + 关面板（「快速上场」的主路径）
    actions.querySelector('[data-act="apply-red"]')!.addEventListener('click', () => {
      deps.apply(preset, 'red');
      close();
    });
    actions.querySelector('[data-act="apply-blue"]')!.addEventListener('click', () => {
      deps.apply(preset, 'blue');
      close();
    });
    // 木桩队伍：设为伤害测试的敌方并直接进实验室（与「上场」同口径：动作后关面板）
    actions.querySelector('[data-act="dummy"]')?.addEventListener('click', () => {
      deps.useAsDummy!(preset);
      close();
    });
    // 另存为我的预设：内置条目 → 用户存档（同边同名 = 覆盖；落存档后就是可编辑的自己的预设）
    actions.querySelector('[data-act="copy"]')?.addEventListener('click', () => {
      openPresetNameDialog({
        title: 'Lưu vào đội mẫu của tôi',
        hint: `Lưu bản sao có thể chỉnh sửa của «${preset.name}». Đội cùng bên và cùng tên sẽ bị lưu đè.`,
        initial: preset.name,
        placeholder: 'Tên đội mẫu của tôi',
        confirmText: 'Lưu đội mẫu',
        onSubmit: (name) => {
          const r = deps.saveAsMine!(preset, name);
          if (r.error) return r.error;
          if (r.presetId) {
            selectedId = r.presetId;
            tab = 'mine'; // 复制出来的条目落在「我的预设」，留在热门组会看不到它
          }
          renderList();
          renderDetail();
          return null;
        },
      });
    });
    actions.querySelector('[data-act="rename"]')?.addEventListener('click', () => {
      openPresetNameDialog({
        title: `Đổi tên đội mẫu #${preset.no}`,
        hint: `Tên hiện tại là «${preset.name}»`,
        initial: preset.name,
        confirmText: 'Lưu tên',
        onSubmit: (name) => {
          const r = deps.rename(preset.id, name);
          if (r.error) return r.error;
          renderList();
          renderDetail();
          return null;
        },
      });
    });
    actions.querySelector('[data-act="remove"]')?.addEventListener('click', () => {
      if (!armedDelete) {
        armedDelete = true;
        renderDetail();
        return;
      }
      armedDelete = false;
      if (selectedId === preset.id) selectedId = null;
      deps.remove(preset.id);
      renderList();
      renderDetail();
    });
    detailBox.append(head, slots, actions);
  };

  search.addEventListener('input', () => {
    query = search.value;
    armedDelete = false;
    renderList();
    renderDetail();
  });
  // 上传图片 → 识图建预设：落库成功后刷新列表并选中新条目（用户 2026-10-21）
  modal.querySelector('.preset-upload')?.addEventListener('click', () => {
    if (!deps.saveScanned) return;
    openPresetUploadDialog({
      save: deps.saveScanned,
      defaultSide: 'red',
      onSaved: (presetId) => {
        armedDelete = false;
        if (presetId) {
          selectedId = presetId;
          tab = 'mine'; // 识图结果存进「我的预设」，直接切过去看刚认出来的那一条
        }
        renderList();
        renderDetail();
      },
    });
  });
  modal.querySelectorAll<HTMLElement>('.preset-save').forEach((btn) => {
    btn.addEventListener('click', () => {
      const side = (btn.dataset.side === 'blue' ? 'blue' : 'red') as TeamSide;
      openPresetNameDialog({
        title: `Lưu đội mẫu · ${SIDE_LABEL[side]}`,
        hint: `Lưu tướng, chiến pháp, binh chủng, bảo vật và điểm cộng của ${SIDE_LABEL[side]} để dùng lại.`,
        placeholder: 'Ví dụ: Đội mưu Ngụy',
        onSubmit: (name) => {
          const r = deps.saveCurrent(side, name);
          if (r.error) return r.error;
          if (r.presetId) {
            selectedId = r.presetId;
            tab = 'mine'; // 新存的预设一定在「我的预设」：切过去并选中，省得用户自己在两组间找
          }
          renderList();
          renderDetail();
          return null;
        },
      });
    });
  });

  const close = (): void => {
    mask.remove();
    deps.onClose?.();
  };
  (modal.querySelector('.m-close') as HTMLElement).addEventListener('click', close);
  (modal.querySelector('.preset-done') as HTMLElement).addEventListener('click', close);
  mask.addEventListener('click', (e) => {
    if (e.target === mask) close();
  });
  mask.appendChild(modal);
  document.body.appendChild(mask);
  renderList();
  renderDetail();
  return { close };
}
