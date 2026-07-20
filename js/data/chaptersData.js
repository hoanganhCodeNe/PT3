// ISTQB CTFL Syllabus & Slide Theory Data (Deep Comprehensive Version)
export const chaptersData = [
  {
    id: "ch1",
    code: "SWT1",
    title: "Chapter 1: Fundamentals of Testing",
    subtitle: "Cơ sở cốt lõi & Nguyên tắc cơ bản của Kiểm thử phần mềm",
    icon: "fa-cubes",
    summary: `
### 1. Kiểm thử phần mềm là gì? (What is Testing?)
- Kiểm thử phần mềm KHÔNG CHỈ là thực thi các bài test (Test Execution). Đó là một **quy trình toàn diện (Process)** kéo dài suốt vòng đời phát triển phần mềm (SDLC), bao gồm lập kế hoạch, phân tích, thiết kế, chuẩn bị, thực thi, báo cáo và đánh giá tiêu chuẩn kết thúc.
- **Mục tiêu cốt lõi của kiểm thử**:
  1. Đánh giá chất lượng của sản phẩm và các tài liệu liên quan.
  2. Ngăn ngừa lỗi (Defect Prevention) bằng cách kiểm tra tài liệu yêu cầu và thiết kế sớm.
  3. Tìm kiếm khuyết tật (Defects) và sự cố (Failures) trước khi phần mềm được đưa vào vận hành.
  4. Giảm thiểu rủi ro vận hành (Operational Risk) xuống mức chấp nhận được.
  5. Cung cấp thông tin đầy đủ về mức độ chất lượng cho các bên liên quan (Stakeholders) để đưa ra quyết định phát hành.
  6. Tuân thủ các tiêu chuẩn pháp lý, hợp đồng và ngành.

### 2. Sự khác biệt giữa Testing và Debugging
- **Testing (Kiểm thử)**: Hoạt động tìm kiếm các sự cố (Failures) do lỗi phần mềm gây ra. Kiểm thử cho biết hệ thống có hoạt động đúng thiết kế hay không. Do Tester hoặc Developer thực hiện.
- **Debugging (Gỡ lỗi)**: Hoạt động xác định vị trí nguyên nhân lỗi (Locate), phân tích bản chất (Analyze) và sửa chữa mã nguồn (Fix/Repair). Đây là công việc của **Lập trình viên (Developer)**.

### 3. Phân biệt Error, Defect, Failure và Root Cause
- **Error (Mistake - Sai sót)**: Hành động sai lầm của con người khi viết code, hiểu sai tài liệu spec, hoặc chịu áp lực thời gian.
- **Defect (Fault / Bug - Khuyết tật)**: Lỗi nằm trong mã nguồn, tài liệu thiết kế hoặc tài liệu yêu cầu do Error tạo ra.
- **Failure (Sự cố)**: Hiện tượng phần mềm vận hành sai, cho kết quả không như mong đợi hoặc bị sập (Crash) khi chạy thực tế do Defect được kích hoạt.
- **Root Cause (Nguyên nhân gốc)**: Nguyên nhân sâu xa nhất dẫn đến Error (ví dụ: nhân viên thiếu đào tạo, quy trình làm việc lỏng lẻo). Phân tích nguyên nhân gốc (Root Cause Analysis - RCA) giúp phòng ngừa lỗi tương tự trong tương lai.

### 4. So sánh chi tiết Verification và Validation
- **Verification (Xác nhận quy trình / thiết kế)**:
  - *Câu hỏi cốt lõi*: **"Are we building the product right?"** (Chúng ta có đang xây dựng sản phẩm đúng theo thiết kế không?)
  - *Bản chất*: Kiểm tra sự tuân thủ đối với các tài liệu yêu cầu, quy chuẩn kỹ thuật và kiến trúc.
  - *Phương pháp*: Chủ yếu dùng **Static Testing** (Review tài liệu, Kiểm tra mã nguồn).
- **Validation (Xác nhận giá trị thực tế)**:
  - *Câu hỏi cốt lõi*: **"Are we building the right product?"** (Chúng ta có đang xây dựng đúng sản phẩm mà người dùng cần không?)
  - *Bản chất*: Kiểm tra xem phần mềm có đáp ứng đúng nhu cầu thực tế, mong đợi và môi trường vận hành của người dùng cuối hay không.
  - *Phương pháp*: Chủ yếu dùng **Dynamic Testing** (Thực thi phần mềm, UAT, Alpha/Beta test).

### 5. Quality Assurance (QA) vs Quality Control (QC)
- **Quality Assurance (QA)**: Tập trung vào **Quy trình (Process-oriented)**. Nhắm tới việc phòng ngừa lỗi xảy ra bằng cách hoàn thiện quy trình phát triển.
- **Quality Control (QC)**: Tập trung vào **Sản phẩm (Product-oriented)**. Nhắm tới việc phát hiện và khắc phục các lỗi có trong sản phẩm phần mềm (bao gồm các hoạt động Testing).

### 6. 7 Nguyên tắc kiểm thử vàng (7 Testing Principles)
1. **Kiểm thử cho biết sự hiện diện của lỗi (Testing shows presence of defects)**: Kiểm thử chỉ có thể chứng minh phần mềm có chứa lỗi, KHÔNG THỂ chứng minh phần mềm 100% không có lỗi.
2. **Kiểm thử kiệt quệ là không thể (Exhaustive testing is impossible)**: Không thể thử nghiệm tất cả các trường hợp đầu vào trừ các ứng dụng cực kỳ đơn giản. Cần dùng phân tích rủi ro và ưu tiên kiểm thử.
3. **Kiểm thử sớm (Early testing)**: Các hoạt động kiểm thử phải bắt đầu càng sớm càng tốt trong vòng đời SDLC để phát hiện lỗi ngay trên tài liệu, giúp tiết kiệm chi phí sửa lỗi gấp nhiều lần.
4. **Sự tích tụ của lỗi (Defect clustering)**: Phần lớn các lỗi nghiêm trọng thường tập trung ở một số ít module cốt lõi (Nguyên lý Pareto 80/20: 80% lỗi nằm ở 20% modules).
5. **Nghịch lý thuốc trừ sâu (Pesticide paradox)**: Nếu lặp đi lặp lại cùng một bộ test script nhiều lần, nó sẽ không còn tìm ra lỗi mới. Bộ test case cần được cập nhật và thay đổi thường xuyên.
6. **Kiểm thử phụ thuộc vào ngữ cảnh (Testing is context dependent)**: Mỗi loại phần mềm cần phương pháp kiểm thử khác nhau (ví dụ: Trang web thương mại điện tử test khác với Hệ thống điều khiển máy bay hay Phần mềm y tế).
7. **Sự ngụy biện về việc không có lỗi (Absence-of-errors fallacy)**: Sửa hết tất cả các lỗi được tìm thấy không có nghĩa là phần mềm sẽ thành công nếu nó không đáp ứng đúng nhu cầu và mong đợi của người dùng.

### 7. Quy trình kiểm thử cơ bản (Fundamental Test Process - 7 Bước)
1. **Test Planning (Lập kế hoạch)**: Xác định mục tiêu, phạm vi, rủi ro, chiến lược và phương pháp kiểm thử.
2. **Test Monitoring and Control (Theo dõi & Điều khiển)**: So sánh tiến độ thực tế với kế hoạch ban đầu, đưa ra điều chỉnh kịp thời khi có lệch hướng.
3. **Test Analysis (Phân tích kiểm thử)**: Phân tích Test Basis (tài liệu spec, yêu cầu) để xác định các tính năng cần test ("Cần test cái gì?").
4. **Test Design (Thiết kế kiểm thử)**: Chuyển các điều kiện kiểm thử thành Test Case chi tiết, thiết kế dữ liệu test (Test Data) và môi trường ("Test như thế nào?").
5. **Test Implementation (Triển khai kiểm thử)**: Sắp xếp các test case thành chuỗi thực thi (Test Suite), chuẩn bị môi trường test và dữ liệu thực tế.
6. **Test Execution (Thực thi kiểm thử)**: Chạy các bài test case, so sánh Kết quả thực tế (Actual Result) với Kết quả mong đợi (Expected Result), ghi nhận lỗi (Defect Logging).
7. **Test Completion (Kết thúc kiểm thử)**: Thu thập dữ liệu kết thúc bài test, nghiệm thu môi trường, tổng kết bài học kinh nghiệm (Lessons Learned) và lưu trữ tài liệu testware.

### 8. Tâm lý học trong kiểm thử & Đạo đức nghề nghiệp (Psychology & Code of Ethics)
- **Tư duy độc lập (Independent Mindset)**: Người kiểm thử cần có tư duy phản biện, chú ý đến chi tiết, tò mò chuyên môn và sự nghi ngờ lành mạnh đối với các giả định.
- **Giao tiếp tích cực (Constructive Communication)**: Báo cáo lỗi phải mang tính xây dựng, trung thực, tập trung vào sản phẩm (không công kích cá nhân tác giả lập trình).
- **Code of Ethics (Quy chuẩn đạo đức)**: Tuân thủ lợi ích công cộng, khách hàng, nhà tuyển dụng, duy trì sự độc lập chuyên nghiệp và phát triển sự nghiệp liên tục.
`,
    keyConcepts: [
      { term: "Test Basis", desc: "Tất cả tài liệu làm căn cứ để thiết kế và phân tích test case (Tài liệu yêu cầu SRS, tài liệu thiết kế kiến trúc, Use Case, User Stories)." },
      { term: "Test Work Products", desc: "Các sản phẩm đầu ra của quy trình kiểm thử (Test Plan, Test Strategy, Test Case, Test Charter, Defect Report, Test Summary Report)." },
      { term: "Traceability (Độ truy xuất nguồn gốc)", desc: "Khả năng liên kết giữa Yêu cầu (Requirements) $\\leftrightarrow$ Test Cases $\\leftrightarrow$ Defect Reports để đảm bảo phủ đủ yêu cầu." },
      { term: "Operational Risk", desc: "Rủi ro sản phẩm bị lỗi hoặc hoạt động sai sót khi đưa vào môi trường vận hành thực tế." }
    ],
    tables: [
      {
        title: "Bảng So Sánh Chi Tiết Error, Defect, Failure và Root Cause",
        headers: ["Khái niệm", "Định nghĩa chuẩn ISTQB", "Giai đoạn xuất hiện", "Ví dụ thực tế"],
        rows: [
          ["Error (Mistake)", "Sai sót tư duy của con người khi làm việc", "Tư duy, phân tích yêu cầu", "Developer hiểu sai công thức tính thuế thu nhập"],
          ["Defect (Bug / Fault)", "Khuyết tật nằm trong tài liệu hoặc mã nguồn", "Source code, tài liệu Spec", "Câu lệnh code dùng phép tính nhân thay vì cộng"],
          ["Failure", "Sự cố phần mềm chạy sai hoặc crash khi vận hành", "Môi trường Runtime khi thực thi", "Ứng dụng báo sai số tiền trên màn hình thanh toán"],
          ["Root Cause", "Nguyên nhân sâu xa tạo ra Error", "Quy trình, đào tạo, quản lý", "Developer không được tập huấn về quy định thuế mới"]
        ]
      },
      {
        title: "Bảng So Sánh Chi Tiết Verification và Validation",
        headers: ["Tiêu chí so sánh", "Verification (Xác nhận thiết kế)", "Validation (Xác nhận giá trị)"],
        rows: [
          ["Câu hỏi cốt lõi", "Are we building the product right?", "Are we building the right product?"],
          ["Mục tiêu chính", "Đảm bảo sản phẩm tuân thủ đúng tài liệu spec & thiết kế", "Đảm bảo sản phẩm đáp ứng đúng nhu cầu thực tế của người dùng"],
          ["Đối tượng kiểm tra", "Tài liệu spec, tài liệu kiến trúc, mã nguồn", "Sản phẩm phần mềm thực tế đang hoạt động"],
          ["Kỹ thuật sử dụng", "Chủ yếu là Static Testing (Review, Inspection)", "Chủ yếu là Dynamic Testing (System Test, UAT, Alpha/Beta)"],
          ["Thời điểm thực hiện", "Thực hiện ở các giai đoạn đầu trong SDLC", "Thực hiện ở giai đoạn cuối sau khi đã tích hợp phần mềm"]
        ]
      },
      {
        title: "Bảng So Sánh QA (Quality Assurance) và QC (Quality Control)",
        headers: ["Tiêu chí", "Quality Assurance (QA)", "Quality Control (QC) / Testing"],
        rows: [
          ["Trọng tâm", "Tập trung vào Quy trình (Process-oriented)", "Tập trung vào Sản phẩm (Product-oriented)"],
          ["Mục đích", "Phòng ngừa lỗi phát sinh (Defect Prevention)", "Phát hiện lỗi còn sót (Defect Detection)"],
          ["Phương pháp", "Xây dựng tiêu chuẩn, kiểm tra quy trình, huấn luyện", "Thực thi test case, review tài liệu, báo cáo lỗi"],
          ["Thời điểm", "Thực hiện trong suốt quy trình phát triển", "Thực hiện trên các sản phẩm trung gian & cuối cùng"]
        ]
      }
    ],
    formulas: [
      {
        name: "Nguyên lý Pareto 80/20 trong Phân bổ Lỗi",
        formula: "80\% \\text{ số lỗi (Defects)} \\text{ tập trung ở } 20\% \\text{ số Modules cốt lõi}",
        desc: "Dùng để ưu tiên nguồn lực kiểm thử vào các module có mật độ rủi ro và độ phức tạp cao nhất."
      }
    ]
  },

  {
    id: "ch2",
    code: "SWT2",
    title: "Chapter 2: Testing Throughout the SDLC",
    subtitle: "Kiểm thử trong suốt Vòng đời phát triển phần mềm",
    icon: "fa-project-diagram",
    summary: `
### 1. Vòng đời phát triển phần mềm (SDLC) & Hoạt động kiểm thử
- Bất kỳ mô hình phát triển phần mềm nào (SDLC) cũng phải bao gồm các hoạt động kiểm thử tương ứng.
- **Mô hình Tuyến tính (Sequential Models)**:
  - *Waterfall Model*: Kiểm thử chỉ diễn ra ở giai đoạn cuối sau khi đã hoàn thành code. Rủi ro phát hiện lỗi quá muộn.
  - *V-Model (Mô hình chữ V)*: Ghép cặp từng giai đoạn phát triển với giai đoạn kiểm thử tương ứng. Kiểm thử được kế hoạch hóa ngay từ đầu.
- **Mô hình Lặp & Tăng trưởng (Iterative & Incremental Models)**:
  - *Agile / Scrum / Kanban*: Chia dự án thành các chu kỳ ngắn (Sprints/Iterations). Kiểm thử diễn ra liên tục (Continuous Testing).

### 2. Các mức kiểm thử (Test Levels)
1. **Component Testing (Unit Testing - Kiểm thử đơn vị)**:
   - *Đối tượng*: Kiểm tra các thành phần nhỏ nhất của mã nguồn (Hàm, Lớp, Modules).
   - *Người thực hiện*: Chủ yếu do **Lập trình viên (Developer)** thực hiện.
   - *Test Basis*: Chi tiết thiết kế code, cấu trúc dữ liệu, Data Model.
   - *Công cụ*: Unit test frameworks (JUnit, NUnit, PyTest), Stubs và Drivers.
2. **Integration Testing (Kiểm thử tích hợp)**:
   - *Đối tượng*: Kiểm tra sự tương tác và giao tiếp giữa các thành phần/hệ thống với nhau.
   - *Phân loại*:
     - **Component Integration Testing**: Kiểm tra giao tiếp giữa các modules trong cùng 1 ứng dụng.
     - **System Integration Testing**: Kiểm tra giao tiếp giữa các hệ thống phần mềm độc lập khác nhau (APIs, Microservices, Third-party services).
3. **System Testing (Kiểm thử hệ thống)**:
   - *Đối tượng*: Kiểm tra toàn bộ hệ thống đã được tích hợp hoàn chỉnh.
   - *Trọng tâm*: Đánh giá sự tuân thủ đối với cả Yêu cầu Chức năng (Functional Specs) và Yêu cầu Phi chức năng (Non-functional Specs: Hiệu năng, Bảo mật, Độ tin cậy).
   - *Môi trường*: Môi trường test phải giống với Môi trường sản xuất (Production) nhất có thể.
4. **Acceptance Testing (Kiểm thử chấp nhận)**:
   - *Mục tiêu*: Xác nhận hệ thống sẵn sàng phát hành và mang lại giá trị cho người dùng (Validation).
   - *Các hình thức*:
     - **User Acceptance Testing (UAT)**: Người dùng cuối kiểm tra quy trình nghiệp vụ thực tế.
     - **Operational Acceptance Testing (OAT)**: Kiểm tra khả năng vận hành của Admin (Backup/Restore, Disaster Recovery, Maintenance).
     - **Contractual & Regulatory Acceptance Testing**: Kiểm tra sự tuân thủ hợp đồng pháp lý và quy định nhà nước.
     - **Alpha Testing & Beta Testing**: Alpha test làm tại nơi phát triển (Nội bộ); Beta test do người dùng thực hiện tại môi trường của họ.

### 3. Các loại kiểm thử (Test Types)
- **Functional Testing (Kiểm thử chức năng)**: Đánh giá "Hệ thống làm ĐÚNG cái gì" (Black-box testing).
- **Non-Functional Testing (Kiểm thử phi chức năng)**: Đánh giá "Hệ thống hoạt động TỐT như thế nào" (Hiệu năng, Khả năng tải, Bảo mật, Usability, Reliability).
- **Structural / White-Box Testing (Kiểm thử cấu trúc)**: Đánh giá dựa trên mã nguồn bên trong và luồng điều khiển của ứng dụng.
- **Change-related Testing (Kiểm thử liên quan đến thay đổi)**:
  - **Confirmation Testing (Re-testing)**: Chạy lại bài test case đã fail để xác nhận một lỗi cụ thể đã được sửa thành công.
  - **Regression Testing (Kiểm thử hồi quy)**: Chạy lại bộ test suite tích lũy để đảm bảo việc sửa lỗi hoặc thêm tính năng mới không làm hỏng các tính năng cũ đang chạy ổn định.

### 4. Maintenance Testing (Kiểm thử bảo trì)
- Thực hiện khi có sự thay đổi trên hệ thống đã đi vào vận hành (Production).
- **Các yếu tố kích hoạt (Triggers)**:
  1. *Modifications*: Nâng cấp tính năng, sửa lỗi khẩn cấp (Hotfix).
  2. *Migration*: Chuyển đổi nền tảng (chuyển OS, chuyển Database, chuyển sang Cloud).
  3. *Retirement*: Hết hạn sử dụng phần mềm, chuyển đổi dữ liệu sang hệ thống mới.
- **Impact Analysis (Phân tích tác động)**: Đánh giá vùng hệ thống bị ảnh hưởng bởi thay đổi để quyết định phạm vi Regression Testing.
`,
    keyConcepts: [
      { term: "Stubs and Drivers", desc: "Stubs giả lập các module cấp dưới được gọi; Drivers giả lập module cấp trên gọi tới module đang kiểm thử." },
      { term: "Impact Analysis", desc: "Xác định phần hệ thống bị ảnh hưởng bởi sự thay đổi để tập trung phạm vi kiểm thử hồi quy." },
      { term: "Alpha Testing vs Beta Testing", desc: "Alpha Test do khách hàng thực hiện tại môi trường nhà phát triển. Beta Test do người dùng tự do thực hiện tại môi trường thực tế." }
    ],
    tables: [
      {
        title: "Bảng So Sánh Tổng Quan 4 Mức Kiểm Thử (Test Levels)",
        headers: ["Mức kiểm thử", "Đối tượng chính", "Test Basis (Căn cứ)", "Người thực hiện chính"],
        rows: [
          ["Component (Unit) Testing", "Hàm, Lớp, Module đơn lẻ", "Detailed Design, Code spec", "Developer"],
          ["Integration Testing", "Giao diện & Tương tác giữa các module/hệ thống", "System Architecture, Interface spec", "Tester / Developer"],
          ["System Testing", "Toàn bộ hệ thống tích hợp hoàn chỉnh", "SRS, User Stories, Functional & Non-functional specs", "Independent Test Team"],
          ["Acceptance Testing", "Hệ thống trong bối cảnh nghiệp vụ thực tế", "Business Processes, User Requirements, Risk specs", "Customers, End-users, Admins"]
        ]
      },
      {
        title: "Bảng So Sánh Confirmation Testing (Re-testing) và Regression Testing",
        headers: ["Tiêu chí so sánh", "Confirmation Testing (Re-testing)", "Regression Testing (Hồi quy)"],
        rows: [
          ["Mục đích cốt lõi", "Xác nhận lỗi vừa báo đã được sửa thành công chưa", "Đảm bảo tính năng cũ không bị hỏng do việc sửa lỗi/code mới"],
          ["Phạm vi kiểm thử", "Chỉ chạy lại đúng 1 test case từng bị Fail", "Chạy lại bộ Test Suite tích lũy rộng hơn trên toàn hệ thống"],
          ["Khả năng tự động hóa", "Thường thực hiện thủ công", "Rất thích hợp để triển khai tự động hóa (Automation)"],
          ["Thời điểm thực hiện", "Ngay sau khi Developer thông báo đã sửa lỗi xong", "Thực hiện định kỳ trước mỗi phiên bản phát hành (Release)"]
        ]
      }
    ],
    formulas: []
  },

  {
    id: "ch3",
    code: "SWT3",
    title: "Chapter 3: Static Testing",
    subtitle: "Kiểm thử tĩnh & Quy trình Đánh giá Review",
    icon: "fa-file-alt",
    summary: `
### 1. Tầm quan trọng của Static Testing (Kiểm thử tĩnh)
- Static Testing là việc kiểm tra tài liệu hoặc mã nguồn mà **KHÔNG CẦN CHẠY chương trình**.
- Bao gồm 2 phương pháp chính: **Reviews (Đánh giá thủ công bởi con người)** và **Static Analysis (Phân tích tự động bằng công cụ)**.
- **Đối tượng có thể kiểm thử tĩnh**: Tài liệu yêu cầu (SRS), User Stories, Thiết kế kiến trúc, Mã nguồn (Code), Testware (Test Plan, Test Case), Tài liệu hướng dẫn sử dụng.
- **Lợi ích kinh tế**: Phát hiện lỗi ngay ở giai đoạn đầu giúp giảm chi phí sửa lỗi hàng chục lần so với khi tìm thấy ở Dynamic Testing hoặc Production.

### 2. Quy trình Review chính thức (Formal Review Process - 5 Bước)
1. **Planning (Lập kế hoạch)**: Xác định phạm vi, mục tiêu, ước tính thời gian, phân công vai trò và chọn tiêu chuẩn đánh giá.
2. **Initiate Review (Khởi động review)**: Phân phát tài liệu cho những người tham gia, giải thích mục tiêu và quy tắc.
3. **Individual Review (Chuẩn bị cá nhân)**: Mỗi Reviewer tự đọc và kiểm tra tài liệu độc lập, ghi nhận các lỗi nghi ngờ.
4. **Issue Communication and Analysis (Họp đánh giá & Thảo luận)**: Tổ chức họp (hoặc thảo luận online) để thống nhất danh sách lỗi, đánh giá mức độ nghiêm trọng.
5. **Fixing and Reporting (Sửa lỗi & Báo cáo)**: Tác giả sửa chữa các lỗi tìm thấy. Review Leader kiểm tra lại và đóng đợt review.

### 3. Các vai trò trong quy trình Review chính thức (Formal Review Roles)
- **Author (Tác giả)**: Người tạo ra sản phẩm (code/spec) cần review. Chịu trách nhiệm sửa lỗi.
- **Management (Quản lý)**: Quyết định thực hiện review, phân bổ ngân sách, thời gian và nguồn lực.
- **Facilitator / Moderator (Người điều phối)**: Đảm bảo cuộc họp diễn ra hiệu quả, giữ vai trò trung gian, điều phối thảo luận và theo dõi tiến độ.
- **Review Leader (Trưởng nhóm Review)**: Chịu trách nhiệm tổng thể cho đợt review, phân công nhân sự.
- **Reviewers (Người đánh giá)**: Các chuyên gia kỹ thuật hoặc bên liên quan thực hiện đọc và phát hiện lỗi.
- **Scribe / Recorder (Người ghi chép)**: Ghi chép lại toàn bộ thông tin lỗi và các quyết định trong phiên review.

### 4. 4 Loại Review chính (Review Types)
1. **Informal Review (Review không chính thức)**:
   - Không cần quy trình nghiêm ngặt. Đồng nghiệp xem giúp tài liệu hoặc Pair Programming. Mục đích chính là tìm lỗi nhanh với chi phí thấp nhất.
2. **Walkthrough (Dạo qua)**:
   - Do **Tác giả (Author)** chủ trì trình bày.
   - Mục đích chính: Giải thích tài liệu, đào tạo các thành viên và thu thập nhận xét góp ý.
3. **Technical Review (Review kỹ thuật)**:
   - Do các **Chuyên gia kỹ thuật** thực hiện.
   - Mục đích: Đánh giá sự phù hợp của giải pháp kỹ thuật, tính tuân thủ tiêu chuẩn thiết kế và phát hiện lỗi kỹ thuật.
4. **Inspection (Thanh tra chính thức)**:
   - Loại review **nghiêm ngặt nhất**. Do **Moderator** điều phối.
   - Có quy trình chuẩn, sử dụng danh mục kiểm tra (Checklists), đo lường các chỉ số mật độ lỗi (Metrics) và có phiên họp chuẩn bị cá nhân bắt buộc.

### 5. Công cụ phân tích tĩnh (Static Analysis Tools)
- Công cụ tự động quét mã nguồn để phát hiện lỗi mà không cần thực thi code.
- **Các lỗi thường tìm thấy**:
  - Vi phạm quy chuẩn lập trình (Coding standards).
  - Biến chưa được khởi tạo hoặc biến được khai báo nhưng không dùng.
  - Mã nguồn không bao giờ chạy tới (Unreachable / Dead code).
  - Lỗ hổng bảo mật (Security vulnerabilities).
  - Độ phức tạp mã nguồn quá cao (Cyclomatic Complexity).
`,
    keyConcepts: [
      { term: "Cyclomatic Complexity V(G)", desc: "Đo lường độ phức tạp luồng điều khiển của mã nguồn. Công thức V(G) = E - N + 2P hoặc V(G) = Số câu lệnh điều kiện (Predicates) + 1." },
      { term: "Checklist-based Review", desc: "Sử dụng danh mục các lỗi thường gặp được chuẩn hóa để kiểm tra tài liệu." }
    ],
    tables: [
      {
        title: "Bảng So Sánh Chi Tiết 4 Loại Review Trong Kiểm Thử Tĩnh",
        headers: ["Loại Review", "Chủ trì họp (Chair)", "Quy trình chuẩn", "Mục đích chính", "Mức độ nghiêm ngặt"],
        rows: [
          ["Informal Review", "Bất kỳ ai", "Không có quy trình", "Tìm lỗi nhanh, chi phí cực thấp", "Rất thấp"],
          ["Walkthrough", "Tác giả (Author)", "Tùy chọn", "Giải thích tài liệu, đào tạo team, thu thập ý kiến", "Trung bình"],
          ["Technical Review", "Chuyên gia kỹ thuật", "Có quy trình xác định", "Đánh giá giải pháp kỹ thuật & sự tuân thủ tiêu chuẩn", "Cao"],
          ["Inspection", "Moderator (Điều phối)", "Quy trình rất nghiêm ngặt", "Phát hiện lỗi tối đa, đo lường chỉ số chất lượng", "Rất cao (Nghiêm ngặt nhất)"]
        ]
      }
    ],
    formulas: [
      {
        name: "Công thức Cyclomatic Complexity V(G)",
        formula: "V(G) = E - N + 2P \\quad \\text{hoặc} \\quad V(G) = P_{redicate} + 1",
        desc: "Trong đó E = Số cạnh (Edges), N = Số nút (Nodes), P = Số thành phần liên thông. Dùng để xác định số lượng test case tối thiểu cần có để phủ toàn bộ nhánh quyết định."
      }
    ]
  },

  {
    id: "ch4",
    code: "SWT4",
    title: "Chapter 4: Test Techniques",
    subtitle: "Các kỹ thuật thiết kế bài kiểm thử (Hộp đen, Hộp trắng, Kinh nghiệm)",
    icon: "fa-vials",
    summary: `
### 1. Phân loại kỹ thuật kiểm thử (Test Techniques)
- **Black-Box (Specification-Based)**: Thiết kế test case dựa trên tài liệu yêu cầu, Use Case, User Stories mà KHÔNG quan tâm đến mã nguồn bên trong.
- **White-Box (Structure-Based)**: Thiết kế test case dựa trên cấu trúc mã nguồn bên trong, kiến trúc hệ thống và luồng điều khiển.
- **Experience-Based**: Thiết kế test case dựa trên kinh nghiệm, tri thức hệ thống và sự nhạy bén của người kiểm thử.

### 2. Kỹ thuật Hộp Đen (Black-Box Techniques)
1. **Equivalence Partitioning (EP - Phân vùng tương đương)**:
   - Chia dữ liệu đầu vào thành các nhóm (Partitions) mà hệ thống xử lý giống nhau.
   - Bao gồm **Valid Partitions** (Dữ liệu hợp lệ) và **Invalid Partitions** (Dữ liệu không hợp lệ).
   - Chọn 1 giá trị đại diện từ mỗi vùng để thiết kế test case.
2. **Boundary Value Analysis (BVA - Phân tích giá trị biên)**:
   - Kiểm thử tại các điểm biên của phân vùng tương đương (nơi có mật độ lỗi cao nhất).
   - **Biên 2 giá trị (2-point BVA)**: Chọn điểm nằm ngay trên biên ($Min, Max$) và điểm ngay ngoài biên ($Min-1, Max+1$).
   - **Biên 3 giá trị (3-point BVA)**: Chọn điểm ngay dưới biên, ngay trên biên và ngay trên biên ($Min-1, Min, Min+1$).
3. **Decision Table Testing (Bảng quyết định)**:
   - Phân tích các tổ hợp điều kiện đầu vào (Inputs/Conditions) tạo ra các hành động đầu ra khác nhau (Actions).
   - Số lượng quy tắc tối đa cho $N$ điều kiện nhị phân là $2^N$ rules.
4. **State Transition Testing (Chuyển trạng thái)**:
   - Kiểm thử sự chuyển đổi trạng thái của hệ thống khi nhận các sự kiện đầu vào (Events).
   - Biểu diễn qua Biểu đồ chuyển trạng thái (State Diagram) và Bảng chuyển trạng thái (State Table).
   - Độ phủ gồm: 0-switch coverage (chuyển 1 bước) và 1-switch coverage (chuyển 2 bước liên tiếp).
5. **Use Case Testing**:
   - Thiết kế test case dựa trên kịch bản người dùng (Use Cases). Bao gồm Luồng chính thành công (Main Success Scenario), Luồng rẽ nhánh (Alternative Flows) và Luồng xử lý ngoại lệ (Exception Flows).

### 3. Kỹ thuật Hộp Trắng (White-Box Techniques)
1. **Statement Coverage (Độ phủ câu lệnh)**:
   - Đánh giá tỷ lệ phần trăm các câu lệnh mã nguồn được thực thi bởi bộ test case.
2. **Decision / Branch Coverage (Độ phủ nhánh / quyết định)**:
   - Đánh giá tỷ lệ phần trăm các nhánh quyết định Đúng (True) và Sai (False) của câu lệnh điều kiện được thực thi.
   - **Quy tắc vàng**: 100% Decision Coverage luôn bảo đảm 100% Statement Coverage, nhưng 100% Statement Coverage KHÔNG đảm bảo 100% Decision Coverage!

### 4. Kỹ thuật dựa trên kinh nghiệm (Experience-Based Techniques)
- **Error Guessing (Dự đoán lỗi)**: Liệt kê các lỗi thường gặp dựa trên kinh nghiệm quá khứ của Tester và tri thức về công nghệ.
- **Exploratory Testing (Kiểm thử khám phá)**: Tester thực hiện đồng thời các hoạt động: Học hỏi hệ thống, Thiết kế test case và Thực thi test case cùng một lúc trong khoảng thời gian cố định (Time-box) dựa trên mục tiêu (Test Charter).
- **Checklist-Based Testing**: Kiểm thử dựa trên danh mục các tiêu chí đã được chuẩn hóa sẵn.
`,
    keyConcepts: [
      { term: "Test Charter", desc: "Tài liệu hướng dẫn phạm vi và mục tiêu cho một phiên kiểm thử khám phá (Exploratory Testing Session)." },
      { term: "Time-boxing", desc: "Giới hạn thời lượng cho một phiên kiểm thử khám phá (thường từ 60 đến 120 phút)." },
      { term: "0-Switch Coverage", desc: "Độ phủ các bước chuyển trạng thái đơn lẻ từ trạng thái A sang B." }
    ],
    tables: [
      {
        title: "Bảng So Sánh Chi Tiết 3 Nhóm Kỹ Thuật Thiết Kế Bài Kiểm Thử",
        headers: ["Tiêu chí", "Black-Box (Hộp đen)", "White-Box (Hộp trắng)", "Experience-Based"],
        rows: [
          ["Tài liệu căn cứ", "SRS, Requirements, Use Cases, User Stories", "Mã nguồn, Kiến trúc code, Control Flow Graph", "Kinh nghiệm, tri thức và sự nhạy bén của Tester"],
          ["Trọng tâm kiểm tra", "Hành vi đầu ra so với yêu cầu đầu vào", "Cấu trúc nhánh, dòng lệnh bên trong mã nguồn", "Các kịch bản lỗi vô lý, trường hợp rủi ro cao"],
          ["Kỹ thuật tiêu biểu", "EP, BVA, Decision Table, State Transition, Use Case", "Statement Coverage, Decision Coverage", "Error Guessing, Exploratory Testing, Checklist-based"],
          ["Đối tượng thực hiện", "Tester, BA, User", "Developer, Automation Tester", "Senior Tester giàu kinh nghiệm"]
        ]
      }
    ],
    formulas: [
      {
        name: "Công thức tính Statement Coverage (%)",
        formula: "\\text{Statement Coverage} = \\frac{\\text{Số câu lệnh được thực thi}}{\\text{Tổng số câu lệnh khả thi trong mã nguồn}} \\times 100\\%",
        desc: "Đo lường tỷ lệ phần trăm dòng lệnh đã được thực thi ít nhất một lần."
      },
      {
        name: "Công thức tính Decision Coverage (%)",
        formula: "\\text{Decision Coverage} = \\frac{\\text{Số kết quả nhánh quyết định (True/False) được thực thi}}{\\text{Tổng số kết quả nhánh quyết định trong mã nguồn}} \\times 100\\%",
        desc: "Đo lường tỷ lệ phần trăm các nhánh điều kiện Đúng/Sai đã được thử nghiệm."
      }
    ]
  },

  {
    id: "ch5",
    code: "SWT5",
    title: "Chapter 5: Test Management",
    subtitle: "Quản lý kiểm thử, Độc lập kiểm thử & Báo cáo lỗi",
    icon: "fa-tasks",
    summary: `
### 1. Tổ chức kiểm thử & Mức độ độc lập (Test Independence)
Các cấp độ độc lập của kiểm thử được xếp từ thấp đến cao:
1. *Cấp 0 (Không độc lập)*: Lập trình viên tự kiểm thử mã nguồn do chính mình viết.
2. *Cấp 1*: Lập trình viên khác trong cùng đội ngũ phát triển kiểm thử hộ.
3. *Cấp 2*: Đội ngũ kiểm thử độc lập nằm trong cùng một công ty/tổ chức.
4. *Cấp 3*: Đội ngũ kiểm thử chuyên biệt dành riêng cho từng loại rủi ro (Bảo mật, Hiệu năng).
5. *Cấp 4 (Độc lập cao nhất)*: Đội ngũ kiểm thử độc lập từ tổ chức hoặc công ty bên ngoài (Outsourced / External 3rd party testers).

### 2. Trách nhiệm của Test Manager vs Tester
- **Test Manager (Người quản lý kiểm thử)**:
  - Lập Kế hoạch kiểm thử (Test Plan), viết Chiến lược kiểm thử (Test Strategy).
  - Ước tính nguồn lực, ngân sách và thời gian kiểm thử.
  - Khởi động, theo dõi và điều khiển các hoạt động kiểm thử.
  - Viết Báo cáo tổng kết kiểm thử (Test Summary Report) gửi khách hàng.
- **Tester (Người thực thi kiểm thử)**:
  - Phân tích tài liệu yêu cầu, xác định điều kiện test.
  - Thiết kế Test Case, chuẩn bị Test Data và môi trường.
  - Thực thi test case, ghi nhận lỗi (Defect Logging) và xác nhận sửa lỗi (Re-testing).

### 3. Kế hoạch kiểm thử & Điều kiện bắt đầu/kết thúc (Test Planning & Criteria)
- **Test Plan**: Tài liệu sống mô tả phạm vi, phương pháp, nguồn lực và lịch trình kiểm thử.
- **Entry Criteria (Tiêu chí bắt đầu)**: Điều kiện phải đạt được để bắt đầu một giai đoạn kiểm thử (ví dụ: Môi trường test đã sẵn sàng, Code đã build thành công mà không có lỗi biên dịch).
- **Exit Criteria (Tiêu chí kết thúc)**: Điều kiện phải đạt được để tuyên bố hoàn thành kiểm thử (ví dụ: 100% test case đã chạy, 95% pass, 0 lỗi mức Critical/Blocker).

### 4. Quản lý Rủi ro (Risk Management)
- **Product Risk (Rủi ro sản phẩm)**: Khả năng phần mềm hoạt động sai hoặc không đáp ứng yêu cầu (ví dụ: tính toán sai tiền, mất dữ liệu, xử lý chậm).
- **Project Risk (Rủi ro dự án)**: Khả năng các yếu tố dự án gặp sự cố (ví dụ: thiếu nhân sự, trễ tiến độ, cắt giảm ngân sách).
- **Risk-based Testing (Kiểm thử dựa trên rủi ro)**: Sử dụng mức độ rủi ro ($\\text{Xác suất} \\times \\text{Tác động}$) để ưu tiên thiết kế và thứ tự thực thi test case.

### 5. Quản lý Lỗi & Báo cáo Lỗi (Defect Management)
- **Quy trình vòng đời lỗi (Defect Lifecycle)**: New $\\rightarrow$ Assigned $\\rightarrow$ Open $\\rightarrow$ Fixed $\\rightarrow$ Retested $\\rightarrow$ Closed (hoặc Reopened nếu lỗi chưa sửa triệt để).
- **Báo cáo lỗi (Defect Report)** cần chứa: Mã lỗi ID, Tiêu đề tóm tắt, Các bước tái hiện (Steps to Reproduce), Kết quả thực tế (Actual Result), Kết quả mong đợi (Expected Result), Mức độ nghiêm trọng (Severity), Độ ưu tiên (Priority), Môi trường test, Ảnh chụp/File Log.
`,
    keyConcepts: [
      { term: "Severity vs Priority", desc: "Severity đo lường mức độ thiệt hại kỹ thuật của lỗi tới hệ thống. Priority đo lường độ khẩn cấp cần sửa lỗi theo góc độ kinh doanh." },
      { term: "Entry Criteria", desc: "Các tiêu chí bắt buộc phải đạt được trước khi bắt đầu hoạt động kiểm thử." },
      { term: "Exit Criteria", desc: "Các tiêu chí bắt buộc phải đạt được trước khi tuyên bố kết thúc hoạt động kiểm thử." }
    ],
    tables: [
      {
        title: "Bảng So Sánh Chi Tiết Severity (Mức độ nghiêm trọng) và Priority (Độ ưu tiên)",
        headers: ["Tiêu chí so sánh", "Severity (Mức độ nghiêm trọng)", "Priority (Độ ưu tiên)"],
        rows: [
          ["Bản chất", "Mức độ ảnh hưởng kỹ thuật/hệ thống do lỗi gây ra", "Độ khẩn cấp cần sửa lỗi theo góc độ kinh doanh"],
          ["Người quyết định", "Tester xác định dựa trên tác động lên phần mềm", "Product Owner / PM / Khách hàng quyết định"],
          ["Căn cứ xác định", "Khả năng gây crash, mất dữ liệu, hỏng chức năng", "Tiến độ phát hành, hình ảnh công ty, giá trị kinh doanh"],
          ["Ví dụ High - Low", "Website bị crash khi bấm 1 nút ẩn ít dùng (High Severity - Low Priority)", "Logo công ty bị sai chính tả trên trang chủ (Low Severity - High Priority)"]
        ]
      }
    ],
    formulas: []
  },

  {
    id: "ch6",
    code: "SWT6",
    title: "Chapter 6: Tool Support for Testing",
    subtitle: "Công cụ hỗ trợ kiểm thử, Phân loại & Chiến lược triển khai",
    icon: "fa-tools",
    summary: `
### 1. Phân loại công cụ kiểm thử (Test Tool Classification)
- **Tools supporting Management**: Management tools (Jira, TestRail, ALM), Defect management tools, Requirement management tools.
- **Tools supporting Static Testing**: Static analysis tools (SonarQube), Review support tools.
- **Tools supporting Test Design**: Test data generators, Model-based testing tools.
- **Tools supporting Execution & Logging**: Test execution tools (Selenium, Appium), Test Harness / Unit test frameworks (JUnit).
- **Tools supporting Performance & Dynamic Analysis**: Load testing tools (JMeter, LoadRunner), Dynamic analysis tools.

### 2. Lợi ích & Rủi ro khi tự động hóa bằng công cụ
- **Lợi ích**:
  - Giảm bớt các công việc lặp đi lặp lại nhàm chán (Repetitive work).
  - Đảm bảo tính nhất quán và độ chính xác cao.
  - Thu thập chỉ số đo lường tự động và nhanh chóng.
- **Rủi ro**:
  - Kỳ vọng không thực tế về khả năng của công cụ (Tool is not magic).
  - Tốn nhiều công sức và chi phí bảo trì script khi ứng dụng thay đổi giao diện.
  - Phụ thuộc quá nhiều vào nhà cung cấp công cụ.

### 3. Dự án thử nghiệm (Pilot Project)
Trước khi triển khai công cụ mới cho toàn bộ doanh nghiệp, cần chạy dự án thử nghiệm (Pilot Project) để:
- Tìm hiểu chi tiết về công cụ.
- Đánh giá sự phù hợp của công cụ với quy trình hiện tại.
- Xác định tiêu chuẩn đặt tên và chuẩn mực viết script tự động.
- Ước tính chi phí và lợi ích đầu tư thực tế (ROI).
`,
    keyConcepts: [
      { term: "Test Automation Pyramid", desc: "Mô hình kim tự tháp tự động hóa: Unit test ở đáy (nhiều nhất), API test ở giữa, UI test ở đỉnh (ít nhất)." },
      { term: "Data-Driven Testing", desc: "Tách dữ liệu test ra khỏi kịch bản kiểm thử vào file Excel/CSV để chạy lại 1 script cho nhiều dữ liệu." },
      { term: "Keyword-Driven Testing", desc: "Tách các hành động (Click, Input) thành từ khóa để người không biết code cũng tạo được test tự động." }
    ],
    tables: [
      {
        title: "Bảng So Sánh Data-Driven Testing và Keyword-Driven Testing",
        headers: ["Tiêu chí", "Data-Driven Testing", "Keyword-Driven Testing"],
        rows: [
          ["Tập trung vào", "Tách dữ liệu đầu vào & kết quả ra khỏi script", "Tách hành động (Action Words) ra khỏi script"],
          ["Cấu trúc lưu trữ", "Bảng dữ liệu Excel, CSV, Database", "Bảng từ khóa hành động (Keywords + Action Parameters)"],
          ["Lợi ích chính", "Chạy lại 1 script cho hàng ngàn bộ dữ liệu khác nhau", "Tester không cần biết lập trình vẫn tạo được test case tự động"]
        ]
      }
    ],
    formulas: []
  },

  {
    id: "ch7",
    code: "Agile",
    title: "Bonus Chapter: Agile Testing",
    subtitle: "Kiểm thử trong môi trường Agile, Scrum & TDD/BDD",
    icon: "fa-sync-alt",
    summary: `
### 1. Nguyên tắc Kiểm thử Agile (Agile Testing Principles)
- **Whole-team approach**: Toàn bộ đội ngũ (Dev, Tester, BA, PO) cùng chịu trách nhiệm về chất lượng sản phẩm.
- **Continuous Testing**: Kiểm thử là một hoạt động diễn ra liên tục song song với dev, không phải là một giai đoạn cố định ở cuối.
- **Short Feedback Loops**: Vòng phản hồi ngắn giúp phát hiện và sửa lỗi ngay trong Sprint.

### 2. Các phương pháp phát triển hướng kiểm thử
- **TDD (Test-Driven Development)**: Viết Unit Test trước $\\rightarrow$ Chạy Test Fail (Red) $\\rightarrow$ Viết code tối thiểu để Pass (Green) $\\rightarrow$ Tối ưu mã nguồn (Refactor).
- **BDD (Behavior-Driven Development)**: Viết kịch bản kiểm thử bằng ngôn ngữ tự nhiên dạng `Given - When - Then` để mọi thành viên cùng hiểu.
- **ATDD (Acceptance Test-Driven Development)**: Thảo luận và định nghĩa các tiêu chí chấp nhận với khách hàng trước khi lập trình.
`,
    keyConcepts: [
      { term: "Given - When - Then", desc: "Given (Bối cảnh ban đầu) - When (Hành động người dùng) - Then (Kết quả kỳ vọng)." },
      { term: "Definition of Done (DoD)", desc: "Tập hợp các tiêu chuẩn chất lượng bắt buộc phải đạt được trước khi một User Story được coi là hoàn thành." }
    ],
    tables: [],
    formulas: []
  }
];
