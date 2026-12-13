// Nội dung của trang. Muốn cập nhật bài, video hay dự án cuối khóa, chỉ cần sửa file này.
export const course = {
  title: 'Ứng dụng công nghệ trí tuệ nhân tạo trong dạy-học ngoại ngữ',
  classCode: 'FLF3001 2',
  group: 'Nhóm 1',
  lecturer: 'ThS. Nguyễn Thị Lan Hường',
  members: [
    { name: 'Dương Hoàng Hiệp', id: '24040054', role: 'Trưởng nhóm' },
    { name: 'Vũ Đức Linh', id: '24040087', role: 'Thành viên' },
    { name: 'Doãn Minh Tuấn', id: '24040147', role: 'Thành viên' },
    { name: 'Nguyễn Phương Anh', id: '24040010', role: 'Thành viên' },
    { name: 'Vũ Hương Giang', id: '24040048', role: 'Thành viên' },
  ],
};

// Sản phẩm được chọn để chấm điểm giữa kỳ
export const featured = {
  id: 'module-9',
  no: 9,
  title: 'Thiết kế ngữ liệu học tập và phát triển kỹ năng nói với AI',
  activity: 'Activity Plan “Người chấm và máy chấm” (20 phút)',
  summary:
    'Hoạt động luyện nói Part 2 cho lớp luyện thi IELTS trình độ B2, trong đó học sinh đối chiếu điểm do bạn chấm với điểm do AI chấm. Thiết kế dựa trên bảy lần thử nghiệm độ tin cậy của công cụ Luyện Nói, kèm nhật ký phản ánh và bộ ý tưởng hoạt động nói có ứng dụng AI.',
  facts: [
    ['Đối tượng', '16 học sinh lớp 11, 12 · band 5.5-6.0 (B2)'],
    ['Công cụ AI', 'Luyện Nói, Lớp Nói'],
    ['Minh chứng', '7 lần thử nghiệm, 15 ảnh chụp màn hình'],
    ['Báo cáo', '46 trang'],
  ],
  file: 'files/module-9.pdf',
  pages: 46,
  sizeKB: 2012,
  ratio: 1.4128,
  fan: [
    { thumb: 'thumbs/module-9.webp', page: 1 },
    { thumb: 'thumbs/module-9-p8.webp', page: 8 },
    { thumb: 'thumbs/module-9-p21.webp', page: 21 },
    { thumb: 'thumbs/module-9-p37.webp', page: 37 },
  ],
  toc: [
    ['Tổng quan', 1],
    ['Bối cảnh và công cụ', 1],
    ['Activity Plan', 6],
    ['Mục tiêu', 8],
    ['Vai trò của AI', 9],
    ['Tiến trình', 10],
    ['Đánh giá, rubric', 12],
    ['Thử nghiệm 7 lần', 20],
    ['Nhật ký phản ánh', 35],
    ['Bộ ý tưởng', 37],
    ['Tài liệu tham khảo', 41],
    ['Học liệu (phụ lục)', 44],
  ],
  // Dán link nhúng video vào đây (YouTube: https://www.youtube.com/embed/ID,
  // Canva: Chia sẻ → Nhúng → lấy đường dẫn có đuôi ?embed). Để null nếu chưa có.
  video: { embed: 'https://www.youtube-nocookie.com/embed/vxf6NmCmz_Y?rel=0', link: 'https://www.youtube.com/watch?v=vxf6NmCmz_Y' },
};

// Các bài nộp để kiểm đếm số lượng
export const midterm = [
  {
    id: 'module-5', no: 5, skill: 'Thiết kế bài giảng',
    title: 'Ứng dụng AI trong thiết kế bài giảng và phát triển các lĩnh vực ngôn ngữ',
    summary: 'Giáo án lớp 10 (A2-B1) xây dựng cùng Google Gemini qua bốn bước: khởi tạo, đối thoại với AI, thẩm định và chuẩn bị sản phẩm bàn giao.',
    tools: ['Google Gemini'], file: 'files/module-5.pdf', thumb: 'thumbs/module-5.webp', pages: 13, sizeKB: 299, ratio: 1.4128,
  },
  {
    id: 'module-6', no: 6, skill: 'Đọc hiểu',
    title: 'Thiết kế ngữ liệu học tập và phát triển kỹ năng đọc hiểu với AI',
    summary: 'Bài đọc chủ đề Environment cho lớp 12 (B1-B2); đối chiếu hai phiên bản ngữ liệu theo năm tiêu chí trước khi đưa vào lớp.',
    tools: ['Google Gemini', 'ChatGPT'], file: 'files/module-6.pdf', thumb: 'thumbs/module-6.webp', pages: 37, sizeKB: 530, ratio: 1.4128,
  },
  {
    id: 'module-7', no: 7, skill: 'Nghe hiểu',
    title: 'Thiết kế ngữ liệu học tập và phát triển kỹ năng nghe hiểu với AI',
    summary: 'Bài nghe trình độ B1 về biến đổi khí hậu: Gemini viết kịch bản và câu hỏi, ElevenLabs chuyển kịch bản thành audio; kèm đánh giá công cụ.',
    tools: ['Google Gemini', 'ElevenLabs'], file: 'files/module-7.pdf', thumb: 'thumbs/module-7.webp', pages: 29, sizeKB: 861, ratio: 1.4128,
  },
  {
    id: 'module-8', no: 8, skill: 'Viết',
    title: 'Thiết kế ngữ liệu học tập và phát triển kỹ năng viết với AI',
    summary: 'Bài dạy viết cho lớp 11 khoảng 40 học sinh dùng Grammarly để tự sửa bài, kèm bộ quy tắc ứng dụng AI trong dạy và học viết.',
    tools: ['Grammarly'], file: 'files/module-8.pdf', thumb: 'thumbs/module-8.webp', pages: 8, sizeKB: 961, ratio: 1.4128,
  },
];

// Dự án cuối khóa
export const finalProject = {
  option: 'Lựa chọn 1',
  brief: 'Thiết kế một chatbot phục vụ dạy học cho học viên hoặc hỗ trợ giáo viên.',
  totalModules: 12,
  product: {
    name: 'SpeakBud',
    title: 'Chatbot AI hỗ trợ phát triển kỹ năng giao tiếp tiếng Anh thông qua các tình huống nhập vai tương tác',
  },
  web: { url: 'https://speakquest-willowmere.vercel.app/' },
  report: {
    file: 'files/du-an-cuoi-khoa.pdf', pages: 61, sizeKB: 3245, ratio: 1.4142, title: 'Báo cáo dự án cuối khóa',
    facts: [
      ['Cấu trúc', '3 chương, kết luận và tài liệu tham khảo'],
      ['Minh chứng', '22 bảng, 24 hình, 8 prompt'],
      ['Thử nghiệm', 'Kiểm thử nội bộ và trải nghiệm với 5 học sinh lớp 6'],
      ['Báo cáo', '61 trang'],
    ],
    fan: [
      { thumb: 'thumbs/du-an-p1.webp', page: 1 },
      { thumb: 'thumbs/du-an-p35.webp', page: 35 },
      { thumb: 'thumbs/du-an-p22.webp', page: 22 },
      { thumb: 'thumbs/du-an-p30.webp', page: 30 },
    ],
    // Số trang theo trình đọc PDF
    toc: [
      ['Mở đầu', 8],
      ['Cơ sở lý luận', 10],
      ['Cơ sở thực tiễn', 17],
      ['Giới thiệu chatbot', 20],
      ['Thiết lập prompt', 22],
      ['Ngữ liệu đầu vào', 29],
      ['Giao diện', 34],
      ['Minh họa câu trả lời', 44],
      ['Kiểm thử và điều chỉnh', 50],
      ['SWOT', 54],
      ['Kết luận', 57],
      ['Tài liệu tham khảo', 58],
    ],
  },
  evaluation: {
    criteria: [
      ['Đóng góp', 'Đóng góp vào việc hoàn thành sản phẩm của nhóm'],
      ['Hợp tác', 'Hợp tác hiệu quả với các thành viên khác'],
      ['Chất lượng', 'Hoàn thành hiệu quả nhiệm vụ được giao'],
      ['Hỗ trợ', 'Hỗ trợ các thành viên khác trong nhóm'],
      ['Thái độ', 'Thái độ làm việc phù hợp và tích cực'],
    ],
    max: 20,
    rows: [
      { name: 'Dương Hoàng Hiệp', id: '24040054', duty: 'Trưởng nhóm: phân công, điều phối và tổng hợp công việc', scores: [20, 20, 20, 20, 20] },
      { name: 'Vũ Đức Linh', id: '24040087', duty: 'Thành viên: hoàn thành xuất sắc nhiệm vụ được giao', scores: [20, 20, 20, 20, 20] },
      { name: 'Doãn Minh Tuấn', id: '24040147', duty: 'Thành viên: hoàn thành xuất sắc nhiệm vụ được giao', scores: [20, 20, 20, 20, 20] },
      { name: 'Nguyễn Phương Anh', id: '24040010', duty: 'Thành viên: hoàn thành xuất sắc nhiệm vụ được giao', scores: [20, 20, 20, 20, 20] },
      { name: 'Vũ Hương Giang', id: '24040048', duty: 'Thành viên: hoàn thành xuất sắc nhiệm vụ được giao', scores: [20, 20, 20, 20, 20] },
    ],
  },
};
