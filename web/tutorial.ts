/**
 * 引擎使用指南（教程）：顶栏「教程」入口 → 带截图的步骤弹窗。
 *
 * 图片在 `public/tutorial/`，由仓库根目录 `引擎使用指南/` 的原图（2640×1216，共 ~6MB）
 * 压到 1400px 宽生成（8 张共 ~820KB），命名沿用原图序号：1~7 + 61（第 6 点的第二张：
 * 6.jpg=战法统计、61.jpg=武将统计 → step6.jpg / step6b.jpg）。
 *
 * 说明文字 = 用户给的 7 个要点（第 6 点含两个视图）。
 */
import { asset } from './assets';

export interface TutorialStep {
  /** public/tutorial/ 下的文件名 */
  img: string;
  title: string;
  desc: string;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    img: 'step1.jpg',
    title: 'Xếp đội và tìm tướng',
    desc: 'Lọc tướng theo phe hoặc binh chủng, hoặc tìm theo tên Việt, tên gốc hay pinyin. Kéo thẻ tướng vào ô Đại doanh, Trung quân hoặc Tiền phong của đội đỏ hoặc đội xanh. Bạn cũng có thể nhấn ô trống để chọn tướng.',
  },
  {
    img: 'step2.jpg',
    title: 'Xem chi tiết và chỉnh tướng',
    desc: 'Nhấn thẻ tướng để xem chỉ số và tốc độ tăng trưởng, trang bị chiến pháp, phân điểm Công, Mưu, Thủ, Tốc hoặc đổi binh chủng nếu tướng hỗ trợ.',
  },
  {
    img: 'step3.jpg',
    title: 'Tìm chiến pháp theo hạng và loại',
    desc: 'Mở Kho chiến pháp từ thanh menu. Tìm theo tên hoặc lọc theo hạng S, A, B, C và loại Bị động, Chỉ huy, Chủ động, Truy kích. Số chiến pháp có thể trang bị nằm ở cuối danh sách.',
  },
  {
    img: 'step4.jpg',
    title: 'Thử sát thương với mục tiêu luyện tập',
    desc: 'Mở Thử sát thương. Xếp đội thử nghiệm ở bên trái. Bên phải, chỉnh binh chủng, Công, Mưu, Thủ, Tốc và quân số của mục tiêu để kiểm tra sát thương.',
  },
  {
    img: 'step5.jpg',
    title: 'Đọc kết quả thử sát thương',
    desc: 'Chọn mô phỏng 10 hoặc 50 trận. Biểu đồ của mỗi tướng cho biết tỷ trọng sát thương từ đòn đánh thường, chiến pháp chính và từng chiến pháp trang bị. Bên dưới là tổng sát thương, cao nhất, thấp nhất, độ lệch chuẩn, hệ số biến thiên, trung vị, sát thương nhận và hồi quân trung bình mỗi trận.',
  },
  {
    img: 'step6.jpg',
    title: 'Thống kê theo chiến pháp',
    desc: 'Mở Thống kê ở cuối chiến báo. Mục Theo chiến pháp cho biết số lần đánh thường hoặc kích hoạt từng chiến pháp của mỗi tướng, cùng sát thương tương ứng.',
  },
  {
    img: 'step6b.jpg',
    title: 'Thống kê theo tướng',
    desc: 'Chọn Theo tướng để xem biểu đồ tỷ trọng sát thương, hồi quân và khống chế của từng tướng.',
  },
  {
    img: 'step7.jpg',
    title: 'Xem chiến báo theo lượt',
    desc: 'Mở mục Chi tiết để xem ai đã kích hoạt chiến pháp nào, mục tiêu là ai và chịu bao nhiêu sát thương. Nhấn vào tỷ lệ tăng hoặc giảm sát thương để xem từng nguồn đóng góp.',
  },
];

/** 打开教程弹窗：× 或点遮罩空白处关闭（与武将详情等弹窗同一套 .modal-mask 模式） */
export function openTutorialPanel(): void {
  const mask = document.createElement('div');
  mask.className = 'modal-mask page-mask';
  const modal = document.createElement('div');
  modal.className = 'modal page-modal tutorial-modal';
  modal.innerHTML = `
    <div class="m-head"><h3>Hướng dẫn mô phỏng</h3><button class="m-close" type="button" aria-label="Đóng hướng dẫn">×</button></div>
    <div class="m-body tut-body">
      <ol class="tut-steps">
        ${TUTORIAL_STEPS.map(
          (s, i) => `
        <li class="tut-step">
          <div class="tut-cap"><b>${s.title}</b><span>${s.desc}</span></div>
          <img class="tut-img" src="${asset(`/tutorial/${s.img}`)}" alt="Hình hướng dẫn ${i + 1}: ${s.title}" loading="lazy" />
        </li>`,
        ).join('')}
      </ol>
    </div>
  `;
  mask.appendChild(modal);
  document.body.appendChild(mask);
  const close = () => mask.remove();
  modal.querySelector('.m-close')!.addEventListener('click', close);
  mask.addEventListener('click', (e) => {
    if (e.target === mask) close();
  });
}
