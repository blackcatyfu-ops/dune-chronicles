/* Biên Niên Sử Xứ Cát — v5 Interactive Companion Script */
(function() {
  'use strict';

  const ENTITIES = [
  {
    "id": "paul",
    "name": "Paul Atreides (Muad'Dib)",
    "sub": "Hoàng đế · Kwisatz Haderach",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/01-paul-atreides.webp",
    "def": "Công tử nhà Atreides trở thành đấng cứu thế Muad'Dib của người Fremen. Bị mắc kẹt trong chiếc lồng tiên tri sau Thánh chiến 61 tỷ người chết, anh chọn từ bỏ ngai vàng bước vào sa mạc và sau này trở lại trong lốt Nhà Truyền Giáo mù.",
    "aliases": "paul atreides muad'dib muaddib usul nhà truyền giáo the preacher kwisatz haderach",
    "patterns": [
      "Paul Atreides",
      "Paul Muad'Dib",
      "Muad'Dib",
      "Nhà Truyền Giáo"
    ]
  },
  {
    "id": "chani",
    "name": "Chani",
    "sub": "Chiến binh Fremen · Mẹ cặp song sinh",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác + phim",
    "img": "assets/img/codex/02-chani.webp",
    "def": "Nữ chiến binh Fremen xuất chúng và là tình yêu duy nhất của Paul. Trong nguyên tác Dune Messiah, cô qua đời ngay khi sinh cặp song sinh Leto II và Ghanima; trong bản phim Dune 3, cô trở thành thủ lĩnh kháng chiến 'Sand Spider'.",
    "aliases": "chani sihayá sand spider fremen",
    "patterns": [
      "Chani"
    ]
  },
  {
    "id": "alia",
    "name": "Alia Atreides",
    "sub": "Nữ Nhiếp chính · Quái thai (Abomination)",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/03-alia-atreides.webp",
    "def": "Em gái Paul, thức tỉnh ký ức tổ tiên ngay từ trong bụng mẹ (Pre-born). Khi nhiếp chính thay Paul, tâm trí cô dần bị linh hồn Nam tước Vladimir Harkonnen chiếm hữu hoàn toàn, dẫn tới bi kịch sụp đổ trong Children of Dune.",
    "aliases": "alia atreides st alia of the knife abomination quái thai pre-born",
    "patterns": [
      "Alia Atreides",
      "Alia"
    ]
  },
  {
    "id": "leto2",
    "name": "Hoàng đế Thần Leto II",
    "sub": "Bạo chúa Sâu Cát · 3.500 năm",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/04-god-emperor-leto-ii.webp",
    "def": "Con trai Paul và Chani. Chấp nhận hợp nhất cơ thể với ấu trùng Sandtrout để biến thành sinh vật lai Sâu Cát bất tử, cai trị sắt máu suốt 3.500 năm nhằm ép nhân loại bước lên Con Đường Vàng và miễn nhiễm với tiên tri.",
    "aliases": "leto ii god emperor hoàng đế thần bạo chúa sâu cát golden path con đường vàng",
    "patterns": [
      "Hoàng đế Thần Leto II",
      "Leto II",
      "Con Đường Vàng",
      "Golden Path"
    ]
  },
  {
    "id": "ghanima",
    "name": "Ghanima Atreides",
    "sub": "Em song sinh Leto II · Gốc huyết thống",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/05-ghanima-atreides.webp",
    "def": "Em gái song sinh của Leto II, cũng là người Pre-born nhưng giữ vững bản ngã nhờ sự trợ giúp ký ức của mẹ Chani. Cô kết hôn với Farad'n Corrino để duy trì dòng máu Atreides xuyên suốt 3.500 năm triều đại anh trai.",
    "aliases": "ghanima atreides song sinh farad'n",
    "patterns": [
      "Ghanima Atreides",
      "Ghanima"
    ]
  },
  {
    "id": "duncan",
    "name": "Duncan Idaho (Ghola)",
    "sub": "Kiếm sĩ bất tử · Mỏ neo nhân tính",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác + phim",
    "img": "assets/img/codex/06-duncan-idaho.webp",
    "def": "Nhân vật duy nhất xuất hiện trong cả 6 tập gốc của Frank Herbert. Hy sinh ở phần 1 nhưng liên tục được Bene Tleilax tái tạo dưới dạng ghola (mở đầu là Hayt có đôi mắt kim loại) qua nhiều thế hệ để làm mỏ neo nhân tính cho đế chế.",
    "aliases": "duncan idaho hayt ghola kiếm sĩ atreides",
    "patterns": [
      "Duncan Idaho",
      "Hayt"
    ]
  },
  {
    "id": "jessica",
    "name": "Lệnh bà Jessica",
    "sub": "Mẹ Bề Trên Bene Gesserit",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/07-lady-jessica.webp",
    "def": "Nữ tu Bene Gesserit đã chống lại mệnh lệnh của hội để sinh con trai (Paul) cho Công tước Leto vì tình yêu. Sau khi uống Nước Sự Sống trên Arrakis, bà trở thành Mẹ Bề Trên và quay lại đối đầu chính con gái Alia ở tập 3.",
    "aliases": "lady jessica lệnh bà jessica reverend mother",
    "patterns": [
      "Lệnh bà Jessica",
      "Lady Jessica",
      "Jessica"
    ]
  },
  {
    "id": "harkonnen",
    "name": "Nam tước Vladimir Harkonnen",
    "sub": "Kẻ thù truyền kiếp nhà Atreides",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/08-baron-harkonnen.webp",
    "def": "Lãnh chúa tàn bạo, béo phì phải dùng đai phản trọng lực của hành tinh Giedi Prime. Dù bị Alia giết ở cuối phần 1, ký ức tổ tiên của hắn trỗi dậy từ bên trong tâm trí cháu ngoại Alia để hủy hoại đế chế Atreides từ bên trong.",
    "aliases": "baron vladimir harkonnen nam tước harkonnen giedi prime",
    "patterns": [
      "Nam tước Vladimir Harkonnen",
      "Nam tước Harkonnen",
      "Harkonnen"
    ]
  },
  {
    "id": "milesteg",
    "name": "Đại tướng Miles Teg",
    "sub": "Supreme Bashar · Tốc độ siêu thanh",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/09-miles-teg.webp",
    "def": "Hậu duệ xuất chúng của dòng máu Atreides và là vị tướng huyền thoại của Bene Gesserit (cha của Darwi Odrade). Khi bị tra tấn trong Heretics of Dune, gen Atreides trong ông thức tỉnh giúp ông di chuyển với tốc độ siêu thanh và nhìn thấy tàu tàng hình.",
    "aliases": "miles teg supreme bashar đại tướng tốc độ siêu thanh",
    "patterns": [
      "Miles Teg"
    ]
  },
  {
    "id": "sheeana",
    "name": "Sheeana & Darwi Odrade",
    "sub": "Người gọi Sâu & Mẹ Bề Trên Tối cao",
    "cat": "character",
    "catLabel": "Nhân vật",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/10-sheeana-odrade.webp",
    "def": "Hai trụ cột nữ của kỷ nguyên hậu Phân Tán: Darwi Odrade (con gái Miles Teg) là Mẹ Bề Trên Tối cao mưu lược chèo lái Bene Gesserit; còn Sheeana (hậu duệ nhánh Siona – Duncan) sở hữu năng lực bẩm sinh ra lệnh cho Sâu Cát.",
    "aliases": "sheeana brugh darwi odrade mother superior mẹ bề trên",
    "patterns": [
      "Darwi Odrade",
      "Odrade",
      "Sheeana"
    ]
  },
  {
    "id": "shaihulud",
    "name": "Sâu Cát (Shai-Hulud)",
    "sub": "Chúa tể sa mạc · Nguồn gốc Spice",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/11-shai-hulud.webp",
    "def": "Sinh vật khổng lồ dài hàng trăm mét sống dưới lòng cát Arrakis, được người Fremen tôn thờ như hiện thân của Thần linh. Chúng tạo ra Hương Dược Melange, hấp thụ nước và là mắt xích không thể thay thế của nền kinh tế thiên hà.",
    "aliases": "shai-hulud shai hulud sandworm sâu cát sâu khổng lồ maker",
    "patterns": [
      "Shai-Hulud",
      "Sâu Cát"
    ]
  },
  {
    "id": "sandtrout",
    "name": "Ấu trùng Sandtrout",
    "sub": "Giai đoạn đầu của Sâu Cát",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/12-sandtrout.webp",
    "def": "Sinh vật bán thực vật có bản năng bao bọc nước dưới lòng đất để duy trì môi trường khô cằn trên Arrakis. Khi Leto II để chúng phủ kín cơ thể, chúng hợp nhất thành bộ giáp sống bất khả xâm phạm và dần biến ông thành Hoàng đế Sâu Cát.",
    "aliases": "sandtrout ấu trùng sâu cát giáp sống little maker",
    "patterns": [
      "Sandtrout",
      "ấu trùng Sâu Cát"
    ]
  },
  {
    "id": "navigator",
    "name": "Hoa tiêu Vũ trụ (Edric)",
    "sub": "Hội Hoa tiêu · Điểm mù tiên tri",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/13-guild-navigator.webp",
    "def": "Con người đột biến sâu do sống hoàn toàn trong bể khí Hương Dược đậm đặc. Nhờ năng lực tiên tri hạn chế để lái tàu xuyên không gian, sự hiện diện của Hoa tiêu như Edric tạo ra 'điểm mù' che phủ âm mưu khỏi tầm nhìn của Paul.",
    "aliases": "guild navigator edric hoa tiêu hội hoa tiêu spacing guild",
    "patterns": [
      "Hoa tiêu Edric",
      "Hội Hoa tiêu",
      "Guild Navigator",
      "Edric"
    ]
  },
  {
    "id": "benegesserit",
    "name": "Hội Nữ Tu Bene Gesserit",
    "sub": "Thế lực bóng tối · Chương trình gen",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/14-bene-gesserit.webp",
    "def": "Tu hội nữ giới quyền lực nhất thiên hà, rèn luyện năng lực kiểm soát cơ thể đến cấp độ phân tử, Giọng Nói (The Voice) và âm thầm dẫn dắt chương trình lai tạo gen 10.000 năm nhằm tạo ra Kwisatz Haderach.",
    "aliases": "bene gesserit sisterhood hội nữ tu reverend mother",
    "patterns": [
      "Bene Gesserit"
    ]
  },
  {
    "id": "facedancer",
    "name": "Kẻ đổi mặt (Face Dancers)",
    "sub": "Bene Tleilax · Gián điệp biến hình",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/15-face-dancer.webp",
    "def": "Sản phẩm công nghệ sinh học cấm kỵ của chủng tộc Bene Tleilax (như Scytale). Chúng có thể biến đổi ngoại hình, giọng nói và mô phỏng ký ức bất kỳ ai; sau Cuộc Phân Tán, phiên bản tiến hóa của chúng thậm chí thoát khỏi sự kiểm soát của chủ nhân.",
    "aliases": "face dancer face dancers kẻ đổi mặt bene tleilax tleilaxu scytale",
    "patterns": [
      "Bene Tleilax",
      "Face Dancers",
      "Kẻ đổi mặt",
      "Scytale"
    ]
  },
  {
    "id": "fremen",
    "name": "Chiến binh Fremen & Fedaykin",
    "sub": "Cư dân sa mạc · Đội quân cảm tử",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/16-fremen-fedaykin.webp",
    "def": "Bộ tộc bản địa tôi luyện trong địa ngục Arrakis, sở hữu đôi mắt xanh biếc toàn phần vì hấp thụ Hương Dược. Đội cảm tử Fedaykin dưới trướng Paul mạnh vượt trội cả quân đoàn Sardaukar, sau đó bị cuốn vào Thánh chiến đẫm máu.",
    "aliases": "fremen fedaykin người fremen chiến binh sa mạc sandwalk",
    "patterns": [
      "Fedaykin",
      "Fremen"
    ]
  },
  {
    "id": "sardaukar",
    "name": "Quân đoàn Sardaukar",
    "sub": "Lực lượng tinh nhuệ Hoàng đế Corrino",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/17-sardaukar.webp",
    "def": "Đội quân cuồng tín bất khả chiến bại suốt hàng nghìn năm của triều đại Corrino, được rèn luyện trong điều kiện sinh tồn khắc nghiệt trên hành tinh nhà tù Salusa Secundus trước khi bị người Fremen đánh bại.",
    "aliases": "sardaukar salusa secundus corrino quân đoàn hoàng đế",
    "patterns": [
      "Sardaukar"
    ]
  },
  {
    "id": "fishspeakers",
    "name": "Nữ vệ binh Fish Speakers",
    "sub": "Quân đội nữ của Leto II",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/18-fish-speakers.webp",
    "def": "Đội quân toàn nữ do Hoàng đế Thần Leto II sáng lập để giữ gìn Hòa bình của Vị Thần suốt 3.500 năm. Leto tin rằng phụ nữ ít bị bản năng hủy diệt chiến tranh chi phối hơn nam giới; sau khi ông chết, một nhánh của họ góp phần hình thành Honored Matres.",
    "aliases": "fish speakers ngư ngôn sư đội quân leto ii",
    "patterns": [
      "Fish Speakers"
    ]
  },
  {
    "id": "honoredmatres",
    "name": "Honored Matres",
    "sub": "Cơn bão nữ chiến binh từ rìa vũ trụ",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/19-honored-matres.webp",
    "def": "Thế lực nữ chiến binh tàn bạo với đôi mắt rực lửa cam-đỏ khi phẫn nộ, tràn ngược về Đế chế Cũ sau 1.500 năm Cuộc Phân Tán. Họ sử dụng võ thuật siêu đẳng và kỹ thuật thao túng tâm lý cực đoan, thiêu rụi Rakis trước khi hợp nhất với Bene Gesserit.",
    "aliases": "honored matres honoured matres mẫu tôn kính",
    "patterns": [
      "Honored Matres"
    ]
  },
  {
    "id": "mentat",
    "name": "Siêu máy tính sống Mentat",
    "sub": "Trí tuệ logic thời hậu AI",
    "cat": "faction",
    "catLabel": "Chủng loài & Thế lực",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/20-mentat.webp",
    "def": "Tầng lớp con người được huấn luyện từ nhỏ để thay thế máy tính điện tử sau Thánh chiến Butler. Thường dùng nước quả Sapho (để lại vết thâm trên môi) nhằm khuếch đại tốc độ tính toán xác suất và chiến lược chính trị.",
    "aliases": "mentat human computer máy tính sống sapho thufir hawat piter",
    "patterns": [
      "Mentat"
    ]
  },
  {
    "id": "melange",
    "name": "Hương Dược (Melange / Spice)",
    "sub": "Tài nguyên tối thượng của vũ trụ",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/21-melange-spice.webp",
    "def": "Chất bột mùi quế chỉ tồn tại tự nhiên trên Arrakis. Nó kéo dài tuổi thọ, mở rộng ý thức, cho phép Hoa tiêu bẻ cong không gian và kích hoạt tiên tri — nhưng gây nghiện vĩnh viễn và nhuộm xanh toàn bộ mắt người dùng.",
    "aliases": "melange spice hương dược gia vị nước sự sống water of life",
    "patterns": [
      "Hương Dược",
      "Melange",
      "Spice"
    ]
  },
  {
    "id": "stillsuit",
    "name": "Bộ đồ Stillsuit",
    "sub": "Áo giáp sinh tồn giữ nước Fremen",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/22-stillsuit.webp",
    "def": "Kiệt tác kỹ thuật của người Fremen: hệ thống màng lọc và ống dẫn kín thu hồi tới 95% mồ hôi và hơi ẩm cơ thể, tái chế thành nước uống giúp con người sống sót nhiều tuần giữa sa mạc chết Arrakis.",
    "aliases": "stillsuit bộ đồ giữ nước đồ sa mạc",
    "patterns": [
      "Stillsuit"
    ]
  },
  {
    "id": "crysknife",
    "name": "Dao Crysknife",
    "sub": "Vũ khí thiêng từ răng Sâu Cát",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/23-crysknife.webp",
    "def": "Con dao trắng đục ánh xà cừ dài khoảng 20 cm được mài từ răng Sâu Cát Shai-Hulud. Theo luật Fremen, lưỡi dao một khi đã rút khỏi vỏ thì không được tra lại nếu chưa thấm máu.",
    "aliases": "crysknife dao răng sâu dao fremen",
    "patterns": [
      "Crysknife"
    ]
  },
  {
    "id": "gomjabbar",
    "name": "Thử thách Gom Jabbar",
    "sub": "Hộp đau đớn & Kim độc nhân tính",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/24-gom-jabbar.webp",
    "def": "Bài sát hạch sinh tử của Bene Gesserit: nạn nhân phải giữ tay trong chiếc hộp gây đau đớn thần kinh tột độ trong khi kim độc Gom Jabbar kề sát cổ. Chỉ 'con người' kiểm soát được bản năng thú tính mới sống sót.",
    "aliases": "gom jabbar hộp đau đớn kim độc phép thử nhân tính",
    "patterns": [
      "Gom Jabbar"
    ]
  },
  {
    "id": "ornithopter",
    "name": "Phi cơ Ornithopter",
    "sub": "Máy bay cánh vỗ chuồn chuồn",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/25-ornithopter.webp",
    "def": "Phương tiện bay phổ biến nhất trên Arrakis với hệ thống cánh cơ học vỗ nhịp linh hoạt như chuồn chuồn, cho phép lướt qua bão cát Coriolis và cất/hạ cánh thẳng đứng giữa địa hình hiểm trở.",
    "aliases": "ornithopter thopter phi cơ chuồn chuồn máy bay cánh vỗ",
    "patterns": [
      "Ornithopter"
    ]
  },
  {
    "id": "harvester",
    "name": "Máy hút Spice Harvester",
    "sub": "Nhà máy di động & Tàu Carryall",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/26-spice-harvester.webp",
    "def": "Cỗ máy bánh xích khổng lồ cày xới sa mạc để hút cát chứa Hương Dược. Vì tiếng động của nó chắc chắn gọi Sâu Cát tới nuốt chửng, nó luôn cần tàu vận tải Carryall túc trực trên cao để cẩu thoát hiểm kịp lúc.",
    "aliases": "spice harvester carryall máy hút hương dược",
    "patterns": [
      "Spice Harvester",
      "Carryall"
    ]
  },
  {
    "id": "stoneburner",
    "name": "Stone Burner & Khiên Holtzman",
    "sub": "Vũ khí đốt mù & Trường năng lượng",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/27-stone-burner-shield.webp",
    "def": "Stone Burner là bom hạt nhân phóng tia J đốt cháy mắt (khiến Paul mù thật trong nguyên tác Dune Messiah). Khiên Holtzman là trường năng lượng cá nhân chặn vật thể bay nhanh nhưng sẽ nổ như bom nguyên tử nếu bị súng laze bắn trúng.",
    "aliases": "stone burner lò đốt đá holtzman shield khiên năng lượng j-rays",
    "patterns": [
      "Stone Burner",
      "Holtzman"
    ]
  },
  {
    "id": "noship",
    "name": "Không-Thuyền (No-Ship)",
    "sub": "Chiến hạm Ixian tàng hình trước tiên tri",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/28-no-ship.webp",
    "def": "Công nghệ đỉnh cao của hành tinh Ix: chiến hạm tự hành không cần Hoa tiêu và hoàn toàn tàng hình trước mọi năng lực tiên tri hay cảm biến. Đây là con tàu Duncan Idaho dùng để đưa đồng đội trốn vào vô tận ở cuối Chapterhouse.",
    "aliases": "no-ship no ship không-thuyền tàu tàng hình ixian",
    "patterns": [
      "No-Ship",
      "Không-Thuyền",
      "tàu tàng hình"
    ]
  },
  {
    "id": "scattering",
    "name": "Cuộc Phân Tán (The Scattering)",
    "sub": "Đại di cư vượt rìa thiên hà",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Nguyên tác",
    "img": "assets/img/codex/29-the-scattering.webp",
    "def": "Đích đến tối hậu của Con Đường Vàng: sau 3.500 năm bị Leto II kìm nén, cái chết của ông tạo ra vụ nổ di cư khiến hàng nghìn tỷ con người tràn ra vô số thiên hà chưa từng được khám phá, đảm bảo nhân loại không bao giờ bị tuyệt chủng cùng lúc.",
    "aliases": "the scattering cuộc phân tán đại di cư golden path con đường vàng",
    "patterns": [
      "Cuộc Phân Tán",
      "The Scattering"
    ]
  },
  {
    "id": "kralizec",
    "name": "Kralizec & Đế chế Máy móc Omnius",
    "sub": "Trận chiến tận thế · Sâu Biển",
    "cat": "tech",
    "catLabel": "Đồ vật & Hiện tượng",
    "canon": "Mở rộng",
    "img": "assets/img/codex/30-kralizec-omnius.webp",
    "def": "Lời tiên tri Fremen về 'Trận chiến cuối cùng ở tận cùng thời gian'. Trong hậu truyện mở rộng (Brian Herbert & Kevin J. Anderson), đó là cuộc quyết chiến giữa Nhân loại (với Sâu Cát tiến hóa sống được dưới đại dương) và hạm đội siêu AI Omnius quay trở lại sau 15.000 năm.",
    "aliases": "kralizec omnius erasmus thinking machines đế chế máy móc sâu biển butlerian jihad thánh chiến butler",
    "patterns": [
      "Kralizec",
      "Omnius",
      "Thánh chiến Butler",
      "Butlerian Jihad",
      "Đế chế Máy móc"
    ]
  }
];

  const ENTITY_MAP = new Map(ENTITIES.map(function(e) { return [e.id, e]; }));

  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const mobileBar = document.getElementById('mobile-bar');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const progressBar = document.getElementById('progress-bar');
  const backTopBtn = document.getElementById('back-top-btn');
  const themeBtn = document.getElementById('theme-btn');
  const mobileThemeBtn = document.getElementById('mobile-theme-btn');
  const fontDecBtn = document.getElementById('font-dec-btn');
  const fontIncBtn = document.getElementById('font-inc-btn');
  const spoilerNotice = document.getElementById('spoiler-notice');
  const spoilerDismiss = document.getElementById('spoiler-dismiss');
  const tocLinks = Array.from(document.querySelectorAll('.toc-link'));

  // Safe localStorage helpers
  function storageGet(k, fallback) {
    try { const v = localStorage.getItem(k); return v !== null ? v : fallback; } catch (e) { return fallback; }
  }
  function storageSet(k, v) {
    try { localStorage.setItem(k, String(v)); } catch (e) {}
  }

  // 1. Spoiler Notice Persistence
  if (spoilerNotice) {
    if (storageGet('dune_spoiler_ok', '') === '1') {
      spoilerNotice.classList.add('hidden');
    }
    if (spoilerDismiss) {
      spoilerDismiss.addEventListener('click', function() {
        spoilerNotice.classList.add('hidden');
        storageSet('dune_spoiler_ok', '1');
      });
    }
  }

  // 2. Mobile Drawer Controls + Accessibility
  let drawerReturnFocus = null;
  function openSidebar() {
    drawerReturnFocus = document.activeElement;
    sidebar.classList.add('open');
    backdrop.classList.add('open');
    if (mobileBar) mobileBar.classList.remove('bar-hidden');
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', 'true');
    if (menuCloseBtn) menuCloseBtn.focus();
  }
  function closeSidebar(restoreFocus) {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', 'false');
    const returnTarget = drawerReturnFocus;
    drawerReturnFocus = null;
    if (restoreFocus && returnTarget && typeof returnTarget.focus === 'function') returnTarget.focus();
  }
  if (menuOpenBtn) menuOpenBtn.addEventListener('click', openSidebar);
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', function() { closeSidebar(true); });
  if (backdrop) backdrop.addEventListener('click', function() { closeSidebar(true); });

  // 3. Smooth Navigation & TOC Sync
  let navScrollLockUntil = 0;
  function setActiveToc(targetId) {
    tocLinks.forEach(function(link) {
      const id = link.getAttribute('data-target') || (link.getAttribute('href') || '').replace('#', '');
      link.classList.toggle('active', id === targetId);
    });
  }
  function scrollToSection(targetId) {
    const el = document.getElementById(targetId);
    if (!el) return;
    closeSidebar(false);
    setActiveToc(targetId);
    navScrollLockUntil = Date.now() + 700;
    if (mobileBar && window.innerWidth <= 1024) {
      mobileBar.classList.toggle('bar-hidden', targetId !== 'cover');
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
    try {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#' + targetId);
      }
    } catch (err) {}
  }
  document.addEventListener('click', function(e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const targetId = anchor.getAttribute('data-target') || (anchor.getAttribute('href') || '').slice(1);
    if (targetId && document.getElementById(targetId)) {
      e.preventDefault();
      scrollToSection(targetId);
    }
  });
  if (backTopBtn) {
    backTopBtn.addEventListener('click', function() { scrollToSection('cover'); });
  }

  // 4. Scroll Progress + Auto-hide Mobile Bar + Active Section Tracking
  const trackedSections = tocLinks
    .map(function(a) {
      const id = a.getAttribute('data-target') || (a.getAttribute('href') || '').slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  let lastScrollTop = 0;
  function onScroll() {
    const doc = document.documentElement;
    const rawTop = window.pageYOffset || doc.scrollTop || document.body.scrollTop || 0;
    const scrollTop = Math.max(0, rawTop);
    const scrollHeight = Math.max(doc.scrollHeight, document.body.scrollHeight) - window.innerHeight;
    const pct = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = pct.toFixed(1) + '%';
    if (backTopBtn) backTopBtn.classList.toggle('show', scrollTop > 420);

    if (mobileBar && window.innerWidth <= 1024) {
      if (scrollTop <= 48 || sidebar.classList.contains('open')) {
        mobileBar.classList.remove('bar-hidden');
      } else if (Date.now() > navScrollLockUntil) {
        const delta = scrollTop - lastScrollTop;
        if (delta > 10 && scrollTop > 72) {
          mobileBar.classList.add('bar-hidden');
        } else if (delta < -14) {
          mobileBar.classList.remove('bar-hidden');
        }
      }
    }
    lastScrollTop = scrollTop;

    let currentId = trackedSections[0] ? trackedSections[0].id : 'cover';
    for (let i = 0; i < trackedSections.length; i++) {
      if (trackedSections[i].getBoundingClientRect().top <= 140) {
        currentId = trackedSections[i].id;
      }
    }
    setActiveToc(currentId);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 5. Theme & Font Size Persistence
  function applyTheme(theme) {
    const isLight = theme === 'parchment';
    document.documentElement.setAttribute('data-theme', isLight ? 'parchment' : 'obsidian');
    if (themeBtn) themeBtn.textContent = isLight ? '☾ Đêm Sa Mạc' : '☀ Chế độ Giấy';
    if (mobileThemeBtn) mobileThemeBtn.textContent = isLight ? '☾ Đêm' : '☀ Giấy';
    storageSet('dune_theme', isLight ? 'parchment' : 'obsidian');
  }
  applyTheme(storageGet('dune_theme', 'obsidian'));
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'parchment' ? 'obsidian' : 'parchment');
  }
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  if (mobileThemeBtn) mobileThemeBtn.addEventListener('click', toggleTheme);

  let currentSize = parseInt(storageGet('dune_font_size', '17'), 10);
  if (isNaN(currentSize)) currentSize = 17;
  function applyFont(sz) {
    currentSize = Math.min(22, Math.max(14, sz));
    document.documentElement.style.setProperty('--body-size', currentSize + 'px');
    storageSet('dune_font_size', currentSize);
  }
  applyFont(currentSize);
  if (fontDecBtn) fontDecBtn.addEventListener('click', function() { applyFont(currentSize - 1); });
  if (fontIncBtn) fontIncBtn.addEventListener('click', function() { applyFont(currentSize + 1); });

  // 6. Comparison Tabs (Frank vs Brian)
  document.querySelectorAll('[data-tabs]').forEach(function(box) {
    const btns = Array.from(box.querySelectorAll('.tab-btn'));
    const panels = Array.from(box.querySelectorAll('.tab-panel'));
    btns.forEach(function(btn, idx) {
      btn.addEventListener('click', function() {
        btns.forEach(function(b, i) { b.classList.toggle('active', i === idx); });
        panels.forEach(function(p, i) { p.classList.toggle('active', i === idx); });
      });
    });
  });

  // 7. Lightbox with Lore Description & Focus Management
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-cap');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  let lightboxReturnFocus = null;

  function openLightbox(src, title, desc) {
    if (!lightbox || !lightboxImg) return;
    lightboxReturnFocus = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = title || '';
    lightboxImg.onerror = function() { this.onerror = null; this.src = 'assets/img/cover-book.webp'; };
    if (lightboxCap) lightboxCap.textContent = title || '';
    if (lightboxDesc) { lightboxDesc.textContent = desc || ''; lightboxDesc.style.display = desc ? '' : 'none'; }
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    if (lightboxClose) lightboxClose.focus();
  }
  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxReturnFocus && typeof lightboxReturnFocus.focus === 'function') {
      lightboxReturnFocus.focus();
    }
    lightboxReturnFocus = null;
  }

  document.querySelectorAll('[data-lightbox-title]').forEach(function(frame) {
    if (!frame.hasAttribute('tabindex')) frame.setAttribute('tabindex', '0');
    if (!frame.hasAttribute('role')) frame.setAttribute('role', 'button');
    frame.addEventListener('click', function() {
      const img = frame.querySelector('img');
      if (!img) return;
      openLightbox(img.src, frame.getAttribute('data-lightbox-title') || img.alt, '');
    });
    frame.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        frame.click();
      }
    });
  });

  if (lightbox) lightbox.addEventListener('click', closeLightbox);
  if (lightboxClose) lightboxClose.addEventListener('click', function(e) { e.stopPropagation(); closeLightbox(); });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) {
        e.preventDefault();
        closeLightbox();
      } else if (sidebar && sidebar.classList.contains('open')) {
        closeSidebar(true);
      }
    } else if (e.key === 'Tab' && lightbox && lightbox.classList.contains('open')) {
      e.preventDefault();
      if (lightboxClose) lightboxClose.focus();
    } else if (e.key === 'Tab' && sidebar && sidebar.classList.contains('open') && window.innerWidth <= 1024) {
      const focusables = Array.from(sidebar.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(function(el) { return !el.hidden && el.getAttribute('aria-hidden') !== 'true' && el.getClientRects().length > 0; });
      if (!focusables.length) { e.preventDefault(); return; }
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || !sidebar.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !sidebar.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    }
  });

  // 8. Visual Codex Renderer (30 Illustrated Cards + 4 Category Filters + Bilingual Search)
  const codexGrid = document.getElementById('codex-grid');
  const codexSearch = document.getElementById('codex-search');
  const codexClearBtn = document.getElementById('codex-clear-btn');
  const codexCount = document.getElementById('codex-count');
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  let activeCategory = 'all';

  function renderCodexCards() {
    if (!codexGrid) return;
    codexGrid.innerHTML = '';
    ENTITIES.forEach(function(ent) {
      const card = document.createElement('article');
      card.className = 'codex-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Xem minh hoạ ' + ent.name);
      card.dataset.cat = ent.cat;
      card.dataset.search = (ent.name + ' ' + ent.sub + ' ' + ent.def + ' ' + ent.aliases).toLowerCase();

      card.innerHTML =
        '<div class="codex-thumb-wrap">' +
          '<img src="' + ent.img + '" alt="' + ent.name.replace(/"/g, '&quot;') + '" loading="lazy" decoding="async">' +
          '<span class="codex-cat-tag">' + ent.catLabel + '</span>' +
        '</div>' +
        '<div class="codex-card-body">' +
          '<div class="codex-card-head">' +
            '<div class="codex-term">' + ent.name + '</div>' +
          '</div>' +
          '<div class="codex-sub">' + ent.sub + ' · ' + ent.canon + '</div>' +
          '<p class="codex-def">' + ent.def + '</p>' +
        '</div>';

      const cardImage = card.querySelector('img');
      if (cardImage) cardImage.addEventListener('error', function() {
        if (this.dataset.fallbackAttempted) { this.hidden = true; return; }
        this.dataset.fallbackAttempted = '1';
        this.src = 'assets/img/cover-book.webp';
      });
      card.addEventListener('click', function() {
        openLightbox(ent.img, ent.name + ' — ' + ent.sub, ent.def);
      });
      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
      codexGrid.appendChild(card);
    });
  }

  function filterCodex() {
    if (!codexGrid) return;
    const q = (codexSearch ? codexSearch.value : '').trim().toLowerCase();
    const cards = Array.from(codexGrid.querySelectorAll('.codex-card'));
    let visible = 0;
    cards.forEach(function(card) {
      const matchCat = activeCategory === 'all' || card.dataset.cat === activeCategory;
      const matchQ = !q || card.dataset.search.indexOf(q) !== -1;
      const show = matchCat && matchQ;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (codexCount) {
      codexCount.textContent = 'Hiển thị ' + visible + ' / ' + cards.length + ' mục minh hoạ';
    }
  }

  renderCodexCards();
  filterCodex();

  if (codexSearch) codexSearch.addEventListener('input', filterCodex);
  if (codexClearBtn) {
    codexClearBtn.addEventListener('click', function() {
      if (codexSearch) codexSearch.value = '';
      activeCategory = 'all';
      filterPills.forEach(function(p) { p.classList.toggle('active', p.dataset.cat === 'all'); });
      filterCodex();
      if (codexSearch) codexSearch.focus();
    });
  }
  filterPills.forEach(function(pill) {
    pill.addEventListener('click', function() {
      activeCategory = pill.dataset.cat || 'all';
      filterPills.forEach(function(p) { p.classList.toggle('active', p === pill); });
      filterCodex();
    });
  });

  // 9. Interactive Inline Entity Hover / Click Preview across Prose
  const popover = document.getElementById('entity-popover');
  const popImg = document.getElementById('entity-pop-img');
  const popCat = document.getElementById('entity-pop-cat');
  const popTitle = document.getElementById('entity-pop-title');
  const popDesc = document.getElementById('entity-pop-desc');

  // Build longest-first regex from all entity patterns
  const patternToId = new Map();
  const allPatterns = [];
  ENTITIES.forEach(function(ent) {
    (ent.patterns || []).forEach(function(pat) {
      patternToId.set(pat.toLowerCase(), ent.id);
      allPatterns.push(pat);
    });
  });
  allPatterns.sort(function(a, b) { return b.length - a.length; });
  const escaped = allPatterns.map(function(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  });
  const entityRegex = new RegExp('(?<![\\p{L}\\p{N}])(' + escaped.join('|') + ')(?![\\p{L}\\p{N}])', 'giu');

  const SKIP_TAGS = new Set(['H1','H2','H3','H4','A','BUTTON','SUMMARY','SCRIPT','STYLE','INPUT','CODE','PRE']);

  function highlightSectionEntities(section) {
    if (!section || section.id === 'codex') return;
    const seenInSection = {};
    const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        let p = node.parentElement;
        while (p && p !== section) {
          if (SKIP_TAGS.has(p.tagName) || p.classList.contains('entity-ref') || p.classList.contains('ch-tag') || p.classList.contains('section-kicker')) {
            return NodeFilter.FILTER_REJECT;
          }
          p = p.parentElement;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) textNodes.push(n);

    textNodes.forEach(function(node) {
      const txt = node.nodeValue;
      entityRegex.lastIndex = 0;
      if (!entityRegex.test(txt)) return;
      entityRegex.lastIndex = 0;

      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let changed = false;
      let m;
      while ((m = entityRegex.exec(txt)) !== null) {
        const matched = m[0];
        const eid = patternToId.get(matched.toLowerCase());
        if (!eid) continue;
        // Limit to max 2 highlights per entity per section to keep typography clean
        if ((seenInSection[eid] || 0) >= 2) continue;
        seenInSection[eid] = (seenInSection[eid] || 0) + 1;

        if (m.index > lastIdx) {
          frag.appendChild(document.createTextNode(txt.slice(lastIdx, m.index)));
        }
        const span = document.createElement('span');
        span.className = 'entity-ref';
        span.dataset.entity = eid;
        span.setAttribute('tabindex', '0');
        span.setAttribute('role', 'button');
        span.textContent = matched;
        frag.appendChild(span);

        lastIdx = m.index + matched.length;
        changed = true;
      }
      if (changed) {
        if (lastIdx < txt.length) frag.appendChild(document.createTextNode(txt.slice(lastIdx)));
        node.parentNode.replaceChild(frag, node);
      }
    });
  }

  document.querySelectorAll('.main section.block').forEach(highlightSectionEntities);

  function positionPopover(el) {
    if (!popover) return;
    const rect = el.getBoundingClientRect();
    const pw = 300;
    const ph = popover.offsetHeight || 340;
    let left = rect.left + rect.width / 2 - pw / 2;
    left = Math.max(12, Math.min(window.innerWidth - pw - 12, left));
    let top = rect.top - ph - 12;
    if (top < 12) top = rect.bottom + 12;
    if (top + ph > window.innerHeight - 12) top = Math.max(12, window.innerHeight - ph - 12);
    popover.style.left = left + 'px';
    popover.style.top = top + 'px';
  }

  function showPopoverFor(el) {
    if (!popover || window.innerWidth <= 680) return;
    const ent = ENTITY_MAP.get(el.dataset.entity);
    if (!ent) return;
    if (popImg) { popImg.src = ent.img; popImg.alt = ent.name; popImg.onerror = function() { this.onerror = null; this.src = 'assets/img/cover-book.webp'; }; }
    if (popCat) popCat.textContent = ent.catLabel + ' · ' + ent.canon;
    if (popTitle) popTitle.textContent = ent.name;
    if (popDesc) popDesc.textContent = ent.def;
    popover.classList.add('show');
    positionPopover(el);
  }
  function hidePopover() {
    if (popover) popover.classList.remove('show');
  }

  const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  if (canHover) {
    document.addEventListener('mouseover', function(e) {
      const ref = e.target.closest('.entity-ref');
      if (ref) showPopoverFor(ref);
    });
    document.addEventListener('mouseout', function(e) {
      const ref = e.target.closest('.entity-ref');
      const next = e.relatedTarget;
      if (ref && !(next && next.closest && next.closest('.entity-ref') === ref)) hidePopover();
    });
  }
  document.addEventListener('focusin', function(e) {
    const ref = e.target.closest('.entity-ref');
    if (ref) showPopoverFor(ref);
  });
  document.addEventListener('focusout', function(e) {
    const ref = e.target.closest('.entity-ref');
    if (ref) hidePopover();
  });
  document.addEventListener('click', function(e) {
    const ref = e.target.closest('.entity-ref');
    if (!ref) return;
    const ent = ENTITY_MAP.get(ref.dataset.entity);
    if (!ent) return;
    hidePopover();
    openLightbox(ent.img, ent.name + ' — ' + ent.sub, ent.def);
  });
  document.addEventListener('keydown', function(e) {
    const ref = e.target.closest && e.target.closest('.entity-ref');
    if (ref && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      ref.click();
    }
  });
  window.addEventListener('scroll', hidePopover, { passive: true });
})();
