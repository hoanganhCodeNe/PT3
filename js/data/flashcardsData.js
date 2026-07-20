// ISTQB CTFL Bilingual EN-VI Flashcards Data
export const flashcardsData = [
  // Chapter 1
  { id: "fc_1", chapterId: "ch1", term: "Verification", definition: "Xác nhận thiết kế: 'Are we building the product right?' Kiểm tra xem sản phẩm có tuân thủ đúng tài liệu kỹ thuật và thiết kế hay không." },
  { id: "fc_2", chapterId: "ch1", term: "Validation", definition: "Xác nhận giá trị: 'Are we building the right product?' Kiểm tra xem sản phẩm có đáp ứng đúng nhu cầu thực tế của người dùng hay không." },
  { id: "fc_3", chapterId: "ch1", term: "Error (Mistake)", definition: "Sai sót do con người tạo ra (ví dụ: hiểu nhầm tài liệu, viết nhầm thuật toán)." },
  { id: "fc_4", chapterId: "ch1", term: "Defect (Bug / Fault)", definition: "Lỗi hiện diện trong tài liệu hoặc mã nguồn do Error gây ra." },
  { id: "fc_5", chapterId: "ch1", term: "Failure", definition: "Sự cố phần mềm hoạt động sai hoặc bị sập khi thực thi trên môi trường thực tế." },
  { id: "fc_6", chapterId: "ch1", term: "Pesticide Paradox", definition: "Nghịch lý thuốc trừ sâu: Nếu lặp lại cùng một bộ test case nhiều lần, nó sẽ không còn tìm thêm được lỗi mới." },
  { id: "fc_7", chapterId: "ch1", term: "Defect Clustering", definition: "Sự tích tụ lỗi: 80% số lỗi phần mềm thường tập trung trong 20% các module cốt lõi (Nguyên lý Pareto)." },
  
  // Chapter 2
  { id: "fc_8", chapterId: "ch2", term: "V-Model", definition: "Mô hình chữ V ghép nối từng giai đoạn phát triển phần mềm với từng mức kiểm thử tương ứng." },
  { id: "fc_9", chapterId: "ch2", term: "Component Testing", definition: "Kiểm thử đơn vị (Unit Test): Kiểm tra các thành phần nhỏ nhất độc lập (hàm, lớp)." },
  { id: "fc_10", chapterId: "ch2", term: "Integration Testing", definition: "Kiểm thử tích hợp: Kiểm tra sự giao tiếp và tương tác giữa các module/hệ thống." },
  { id: "fc_11", chapterId: "ch2", term: "System Testing", definition: "Kiểm thử hệ thống: Kiểm tra toàn bộ hệ thống hoàn chỉnh dựa trên yêu cầu chức năng & phi chức năng." },
  { id: "fc_12", chapterId: "ch2", term: "Acceptance Testing", definition: "Kiểm thử chấp nhận: Do khách hàng hoặc người dùng cuối thực hiện (UAT, Alpha/Beta Test)." },
  { id: "fc_13", chapterId: "ch2", term: "Confirmation Testing (Re-testing)", definition: "Kiểm thử lại: Chạy lại chính xác test case bị lỗi để xác nhận bug đã được sửa." },
  { id: "fc_14", chapterId: "ch2", term: "Regression Testing", definition: "Kiểm thử hồi quy: Kiểm tra lại các vùng chức năng cũ để đảm bảo không bị ảnh hưởng do việc sửa lỗi." },
  
  // Chapter 3
  { id: "fc_15", chapterId: "ch3", term: "Static Testing", definition: "Kiểm thử tĩnh: Kiểm tra tài liệu hoặc code mà KHÔNG chạy chương trình (Reviews & Static Analysis)." },
  { id: "fc_16", chapterId: "ch3", term: "Walkthrough", definition: "Review do tác giả (Author) chủ trì trình bày để hướng dẫn team và thu thập phản hồi." },
  { id: "fc_17", chapterId: "ch3", term: "Inspection", definition: "Loại review nghiêm ngặt nhất, do Moderator điều phối, có quy trình chuẩn và đo lường chỉ số lỗi." },
  { id: "fc_18", chapterId: "ch3", term: "Static Analysis", definition: "Phân tích tĩnh bằng công cụ tự động để phát hiện lỗi cú pháp, biến chưa dùng, độ phức tạp code." },
  
  // Chapter 4
  { id: "fc_19", chapterId: "ch4", term: "Equivalence Partitioning (EP)", definition: "Phân vùng tương đương: Chia dữ liệu vào thành các nhóm có hành vi giống nhau và chọn đại diện." },
  { id: "fc_20", chapterId: "ch4", term: "Boundary Value Analysis (BVA)", definition: "Phân tích giá trị biên: Kiểm thử tại các điểm biên của phân vùng tương đương." },
  { id: "fc_21", chapterId: "ch4", term: "Decision Table Testing", definition: "Bảng quyết định: Kỹ thuật kiểm thử tổ hợp các điều kiện đầu vào tạo ra các hành động khác nhau." },
  { id: "fc_22", chapterId: "ch4", term: "State Transition Testing", definition: "Kiểm thử chuyển trạng thái: Kiểm tra các bước chuyển đổi trạng thái của hệ thống theo sự kiện." },
  { id: "fc_23", chapterId: "ch4", term: "Statement Coverage", definition: "Độ phủ câu lệnh: Tỷ lệ phần trăm các dòng lệnh mã nguồn được thực thi bởi bộ test." },
  { id: "fc_24", chapterId: "ch4", term: "Decision Coverage", definition: "Độ phủ quyết định: Tỷ lệ phần trăm các nhánh Đúng/Sai của câu lệnh điều kiện được thực thi." },
  { id: "fc_25", chapterId: "ch4", term: "Exploratory Testing", definition: "Kiểm thử khám phá: Tester đồng thời học hỏi, thiết kế và thực thi test case cùng một lúc." },
  
  // Chapter 5
  { id: "fc_26", chapterId: "ch5", term: "Test Independence", definition: "Mức độ độc lập của người kiểm thử so với lập trình viên (giúp phát hiện lỗi khách quan hơn)." },
  { id: "fc_27", chapterId: "ch5", term: "Entry Criteria", definition: "Tiêu chí bắt đầu: Các điều kiện phải hoàn tất trước khi bắt đầu một giai đoạn kiểm thử." },
  { id: "fc_28", chapterId: "ch5", term: "Exit Criteria", definition: "Tiêu chí kết thúc: Các tiêu chí phải đạt được để tuyên bố hoàn thành giai đoạn kiểm thử." },
  { id: "fc_29", chapterId: "ch5", term: "Severity", definition: "Mức độ nghiêm trọng của lỗi ảnh hưởng tới mặt kỹ thuật/hệ thống." },
  { id: "fc_30", chapterId: "ch5", term: "Priority", definition: "Độ ưu tiên sửa lỗi khẩn cấp theo góc độ kinh doanh và yêu cầu khách hàng." },
  { id: "fc_31", chapterId: "ch5", term: "Risk-based Testing", definition: "Kiểm thử dựa trên rủi ro: Ưu tiên thiết kế và chạy test case ở các vùng có xác suất và tác động rủi ro cao nhất." },
  
  // Chapter 6
  { id: "fc_32", chapterId: "ch6", term: "Pilot Project", definition: "Dự án thử nghiệm trước khi áp dụng rộng rãi một công cụ kiểm thử mới vào doanh nghiệp." },
  { id: "fc_33", chapterId: "ch6", term: "Data-driven Testing", definition: "Tự động hóa tách dữ liệu test (Excel/CSV) ra khỏi script kiểm thử." },
  { id: "fc_34", chapterId: "ch6", term: "Keyword-driven Testing", definition: "Tự động hóa sử dụng các từ khóa hành động (Click, Input) để xây dựng kịch bản kiểm thử." },
  { id: "fc_35", chapterId: "ch6", term: "Test Harness", definition: "Môi trường kiểm thử chứa các Stubs & Drivers giả lập để hỗ trợ thực thi Unit/Integration test." }
];
