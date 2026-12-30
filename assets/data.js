/* Nội dung và cấu hình bài học. Sửa file này, không cần đụng app.js. */

window.CONFIG = {
  // Ảnh trang 23–27 xuất từ slide gốc. Trang nào không khai báo thì hiện bản tóm lược.
  pageImages: Object.fromEntries([23, 24, 25, 26, 27].map((n) => [n, `assets/pages/trang-${n}.jpg`])),
};

// Mỗi chapter là một video YouTube; seconds là thời lượng thật của video đó.
// checkPool: số câu (trong quiz) đúng chủ đề chapter; mỗi clip rút ngẫu nhiên 2–3 câu để hỏi.
window.LESSON = {
  id: 'phan-2-nhiem-vu-trong-tam-2026',
  chapters: [
    {
      title: 'Giới thiệu nhiệm vụ trọng tâm', video: 'qfQJZq2gTYI', seconds: 209, checkPool: [1, 2, 6, 8], page: 23,
      sections: [{
        heading: 'Mở đầu Phần 2',
        items: [
          'Năng lực, thể chế và hạ tầng số',
          'Nền tảng số và ứng dụng số',
          'Dữ liệu số và an ninh mạng',
          'Nhân lực số và chống lãng phí',
        ],
      }],
      highlight: 'Năm 2026 là năm tăng tốc nhằm tạo chuyển biến thực chất, chuyển đổi toàn diện phương thức lãnh đạo của Đảng trên môi trường số.',
      lead: 'Trong Phần 2, chúng ta cùng tìm hiểu các nhiệm vụ trọng tâm chuyển đổi số trong các cơ quan Đảng năm 2026. Nội dung được triển khai theo các nhóm nhiệm vụ, từ xây dựng năng lực và thể chế, phát triển hạ tầng và nền tảng số, đến dữ liệu, an ninh mạng, nguồn nhân lực và sử dụng hiệu quả nguồn lực đầu tư.',
    },
    {
      title: 'Năng lực, thể chế, hạ tầng số', video: 'fV2bXnvcpn0', seconds: 211, checkPool: [9, 19, 25], page: 24,
      sections: [
        {
          heading: '2.1. Nhận thức và năng lực số',
          items: [
            'Xây dựng kho học liệu số trên Sổ tay Đảng viên và Bình dân học vụ số.',
            'Ban hành Bộ chỉ số đánh giá năng lực số gắn với thi đua, bổ nhiệm.',
            'Đẩy mạnh truyền thông đa nền tảng.',
          ],
          remember: 'Phát triển năng lực số cần gắn với học tập, đánh giá năng lực và truyền thông thường xuyên, không chỉ dừng ở việc trang bị công nghệ.',
        },
        {
          heading: '2.2. Lãnh đạo và thể chế',
          items: [
            'Người đứng đầu chịu trách nhiệm và lấy sản phẩm số làm căn cứ đánh giá.',
            'Kiện toàn Ban Chỉ đạo.',
            'Hoàn thiện quy định lưu trữ số.',
            'Xây dựng danh mục dữ liệu dùng chung và cơ chế kết nối với khối Nhà nước.',
          ],
          remember: 'Vai trò lãnh đạo, cơ chế chỉ đạo và quy định quản lý là những điều kiện quan trọng để chuyển đổi số được triển khai thống nhất.',
        },
        {
          heading: '2.3. Hạ tầng số đồng bộ',
          items: [
            'Hoàn thành Trung tâm dữ liệu Đảng.',
            'Phổ cập chữ ký số cho cán bộ, tiến tới toàn đảng viên.',
            'Chuẩn hóa mạng lưới, xóa vùng “lõm sóng”.',
            'Áp dụng mô hình dùng chung hạ tầng.',
          ],
          remember: 'Hạ tầng số cần được đầu tư đồng bộ, có khả năng kết nối và dùng chung, tạo nền tảng cho các hệ thống và dịch vụ số.',
        },
      ],
    },
    {
      title: 'Nền tảng số, ứng dụng số', video: 'dd9i77iRrEU', seconds: 161, checkPool: [5, 7, 16, 18], page: 25,
      sections: [
        {
          heading: '2.4. Hoàn thiện hệ thống điều hành và nền tảng định danh',
          items: ['Hoàn thiện hệ thống điều hành, nền tảng định danh SSO và tích hợp, chia sẻ dữ liệu liên thông.'],
          remember: 'Nền tảng số dùng chung hỗ trợ kết nối và chia sẻ dữ liệu liên thông.',
        },
        {
          heading: 'Phát triển ứng dụng phục vụ hoạt động của Đảng',
          items: ['Nâng cấp Sổ tay Đảng viên điện tử, phát triển ứng dụng chuyên ngành và dịch vụ công của Đảng trực tuyến toàn trình.'],
          remember: 'Ứng dụng số cần gắn với nghiệp vụ và hoạt động thực tế.',
        },
        {
          heading: 'Đẩy mạnh ứng dụng AI',
          items: ['Ứng dụng AI trong phân tích, tổng hợp thông tin và xây dựng trợ lý ảo phục vụ công tác lãnh đạo.'],
          remember: 'AI được nêu với vai trò hỗ trợ phân tích, tổng hợp thông tin và trợ lý ảo phục vụ lãnh đạo.',
        },
      ],
    },
    {
      title: 'Dữ liệu số, an ninh mạng', video: 'O39XXcddIBA', seconds: 50, checkPool: [3, 10, 14, 15, 20], page: 26,
      sections: [
        {
          heading: '2.5. Phát triển dữ liệu số và cải cách',
          items: [
            'Xây dựng kho dữ liệu tập trung theo tiêu chí: đúng, đủ, sạch, sống, thống nhất, dùng chung.',
            'Số hóa toàn bộ hồ sơ.',
            'Đơn giản hóa và tối ưu quy trình trước khi số hóa.',
            'Mục tiêu giảm ít nhất 30% thời gian xử lý thủ tục hành chính.',
          ],
          remember: 'Không nên chỉ chuyển nguyên trạng quy trình giấy lên phần mềm. Cần rà soát, đơn giản hóa và tối ưu quy trình trước khi số hóa.',
        },
        {
          heading: '2.6. Bảo đảm an ninh thông tin',
          items: [
            '100% hệ thống thông tin phải được phê duyệt cấp độ an toàn.',
            'Vận hành Trung tâm giám sát an ninh mạng (SOC) 24/7.',
            'Sử dụng xác thực đa lớp.',
            'Bảo đảm tuyệt đối bí mật nhà nước.',
          ],
          remember: 'An ninh thông tin phải được xem là yêu cầu xuyên suốt trong quá trình xây dựng, vận hành và khai thác hệ thống số.',
        },
      ],
    },
    {
      title: 'Nhân lực số, chống lãng phí', video: 'lCW6TMTVvas', seconds: 30, checkPool: [12, 22, 24], page: 27,
      sections: [
        {
          heading: '2.7. Đào tạo toàn diện',
          items: [
            'Đào tạo quản trị số cho lãnh đạo.',
            'Trang bị kỹ năng khai thác dữ liệu cho cán bộ.',
            'Đào tạo nghiệp vụ chuyên sâu cho nhân sự chuyên trách.',
          ],
        },
        { heading: 'Hoàn thiện vị trí việc làm số', items: ['Thiết lập rõ ràng các vị trí việc làm gắn với kỹ năng số.'] },
        {
          heading: 'Kiểm soát đầu tư công nghệ',
          items: ['Kiểm soát chặt chẽ đầu tư công nghệ để tránh trùng lặp, lãng phí.'],
          remember: 'Phát triển nguồn nhân lực số cần phù hợp với vai trò của từng nhóm đối tượng. Song song với đào tạo và bố trí vị trí việc làm, cần kiểm soát đầu tư công nghệ, tránh triển khai các hệ thống trùng lặp và lãng phí.',
        },
      ],
      stats: [
        { value: '30–50%', label: 'Mục tiêu giảm chi phí hành chính thường xuyên' },
        { value: '≥ 50%', label: 'Mục tiêu giảm khối lượng văn bản giấy truyền thống' },
      ],
    },
  ],
  objectives: [
    'Nhận diện các nhóm nhiệm vụ trọng tâm chuyển đổi số trong các cơ quan Đảng năm 2026.',
    'Trình bày được các nhiệm vụ về năng lực số, lãnh đạo và thể chế, hạ tầng số.',
    'Nêu được định hướng phát triển nền tảng số, ứng dụng số và ứng dụng AI trong công tác lãnh đạo.',
    'Hiểu yêu cầu xây dựng dữ liệu số, cải cách quy trình và bảo đảm an ninh thông tin.',
    'Nhận diện yêu cầu phát triển nhân lực số và kiểm soát đầu tư công nghệ để tránh trùng lặp, lãng phí.',
  ],
  // answer: chỉ số đáp án đúng (0 = A). Để null cho đến khi đơn vị đào tạo phê duyệt.
  quiz: [
    { topic: 'Trắc nghiệm', q: 'Chuyển đổi số trong cơ quan Đảng trước hết là trách nhiệm của ai?', options: ['Bộ phận CNTT', 'Cấp ủy và người đứng đầu cơ quan', 'Đơn vị tư vấn'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Chuyển đổi số cần được xác định là gì trong cơ quan?', options: ['Nhiệm vụ hỗ trợ', 'Nhiệm vụ trọng tâm', 'Nhiệm vụ dài hạn'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Dữ liệu trong chuyển đổi số được xem là gì?', options: ['Tài liệu lưu trữ', 'Tài nguyên chiến lược', 'Công cụ phụ trợ'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Thành phần nào là cốt lõi của chuyển đổi số?', options: ['Hồ sơ giấy', 'Dữ liệu số', 'Văn bản thủ công'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Công nghệ nào là động lực chính của chuyển đổi số?', options: ['Trí tuệ nhân tạo (AI)', 'Máy in', 'Mạng'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Mục tiêu của chuyển đổi số là gì?', options: ['Tăng chi phí', 'Nâng cao hiệu quả hoạt động', 'Tăng nhân lực'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Công cụ nào hỗ trợ lãnh đạo theo dõi tình hình thời gian thực?', options: ['Báo cáo giấy', 'Dashboard (bảng điều khiển số)', 'Hồ sơ lưu trữ'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Yếu tố quyết định thành công của chuyển đổi số là gì?', options: ['Công nghệ', 'Đổi mới tư duy và lãnh đạo', 'Kinh phí'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Vì sao người đứng đầu giữ vai trò quyết định trong chuyển đổi số?', options: ['Có quyền phân công', 'Dẫn dắt thay đổi toàn diện', 'Quản lý tài chính'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Vì sao cần chuẩn hóa dữ liệu?', options: ['Để lưu trữ', 'Để kết nối và chia sẻ hiệu quả', 'Để tăng dung lượng'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Vì sao cần môi trường làm việc số?', options: ['Giảm giao tiếp', 'Tăng minh bạch, hiệu quả', 'Giảm nhân sự'], answer: null },
    { topic: 'Nhân lực số', q: 'Vì sao cần đào tạo kỹ năng số cho cán bộ?', options: ['Để thi đua', 'Để thích ứng môi trường số', 'Để tăng bằng cấp'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Kết nối dữ liệu giữa các cơ quan nhằm mục đích gì?', options: ['Tăng phức tạp', 'Nâng cao phối hợp, giảm trùng lặp', 'Tăng chi phí'], answer: null },
    { topic: 'An ninh thông tin', q: 'Vì sao cần bảo đảm an toàn thông tin?', options: ['Để kiểm tra', 'Bảo vệ dữ liệu và hệ thống', 'Để tăng chi phí'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Vì sao cần cải cách quy trình trước khi số hóa?', options: ['Cho dễ làm', 'Tránh số hóa quy trình lỗi thời', 'Tăng tốc độ'], answer: null },
    { topic: 'Ứng dụng AI', q: 'Vai trò của AI trong tham mưu là gì?', options: ['Thay thế con người', 'Hỗ trợ phân tích, dự báo', 'Lưu trữ dữ liệu'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Vì sao cần gắn chuyển đổi số với cải cách hành chính?', options: ['Để tăng thủ tục', 'Để nâng cao hiệu quả xử lý công việc', 'Để tăng hồ sơ'], answer: null },
    { topic: 'Nền tảng số dùng chung', q: 'Vì sao cần xây dựng nền tảng số dùng chung?', options: ['Để tăng đầu tư', 'Để tránh trùng lặp, tăng hiệu quả', 'Để phân tán dữ liệu'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Người đứng đầu cần làm gì để thúc đẩy chuyển đổi số?', options: ['Chỉ ban hành văn bản', 'Trực tiếp sử dụng hệ thống số, nêu gương', 'Giao cấp dưới'], answer: null },
    { topic: 'Dữ liệu số', q: 'Đơn vị cần làm gì với dữ liệu hiện có?', options: ['Lưu trữ', 'Chuẩn hóa, làm sạch, kết nối', 'Xóa bỏ'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Cách giảm văn bản giấy hiệu quả là gì?', options: ['Hạn chế in', 'Sử dụng hệ thống điện tử, ký số', 'Giảm nội dung'], answer: null },
    { topic: 'Chống lãng phí', q: 'Để tránh lãng phí đầu tư số cần gì?', options: ['Tăng chi', 'Kiểm soát trùng lặp hệ thống', 'Giảm đầu tư'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Cách nâng cao hiệu quả tham mưu là gì?', options: ['Tăng báo cáo', 'Sử dụng dữ liệu và công nghệ', 'Tăng họp'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Cách đo hiệu quả chuyển đổi số là gì?', options: ['Số hệ thống', 'Kết quả thực chất', 'Số cuộc họp'], answer: null },
    { topic: 'Trắc nghiệm', q: 'Để xây dựng văn hóa số, đơn vị cần làm gì?', options: ['Giữ nguyên cách làm cũ', 'Khuyến khích đổi mới, học tập công nghệ', 'Hạn chế thay đổi'], answer: null },
    { topic: 'Tình huống lãnh đạo', q: 'Tại đơn vị, hệ thống quản lý văn bản điện tử đã triển khai nhưng lãnh đạo vẫn yêu cầu in ra giấy để ký và xử lý song song. Với vai trò người đứng đầu, giải pháp phù hợp nhất là gì?', options: ['Duy trì song song để bảo đảm an toàn', 'Giao bộ phận CNTT xử lý triệt để', 'Trực tiếp sử dụng chữ ký số, chỉ đạo bỏ quy trình giấy, lấy mình làm gương để thay đổi thói quen'], answer: null },
    { topic: 'Tình huống dữ liệu và tham mưu', q: 'Tại cơ quan, có nhiều hệ thống dữ liệu rời rạc giữa các phòng ban, dẫn đến báo cáo chậm, số liệu không thống nhất. Với vai trò cơ quan tham mưu, cần ưu tiên giải pháp nào?', options: ['Yêu cầu các đơn vị gửi báo cáo định kỳ chi tiết hơn', 'Tăng nhân lực tổng hợp số liệu', 'Chuẩn hóa dữ liệu, xây dựng nền tảng tích hợp và chia sẻ dữ liệu dùng chung'], answer: null },
    { topic: 'Tình huống triển khai thực tế', q: 'TP.HCM đặt mục tiêu giảm 30% thời gian xử lý thủ tục hành chính, nhưng nhiều đơn vị mới chỉ “đưa quy trình giấy lên phần mềm” mà chưa cải tiến quy trình. Cách xử lý đúng là gì?', options: ['Tiếp tục số hóa toàn bộ quy trình hiện có', 'Tăng cường kiểm tra tiến độ thực hiện', 'Rà soát, đơn giản hóa quy trình trước, sau đó mới số hóa để tối ưu hiệu quả.'], answer: null },
  ],
};
