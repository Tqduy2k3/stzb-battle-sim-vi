import catalogSkillNames from './data/skill_names_vi.json';
import catalogSkillDescriptions from './data/skill_descriptions_vi.json';
import teamDetails from './data/team_details_vi.json';

const teamTerms: Record<string, string> = {
  大营: 'Đại doanh', 中军: 'Trung quân', 前锋: 'Tiền phong', 侍卫: 'Lính luyện tập',
  汉: 'Hán', 魏: 'Ngụy', 蜀: 'Thục', 吴: 'Ngô', 群: 'Quần', 晋: 'Tấn',
  骑: 'Kỵ', 步: 'Bộ', 弓: 'Cung', 骑兵: 'Kỵ binh', 步兵: 'Bộ binh', 弓兵: 'Cung binh',
  骑兵系: 'Hệ kỵ binh', 步兵系: 'Hệ bộ binh', 弓兵系: 'Hệ cung binh',
  长弓兵: 'Trường cung binh', 弩兵: 'Nỏ binh', 死士: 'Tử sĩ', 连弩兵: 'Liên nỏ binh',
  火矢兵: 'Hỏa tiễn binh', 无当飞军: 'Vô Đương Phi Quân', 乡勇弓手: 'Hương Dũng cung thủ',
  丹阳兵: 'Đan Dương binh', 黄巾长弓: 'Hoàng Cân trường cung', 解烦兵: 'Giải Phiền binh',
  白波长弓: 'Bạch Ba trường cung', 黑山长弓: 'Hắc Sơn trường cung', 耕战营: 'Canh Chiến doanh',
  青囊兵: 'Thanh Nang binh', 重步兵: 'Trọng bộ binh', 长枪兵: 'Trường thương binh',
  禁卫: 'Cấm vệ', 藤甲兵: 'Đằng giáp binh', 蛮兵: 'Man binh', 飞熊军: 'Phi Hùng quân', 舷卫: 'Thuyền vệ',
  黄巾兵: 'Hoàng Cân binh', 大戟士: 'Đại Kích sĩ', 白毦兵: 'Bạch Nhĩ binh', 乡勇步卒: 'Hương Dũng bộ tốt',
  白波轻步: 'Bạch Ba khinh bộ', 黑山轻步: 'Hắc Sơn khinh bộ', 陷阵营: 'Hãm Trận doanh',
  黄巾轻步: 'Hoàng Cân khinh bộ', 重垣军: 'Trọng Viên quân', 白衣死士: 'Bạch Y tử sĩ',
  重骑兵: 'Trọng kỵ binh', 轻骑兵: 'Khinh kỵ binh', 弓骑兵: 'Cung kỵ binh', 铁骑兵: 'Thiết kỵ binh',
  象兵: 'Tượng binh', 羽林骑: 'Vũ Lâm kỵ', 白马义从: 'Bạch Mã Nghĩa Tòng', 虎豹骑: 'Hổ Báo kỵ',
  乡勇轻骑: 'Hương Dũng khinh kỵ', 黄巾轻骑: 'Hoàng Cân khinh kỵ', 白波轻骑: 'Bạch Ba khinh kỵ',
  黑山轻骑: 'Hắc Sơn khinh kỵ', 西凉铁骑: 'Tây Lương thiết kỵ', 伏龙军: 'Phục Long quân', 木牛流马: 'Mộc Ngưu Lưu Mã',
  守备: 'Thủ Bị', 利刃: 'Lợi Nhẫn', 列阵: 'Liệt Trận', 勇毅: 'Dũng Nghị', 文韬: 'Văn Thao',
  地利: 'Địa Lợi', 齐射: 'Tề Xạ', 直射: 'Trực Xạ', 散射: 'Tán Xạ', 迂回: 'Vu Hồi',
  出奇: 'Xuất Kỳ', 疾行: 'Tật Hành', 难测: 'Nan Trắc', 扰后: 'Nhiễu Hậu', 挫锐: 'Tỏa Nhuệ',
  长兵: 'Trường binh', 其他: 'Khác', 刀: 'Đao', 扇: 'Quạt', 剑: 'Kiếm',
  狰角枪: 'Tranh Giác Thương', 屈卢: 'Khuất Lô', 戚: 'Thích', 少府: 'Thiếu Phủ', 彤素: 'Đồng Tố',
  冥山勾月: 'Minh Sơn Câu Nguyệt', 惊鲵: 'Kinh Nghê', 真刚: 'Chân Cương', 别鸣: 'Biệt Minh',
  博浪: 'Bác Lãng', 仁风: 'Nhân Phong', 铭鸿: 'Minh Hồng', 锟铻: 'Côn Ngô', 悬翦: 'Huyền Tiễn',
  徐氏匕首: 'Từ Thị Chủy Thủ', 旌阳万仞: 'Tinh Dương Vạn Nhận', 承影: 'Thừa Ảnh', 游飘: 'Du Phiêu',
  掩日: 'Yểm Nhật', 乌号: 'Ô Hiệu', 钜黍: 'Cự Thử', 螣蛇: 'Đằng Xà', 位至三公: 'Vị Chí Tam Công',
  金鸠: 'Kim Cưu', 大将: 'Đại Tướng', 泰阿: 'Thái A', 大橹: 'Đại Lỗ', 比翼: 'Tỷ Dực',
  障日: 'Chướng Nhật', 千钧: 'Thiên Quân', 龙鳞: 'Long Lân', 貅猊: 'Hưu Nghê', 元戎: 'Nguyên Nhung',
  神锋: 'Thần Phong', 沧海: 'Thương Hải', 星汉: 'Tinh Hán', 山君: 'Sơn Quân', 天问: 'Thiên Vấn',
  镂影: 'Lũ Ảnh', 奋髯: 'Phấn Nhiêm', 奔袭: 'Bôn Tập', 不屈: 'Bất Khuất', 不懈: 'Bất Giải',
  沉稳: 'Trầm Ổn', 筹算: 'Trù Toán', 艮止: 'Cấn Chỉ', 惑言: 'Hoặc Ngôn', 击虚: 'Kích Hư',
  机敏: 'Cơ Mẫn', 济世: 'Tế Thế', 坚忍: 'Kiên Nhẫn', 坚毅: 'Kiên Nghị', 戒备: 'Giới Bị',
  亢厉: 'Kháng Lệ', 灵动: 'Linh Động', 破敌: 'Phá Địch', 强击: 'Cường Kích', 强韧: 'Cường Nhận',
  清毅: 'Thanh Nghị', 驱火: 'Khu Hỏa', 仁心: 'Nhân Tâm', 善谋: 'Thiện Mưu', 识破: 'Thức Phá',
  熟虑: 'Thục Lự', 天资: 'Thiên Tư', 威势: 'Uy Thế', 稳固: 'Ổn Cố', 无畏: 'Vô Úy',
  陷阵: 'Hãm Trận', 骁锐: 'Kiêu Nhuệ', 蓄锐: 'Súc Nhuệ', 选锋: 'Tuyển Phong',
  炫惑: 'Huyễn Hoặc', 英勇: 'Anh Dũng', 颖悟: 'Dĩnh Ngộ', 至策: 'Chí Sách',
  勇猛: 'Dũng Mãnh', 再战: 'Tái Chiến', 奇袭: 'Kỳ Tập', 不移: 'Bất Di', 英才: 'Anh Tài',
  盛气: 'Thịnh Khí', 安贞: 'An Trinh', 抖擞: 'Chấn Hưng', 先知: 'Tiên Tri', 睚眦: 'Nhai Tí',
  机先: 'Cơ Tiên', 妙算: 'Diệu Toán', 谋断: 'Mưu Đoán', 逐胜: 'Trục Thắng', 穿杨: 'Xuyên Dương',
  豪纵: 'Hào Túng', 炎势: 'Viêm Thế', 燮理: 'Tiếp Lý', 鸠佑: 'Cưu Hựu', 护主: 'Hộ Chủ',
  明镜: 'Minh Kính', 强固: 'Cường Cố', 避险: 'Tị Hiểm', 矜节: 'Căng Tiết', 阵舞: 'Trận Vũ',
  破障: 'Phá Chướng', 慑心: 'Nhiếp Tâm', 迅猛: 'Tấn Mãnh', 迸发: 'Bùng Phát', 劲弩: 'Kình Nỏ',
  破浪: 'Phá Lãng', 归心: 'Quy Tâm', 虎啸: 'Hổ Khiếu', 观星: 'Quan Tinh', 穿影: 'Xuyên Ảnh',
  奋武: 'Phấn Vũ', 默认: 'Mặc định',
  陈寿: 'Trần Thọ', 出师: 'Xuất Sư', 持重: 'Trì Trọng', 争先: 'Tranh Tiên', 纵横: 'Tung Hoành',
  精进: 'Tinh Tiến', 砥砺: 'Để Lệ', 敏学: 'Mẫn Học', 昂扬: 'Ngang Dương', 审慎: 'Thẩm Thận',
  征募: 'Trưng Mộ', 长驱: 'Trường Khu', 拔城: 'Bạt Thành', 攻: 'Công', 防: 'Thủ', 谋: 'Mưu', 速: 'Tốc', 俭: 'Kiệm',
};

export function teamTermVi(source: string): string {
  if (Object.hasOwn(teamTerms, source)) return teamTerms[source];
  return source.includes('·') ? source.split('·').map((part) => teamTermVi(part.trim())).join(' · ') : source;
}

/** Source catalog text stays canonical for the simulator and saved teams. */
export function teamDetailVi(source: string): string {
  return (teamDetails as Record<string, string>)[source] ?? source;
}

const heroNames: Record<string, string> = {
  十常侍: 'Thập Thường Thị', 关兴: 'Quan Hưng', 张苞: 'Trương Bào',
  颜良: 'Nhan Lương', 文丑: 'Văn Xú', 赵云: 'Triệu Vân', 周瑜: 'Chu Du',
  孙权: 'Tôn Quyền', 兀突骨: 'Ngột Đột Cốt', 刘备: 'Lưu Bị', 华雄: 'Hoa Hùng',
  司马懿: 'Tư Mã Ý', 司马炎: 'Tư Mã Viêm', 吕布: 'Lữ Bố', 吕蒙: 'Lữ Mông',
  孙坚: 'Tôn Kiên', 小乔: 'Tiểu Kiều', 大乔: 'Đại Kiều', 张辽: 'Trương Liêu',
  文鸯: 'Văn Ương', 曹操: 'Tào Tháo', 杜预: 'Đỗ Dự', 沙摩柯: 'Sa Ma Kha',
  灵帝: 'Linh Đế', 荀彧: 'Tuân Úc', 袁术: 'Viên Thuật', 袁绍: 'Viên Thiệu',
  许褚: 'Hứa Chử', 骊姬: 'Ly Cơ', 夏侯渊: 'Hạ Hầu Uyên', 张角: 'Trương Giác',
  徐庶: 'Từ Thứ', 丁奉: 'Đinh Phụng', 刘表: 'Lưu Biểu', 周仓: 'Chu Thương',
  姜维: 'Khương Duy', 孟获: 'Mạnh Hoạch', 左慈: 'Tả Từ', 程昱: 'Trình Dục',
  程普: 'Trình Phổ', 蒋琬: 'Tưởng Uyển', 陆逊: 'Lục Tốn', 黄忠: 'Hoàng Trung',
  严颜: 'Nghiêm Nhan', 乐进: 'Nhạc Tiến', 于禁: 'Vu Cấm', 公孙瓒: 'Công Tôn Toản',
  关羽: 'Quan Vũ', 关银屏: 'Quan Ngân Bình', 典韦: 'Điển Vi', 凌统: 'Lăng Thống',
  刘徽: 'Lưu Huy', 张机: 'Trương Cơ', 胡芳: 'Hồ Phương', 冯嫽: 'Phùng Liêu',
  卢植: 'Lư Thực', 卫瓘: 'Vệ Quán', 司马师: 'Tư Mã Sư', 司马徽: 'Tư Mã Huy',
  司马昭: 'Tư Mã Chiêu', 吕姬: 'Lữ Cơ', 周泰: 'Chu Thái', 夏侯惇: 'Hạ Hầu Đôn',
  妲己: 'Đát Kỷ', 孙策: 'Tôn Sách', 孙鲁班: 'Tôn Lỗ Ban', 庞德: 'Bàng Đức',
  庞统: 'Bàng Thống', 张宁: 'Trương Ninh', 张昭: 'Trương Chiêu', 张梁: 'Trương Lương',
  张绣: 'Trương Tú', 张郃: 'Trương Cáp', 张飞: 'Trương Phi', 徐晃: 'Từ Hoảng',
  曹仁: 'Tào Nhân', 曹彰: 'Tào Chương', 曹纯: 'Tào Thuần', 木鹿大王: 'Mộc Lộc Đại Vương',
  朱儁: 'Chu Tuấn', 沮授: 'Thư Thụ', 法正: 'Pháp Chính', 潘凤: 'Phan Phượng',
  甘宁: 'Cam Ninh', 田丰: 'Điền Phong', 皇甫嵩: 'Hoàng Phủ Tung', 羊祜: 'Dương Hỗ',
  董卓: 'Đổng Trác', 蒋钦: 'Tưởng Khâm', 裴秀: 'Bùi Tú', 诸葛亮: 'Gia Cát Lượng',
  诸葛恪: 'Gia Cát Khác', 贾诩: 'Giả Hủ', 邓艾: 'Đặng Ngải', 郝昭: 'Hác Chiêu',
  郭嘉: 'Quách Gia', 陆抗: 'Lục Kháng', 陈到: 'Trần Đáo', 陈宫: 'Trần Cung',
  马岱: 'Mã Đại', 马腾: 'Mã Đằng', 马谡: 'Mã Tốc', 马超: 'Mã Siêu',
  高顺: 'Cao Thuận', 魏延: 'Ngụy Diên', 鲁肃: 'Lỗ Túc', 黄盖: 'Hoàng Cái',
  太史慈: 'Thái Sử Từ', 孙尚香: 'Tôn Thượng Hương', 祝融夫人: 'Chúc Dung Phu Nhân',
  蔡文姬: 'Thái Văn Cơ', 献帝: 'Hiến Đế', 王朗: 'Vương Lãng', 马良: 'Mã Lương',
  何太后: 'Hà Thái Hậu', 刘禅: 'Lưu Thiện', 卫子夫: 'Vệ Tử Phu',
  张宝: 'Trương Bảo', 张春华: 'Trương Xuân Hoa', 曹丕: 'Tào Phi', 曹植: 'Tào Thực',
  李儒: 'Lý Nho', 步皇后: 'Bộ Hoàng Hậu', 王允: 'Vương Doãn', 王元姬: 'Vương Nguyên Cơ',
  王异: 'Vương Dị', 王昭君: 'Vương Chiêu Quân', 董白: 'Đổng Bạch', 褒姒: 'Bao Tự',
  许劭: 'Hứa Thiệu', 貂蝉: 'Điêu Thuyền', 贾充: 'Giả Sung', 郭皇后: 'Quách Hoàng Hậu',
  阴丽华: 'Âm Lệ Hoa', 陆绩: 'Lục Tích', 马云禄: 'Mã Vân Lộc', 黄月英: 'Hoàng Nguyệt Anh',
  甄洛: 'Chân Lạc', 卞夫人: 'Biện Phu Nhân', 西施: 'Tây Thi', 刘秀: 'Lưu Tú',
};

export function heroNameVi(name: string): string {
  const prefix = /^(SP|XP)/.exec(name)?.[0] ?? '';
  const localized = name.slice(prefix.length).trimStart().split('＆')
    .map((part) => Object.hasOwn(heroNames, part) ? heroNames[part] : part).join(' & ');
  return prefix ? `${prefix} ${localized}` : localized;
}

export function searchKeyVi(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
}

export const statNamesVi = {
  attack: 'Công', strategy: 'Mưu', defense: 'Thủ', speed: 'Tốc',
} as const;

export const skillTypesVi = {
  passive: 'Bị động', active: 'Chủ động', command: 'Chỉ huy', pursuit: 'Truy kích',
} as const;

const skillTargetsVi: Record<string, string> = {
  敌军单体: 'Một địch', 敌军群体: 'Nhóm địch', 敌军全体: 'Toàn bộ địch',
  我军单体: 'Một đơn vị phe ta', 我军群体: 'Nhóm phe ta', 我军全体: 'Toàn bộ phe ta',
  友军单体: 'Một đồng minh', 友军群体: 'Nhóm đồng minh', 友军全体: 'Toàn bộ đồng minh',
  敌我全体: 'Toàn bộ hai phe', 敌我群体: 'Nhóm từ hai phe', 敌友单体: 'Một đơn vị từ hai phe',
  攻击目标: 'Mục tiêu bị đánh', 自己: 'Bản thân', 自身: 'Bản thân',
};

export function skillTargetVi(target: string): string {
  return target.trim()
    .replace(/（有效距离内([\d-]+)个?目标）/g, ' ($1 mục tiêu trong tầm)')
    .replace(/\((\d+)\)/g, ' ($1 mục tiêu)')
    .replace(/敌军(?:单体|群体|全体)|我军(?:单体|群体|全体)|友军(?:单体|群体|全体)|敌我(?:全体|群体)|敌友单体|攻击目标|自己|自身/g,
      (word, offset: number, input: string) => `${offset > 0 && input[offset - 1] === ')' ? ' / ' : ''}${skillTargetsVi[word]}`);
}

const skillNames: Record<string, string> = {
  突进: 'Đột Tiến', 凿穿: 'Tạc Xuyên', 夹攻: 'Giáp Công', 方阵突击: 'Phương Trận Đột Kích',
  盛气横凌: 'Thịnh Khí Hoành Lăng', 乱政: 'Loạn Chính', 将门有将: 'Tướng Môn Hữu Tướng',
  玄武洰流: 'Huyền Vũ Cự Lưu', 皇裔流离: 'Hoàng Duệ Lưu Ly', 银龙冲阵: 'Ngân Long Xung Trận',
  千里单骑: 'Thiên Lý Đơn Kỵ', 长坂之吼: 'Tiếng Hét Trường Bản',
  威武之势: 'Uy Vũ Chi Thế', 九锡黄龙: 'Cửu Tích Hoàng Long', 诸葛锦囊: 'Cẩm Nang Gia Cát',
  战必断金: 'Chiến Tất Đoạn Kim', 先驱突击: 'Tiên Khu Đột Kích', 长兵方阵: 'Trường Binh Phương Trận',
  白衣渡江: 'Bạch Y Vượt Sông', 攻其不备: 'Công Kỳ Bất Bị', 神兵天降: 'Thần Binh Thiên Giáng',
  大赏三军: 'Đại Thưởng Tam Quân', 反计之策: 'Phản Kế Chi Sách', 浑水摸鱼: 'Hỗn Thủy Mô Ngư',
  一骑当千: 'Nhất Kỵ Đương Thiên', 人中吕布: 'Nhân Trung Lữ Bố',
  落雷: 'Lạc Lôi', 迷阵: 'Mê Trận', 焰焚箕轸: 'Diệm Phần Cơ Chẩn',
  声东击西: 'Thanh Đông Kích Tây', 水淹七军: 'Thủy Yêm Thất Quân', 合流: 'Hợp Lưu',
  包扎: 'Băng Bó', 援军秘策: 'Viện Quân Bí Sách', 百战精兵: 'Bách Chiến Tinh Binh',
  温酒斩将: 'Ôn Tửu Trảm Tướng', 先声夺人: 'Tiên Thanh Đoạt Nhân', 其疾如风: 'Nhanh Như Gió',
  空城: 'Không Thành', 回马: 'Hồi Mã', 青囊秘要: 'Thanh Nang Bí Yếu',
  连战: 'Liên Chiến', 穷追猛打: 'Truy Kích Đến Cùng',
};

export function skillNameVi(name: string): string {
  if (Object.hasOwn(skillNames, name)) return skillNames[name];
  return (catalogSkillNames as Record<string, string>)[name] ?? name;
}

const skillDescriptions: Record<string, string> = {
  '使敌军单体获得如下10个负面效果中的1个：动摇、恐慌、燃烧、妖术、混乱、犹豫、暴走、怯战、挑衅、围困，持续2回合，该效果执行3次，每次的目标和效果独立判定。其中动摇、恐慌、燃烧、妖术的伤害率随战法等级提升':
    'Gây 1 trong 10 hiệu ứng xấu lên một địch trong 2 lượt: Dao động, Hoảng loạn, Thiêu đốt, Yêu thuật, Hỗn loạn, Do dự, Bạo tẩu, Khiếp chiến, Khiêu khích hoặc Vây khốn. Lặp 3 lần, mỗi lần chọn mục tiêu và hiệu ứng độc lập. Tỷ lệ sát thương của Dao động, Hoảng loạn, Thiêu đốt và Yêu thuật tăng theo cấp chiến pháp.',
  '移除我军全体有害效果，并使其进入规避状态，免疫接下来受到的2次伤害':
    'Xóa hiệu ứng xấu trên toàn đội và cho mỗi đơn vị Né tránh, miễn nhiễm với 2 lần sát thương tiếp theo.',
};

// Match complete source sentences so a change to a mechanic cannot silently reuse stale text.
const descriptionPatterns: readonly (readonly [RegExp, string])[] = [
  [/^对敌军单体发动一次攻击（伤害率([\d.]+)%）$/, 'Tấn công một địch một lần (tỷ lệ sát thương $1%).'],
  [/^对敌军群体发动策略攻击（伤害率([\d.]+)%，受谋略属性影响）$/, 'Dùng mưu công lên nhóm địch (tỷ lệ sát thương $1%, phụ thuộc Mưu).'],
  [/^普通攻击后，对攻击目标再次发动攻击（伤害率([\d.]+)%），并使其陷入混乱状态，持续(\d+)回合$/, 'Sau đòn đánh thường, tấn công lại mục tiêu (tỷ lệ sát thương $1%) và khiến mục tiêu Hỗn loạn trong $2 lượt.'],
  [/^普通攻击后，对攻击目标再次发动攻击（伤害率([\d.]+)%），并借此恢复一定兵力$/, 'Sau đòn đánh thường, tấn công lại mục tiêu (tỷ lệ sát thương $1%) và hồi một lượng quân số.'],
  [/^(\d+)回合准备，对敌军全体发动策略攻击（伤害率([\d.]+)%，受谋略属性影响），并使其陷入怯战状态，无法进行普通攻击，持续(\d+)回合$/, 'Chuẩn bị $1 lượt rồi dùng mưu công lên toàn bộ địch (tỷ lệ sát thương $2%, phụ thuộc Mưu). Gây Khiếp chiến, khiến chúng không thể đánh thường trong $3 lượt.'],
  [/^(\d+)回合准备，对敌军全体发动一次猛攻（伤害率([\d.]+)%），并使其陷入犹豫状态，持续(\d+)回合$/, 'Chuẩn bị $1 lượt rồi tấn công mạnh một lần lên toàn bộ địch (tỷ lệ sát thương $2%) và gây Do dự trong $3 lượt.'],
  [/^(\d+)回合准备，对敌军群体([\d-]+)目标发动一次无视兵种相克的猛烈攻击（伤害率([\d.]+)%）$/, 'Chuẩn bị $1 lượt rồi tấn công mạnh một lần lên $2 địch, bỏ qua khắc chế binh chủng (tỷ lệ sát thương $3%).'],
  [/^每回合自身行动时有([\d.]+)%的概率获得以下效果：获得连击效果，持续(\d+)回合；获得分兵效果（伤害率([\d.]+)%），持续(\d+)回合。此概率每回合结束时提高([\d.]+)%，每个效果独立判断$/, 'Khi hành động mỗi lượt, có $1% cơ hội nhận Liên kích trong $2 lượt và $1% cơ hội nhận Phân binh trong $4 lượt (tỷ lệ sát thương $3%). Xét riêng từng hiệu ứng. Cuối mỗi lượt, xác suất tăng $5%.'],
  [/^在本场战斗中，使敌军全体攻击属性、防御属性、谋略属性、速度属性下降([\d.]+)%（受谋略属性影响），并使我军全体攻击距离\+(\d+)$/, 'Trong trận này, giảm Công, Thủ, Mưu và Tốc của toàn bộ địch $1% (phụ thuộc Mưu) và tăng tầm đánh của toàn đội ta thêm $2.'],
  [/^本场战斗中，使我军全体受到伤害时，有([\d.]+)%的几率能恢复一定兵力（恢复率([\d.]+)%，受谋略属性影响），该效果每生效(\d+)次后，生效几率提升([\d.]+)%，可叠加$/, 'Trong trận này, mỗi khi một đơn vị phe ta chịu sát thương, đơn vị đó có $1% cơ hội hồi quân (tỷ lệ hồi $2%, phụ thuộc Mưu). Cứ $3 lần hiệu ứng có tác dụng, xác suất tăng thêm $4%. Mức tăng có thể cộng dồn.'],
  [/^对敌军防御属性最低及兵力最低的单体分别发动一次攻击（伤害率([\d.]+)%），同时使敌军群体陷入怯战状态，无法进行普通攻击，持续(\d+)回合$/, 'Tấn công một lần vào địch có Thủ thấp nhất và một lần vào địch có quân số thấp nhất (tỷ lệ sát thương $1%). Đồng thời gây Khiếp chiến cho nhóm địch, khiến chúng không thể đánh thường trong $2 lượt.'],
  [/^战斗开始后前(\d+)回合，使自身优先行动，每回合可进行两次普通攻击，并使攻击属性提高([\d.]+)$/, 'Trong $1 lượt đầu, bản thân được ưu tiên hành động, đánh thường 2 lần mỗi lượt và tăng $2 Công.'],
  [/^战斗开始后前(\d+)回合，使敌军群体每回合都有([\d.]+)%的几率陷入怯战状态，无法进行普通攻击$/, 'Trong $1 lượt đầu, mỗi lượt nhóm địch có $2% xác suất bị Khiếp chiến và không thể đánh thường.'],
  [/^战斗开始后前(\d+)回合，使敌军群体无法进行普通攻击，在此效果结束后，将对敌军全体发动一次强力策略攻击（伤害率([\d.]+)%，受谋略属性影响），造成的伤害无视规避$/, 'Trong $1 lượt đầu, nhóm địch không thể đánh thường. Khi hiệu ứng hết, dùng mưu công mạnh lên toàn bộ địch (tỷ lệ sát thương $2%, phụ thuộc Mưu). Đòn này bỏ qua Né tránh.'],
  [/^战斗开始后前(\d+)回合，使敌军群体受到攻击和策略攻击时的伤害提高([\d.]+)%（受谋略属性影响）$/, 'Trong $1 lượt đầu, nhóm địch chịu thêm $2% sát thương từ công kích và mưu công (phụ thuộc Mưu).'],
  [/^战斗开始后前(\d+)回合，使我军群体进行攻击和策略攻击时的伤害提高([\d.]+)%（受谋略属性影响）$/, 'Trong $1 lượt đầu, nhóm phe ta gây thêm $2% sát thương công kích và mưu công (phụ thuộc Mưu).'],
  [/^普通攻击后，对攻击目标再次发动猛攻（伤害率([\d.]+)%）$/, 'Sau đòn đánh thường, tấn công mạnh thêm một lần vào cùng mục tiêu (tỷ lệ sát thương $1%).'],
  [/^(\d+)回合准备，使敌军群体陷入混乱状态，持续(\d+)回合$/, 'Chuẩn bị $1 lượt rồi gây Hỗn loạn cho nhóm địch trong $2 lượt.'],
  [/^战斗中每回合都会恢复一定兵力（恢复率([\d.]+)%）$/, 'Hồi quân mỗi lượt trong trận (tỷ lệ hồi $1%).'],
  [/^战斗开始后前(\d+)回合，使我军全体速度属性提高([\d.]+)（受谋略属性影响），并使其每回合有([\d.]+)%的几率可以进行两次普通攻击$/, 'Trong $1 lượt đầu, toàn đội ta được tăng $2 Tốc (phụ thuộc Mưu), và mỗi lượt có $3% cơ hội đánh thường 2 lần.'],
  [/^战斗开始后前(\d+)回合，使我军群体每回合都有([\d.]+)%的几率进入分兵状态，普通攻击后同时对附近的敌军造成伤害（伤害率([\d.]+)%）$/, 'Trong $1 lượt đầu, mỗi lượt nhóm phe ta có $2% cơ hội nhận Phân binh. Sau đòn đánh thường, gây sát thương lan lên địch lân cận (tỷ lệ sát thương $3%).'],
  [/^使自身攻击属性、防御属性、谋略属性、速度属性全部提高([\d.]+)$/, 'Tăng $1 điểm cho từng chỉ số Công, Thủ, Mưu và Tốc của bản thân.'],
  [/^(\d+)回合准备，对敌军全体发动一次猛烈攻击（伤害率([\d.]+)%）$/, 'Chuẩn bị $1 lượt rồi tấn công mạnh một lần lên toàn bộ địch (tỷ lệ sát thương $2%).'],
  [/^对敌军单体发动策略攻击（伤害率([\d.]+)%，受谋略属性影响），并使其陷入混乱状态，持续(\d+)回合$/, 'Dùng mưu công lên một địch (tỷ lệ sát thương $1%, phụ thuộc Mưu) và gây Hỗn loạn trong $2 lượt.'],
  [/^对敌军单体发动策略攻击（伤害率([\d.]+)%，受谋略属性影响），并使其陷入暴走状态，进行无差别攻击，持续(\d+)回合$/, 'Dùng mưu công lên một địch (tỷ lệ sát thương $1%, phụ thuộc Mưu) và gây Bạo tẩu, khiến mục tiêu tấn công bất kể phe trong $2 lượt.'],
  [/^(\d+)回合准备，对敌军群体发动强力策略攻击（伤害率([\d.]+)%，受谋略属性影响）$/, 'Chuẩn bị $1 lượt rồi dùng mưu công mạnh lên nhóm địch (tỷ lệ sát thương $2%, phụ thuộc Mưu).'],
  [/^使自身可以进行两次普通攻击，持续(\d+)回合$/, 'Bản thân có thể đánh thường 2 lần trong $1 lượt.'],
  [/^恢复我军群体一定兵力（恢复率([\d.]+)%，受谋略属性影响）$/, 'Hồi quân cho nhóm phe ta (tỷ lệ hồi $1%, phụ thuộc Mưu).'],
  [/^战斗开始后第(\d+)回合起，每回合恢复我军群体一定兵力（恢复率([\d.]+)%，受谋略属性影响）$/, 'Từ lượt $1, hồi quân cho nhóm phe ta mỗi lượt (tỷ lệ hồi $2%, phụ thuộc Mưu).'],
  [/^为自身与友军单体恢复一定兵力（恢复率([\d.]+)%，受谋略属性影响）$/, 'Hồi quân cho bản thân và một đồng minh (tỷ lệ hồi $1%, phụ thuộc Mưu).'],
  [/^战斗开始后第(\d+)回合起，使我军群体每回合有([\d.]+)%的几率可以进行两次普通攻击，持续(\d+)回合$/, 'Từ lượt $1 và kéo dài $3 lượt, nhóm phe ta có $2% cơ hội đánh thường 2 lần mỗi lượt.'],
  [/^使自身受到普通攻击时能进行反击（伤害率([\d.]+)%）$/, 'Phản công khi trúng đòn đánh thường (tỷ lệ sát thương $1%).'],
  [/^战斗开始后前(\d+)回合，受到伤害时有([\d.]+)%的几率使自身进入规避状态，可以免疫伤害$/, 'Trong $1 lượt đầu, khi chịu sát thương, bản thân có $2% cơ hội Né tránh và miễn sát thương.'],
  [/^战斗中，使敌军群体在每受到一次攻击的伤害后，其所受到的所有伤害就提高([\d.]+)%（受速度属性影响），此效果最多叠加(\d+)次$/, 'Mỗi khi nhóm địch chịu sát thương công kích, mọi sát thương chúng nhận sau đó tăng $1% (phụ thuộc Tốc), cộng dồn tối đa $2 lần.'],
  [/^战斗开始后前(\d+)回合，使敌军群体发动主动战法时造成的伤害大幅下降，并在首回合有([\d.]+)%的几率使其陷入犹豫状态，无法发动主动战法$/, 'Trong $1 lượt đầu, giảm mạnh sát thương từ chiến pháp chủ động của nhóm địch. Trong lượt đầu, có $2% xác suất gây Do dự, khiến chúng không thể kích hoạt chiến pháp chủ động.'],
];

export function skillDescriptionVi(source: string): string {
  const description = source.trim();
  if (Object.hasOwn(skillDescriptions, description)) return skillDescriptions[description];
  for (const [pattern, translation] of descriptionPatterns) {
    if (pattern.test(description)) return description.replace(pattern, translation);
  }
  return (catalogSkillDescriptions as Record<string, string>)[description] ?? source;
}
