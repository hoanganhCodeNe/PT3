// ISTQB CTFL Question Bank extracted from SWT1 to SWT6 slides
export const questionsData = [
  // CHAPTER 1 QUESTIONS
  {
    id: "q_ch1_1",
    chapterId: "ch1",
    chapterName: "Chapter 1: Fundamentals of Testing",
    kLevel: "K1",
    question: "Which of the following is a main goal of software testing?",
    options: [
      "Assess the quality of the software and reduce operational risk",
      "Prove that the software is 100% free of bugs and defects",
      "Ensure that no more requirements changes will be made",
      "Assign blame to developers for introducing defects"
    ],
    answer: 0,
    explanation: "Theo slide bài học Ch1: Kiểm thử giúp đánh giá chất lượng sản phẩm (Assess quality) và giảm thiểu rủi ro khi phần mềm đi vào vận hành (Reduce operational risk). Kiểm thử KHÔNG THỂ chứng minh phần mềm 100% không có lỗi (Nguyên tắc 1)."
  },
  {
    id: "q_ch1_2",
    chapterId: "ch1",
    chapterName: "Chapter 1: Fundamentals of Testing",
    kLevel: "K2",
    question: "If you find a defect while testing early in the lifecycle, what will be impacted by this action?",
    options: [
      "The cost and effort required to fix the defect will be significantly lower",
      "Risk of finding this defect in operation will increase",
      "Development speed will decrease permanently",
      "The defect will turn into an error during execution"
    ],
    answer: 0,
    explanation: "Theo nguyên tắc 'Early Testing' (Kiểm thử sớm), phát hiện lỗi càng sớm trong SDLC sẽ giúp chi phí và công sức sửa lỗi rẻ hơn rất nhiều so với khi phát hiện ở giai đoạn muộn."
  },
  {
    id: "q_ch1_3",
    chapterId: "ch1",
    chapterName: "Chapter 1: Fundamentals of Testing",
    kLevel: "K1",
    question: "What is the distinction between an Error, a Defect, and a Failure?",
    options: [
      "An Error is a human mistake, a Defect is a flaw in code/document, and a Failure is an event where software strays from expected behavior at runtime",
      "An Error happens at runtime, a Defect is made by a human, and a Failure is a document error",
      "A Failure causes an Error, which results in a Defect",
      "They are all completely identical terms in ISTQB terminology"
    ],
    answer: 0,
    explanation: "Định nghĩa chuẩn ISTQB: Error = Con người mắc sai sót; Defect (Bug) = Lỗi nằm trong tài liệu/mã nguồn do Error tạo ra; Failure = Sự cố xảy ra khi ứng dụng chạy thực tế."
  },
  {
    id: "q_ch1_4",
    chapterId: "ch1",
    chapterName: "Chapter 1: Fundamentals of Testing",
    kLevel: "K2",
    question: "A developer modified code to fix a bug. The tester runs the exact same automated test suite that has been executed 50 times before without changes. Which testing principle applies if no new defects are found?",
    options: [
      "Pesticide Paradox (Nghịch lý thuốc trừ sâu)",
      "Defect Clustering (Sự tích tụ của lỗi)",
      "Absence-of-errors fallacy (Sự ngụy biện về việc không có lỗi)",
      "Testing is context dependent"
    ],
    answer: 0,
    explanation: "Nghịch lý thuốc trừ sâu (Pesticide Paradox): Nếu lặp đi lặp lại cùng một bộ test script mà không cập nhật, nó sẽ không còn khả năng phát hiện lỗi mới."
  },
  {
    id: "q_ch1_5",
    chapterId: "ch1",
    chapterName: "Chapter 1: Fundamentals of Testing",
    kLevel: "K2",
    question: "Building the right product and building the product right correspond to which pair of concepts?",
    options: [
      "Validation (right product) and Verification (product right)",
      "Verification (right product) and Validation (product right)",
      "Static testing (right product) and Regression testing (product right)",
      "System testing (right product) and Unit testing (product right)"
    ],
    answer: 0,
    explanation: "Validation = 'Are we building the right product?' (Xác nhận sản phẩm đáp ứng nhu cầu thực tế). Verification = 'Are we building the product right?' (Xác nhận sản phẩm làm đúng theo tài liệu thiết kế)."
  },

  // CHAPTER 2 QUESTIONS
  {
    id: "q_ch2_1",
    chapterId: "ch2",
    chapterName: "Chapter 2: Testing Throughout the SDLC",
    kLevel: "K2",
    question: "In a V-Model SDLC, which test level is typically mapped directly to the User Requirement Specification?",
    options: [
      "Acceptance Testing",
      "System Testing",
      "Integration Testing",
      "Component / Unit Testing"
    ],
    answer: 0,
    explanation: "Trong mô hình V-Model: User Requirements ghép cặp với Acceptance Testing; System Requirements ghép với System Testing; Detailed Design ghép với Unit Testing."
  },
  {
    id: "q_ch2_2",
    chapterId: "ch2",
    chapterName: "Chapter 2: Testing Throughout the SDLC",
    kLevel: "K1",
    question: "What is the main difference between Confirmation Testing (Re-testing) and Regression Testing?",
    options: [
      "Confirmation Testing checks if a defect was fixed, while Regression Testing checks if fix caused unintended side-effects in existing code",
      "Regression Testing is done by developers, while Confirmation Testing is done by users",
      "Confirmation Testing is non-functional, while Regression Testing is structural",
      "They are identical concepts"
    ],
    answer: 0,
    explanation: "Confirmation Testing (Re-testing): Chạy lại test case vừa hỏng để kiểm tra xem bug đã được sửa chưa. Regression Testing (Hồi quy): Kiểm tra toàn bộ hệ thống để đảm bảo việc sửa bug không làm hỏng các tính năng cũ đang chạy tốt."
  },
  {
    id: "q_ch2_3",
    chapterId: "ch2",
    chapterName: "Chapter 2: Testing Throughout the SDLC",
    kLevel: "K2",
    question: "Which of the following is considered a Non-Functional Test Type?",
    options: [
      "Performance and Usability Testing",
      "Statement and Decision Coverage Testing",
      "User Acceptance Business Scenario Testing",
      "Equivalence Partitioning Testing"
    ],
    answer: 0,
    explanation: "Non-functional testing kiểm tra đặc tính chất lượng của hệ thống như Hiệu năng (Performance), Khả năng sử dụng (Usability), Bảo mật (Security), Khả năng tải (Load)."
  },

  // CHAPTER 3 QUESTIONS
  {
    id: "q_ch3_1",
    chapterId: "ch3",
    chapterName: "Chapter 3: Static Testing",
    kLevel: "K2",
    question: "Which of the following statements about static testing is MOST accurate?",
    options: [
      "It is a cheap way to detect and remove defects early without code execution",
      "It can only be used on executable source code",
      "It requires a fully configured test environment",
      "It is less valuable than dynamic testing in safety-critical systems"
    ],
    answer: 0,
    explanation: "Theo slide Ch3: Static Testing (Review & Static Analysis) cho phép phát hiện lỗi ngay từ trên tài liệu/code mà không cần chạy chương trình, giúp giảm chi phí sửa lỗi rấy lớn."
  },
  {
    id: "q_ch3_2",
    chapterId: "ch3",
    chapterName: "Chapter 3: Static Testing",
    kLevel: "K1",
    question: "Which type of formal review is led by the Author of the work product, with a primary goal of educating the team and gathering feedback?",
    options: [
      "Walkthrough",
      "Inspection",
      "Technical Review",
      "Informal Review"
    ],
    answer: 0,
    explanation: "Walkthrough được chủ trì bởi Tác giả (Author). Mục đích chính là giải thích, đào tạo người tham gia và thu thập nhận xét."
  },
  {
    id: "q_ch3_3",
    chapterId: "ch3",
    chapterName: "Chapter 3: Static Testing",
    kLevel: "K1",
    question: "What is the main role of the Moderator (Facilitator) in an Inspection review?",
    options: [
      "Leads the review meeting, mediates between roles, and ensures the review process is followed",
      "Writes the code or requirements document being inspected",
      "Records all defects in the defect log",
      "Decides the budget for the software project"
    ],
    answer: 0,
    explanation: "Moderator (Facilitator) trong cuộc họp Inspection có nhiệm vụ điều phối cuộc họp, giữ vai trò trung gian và đảm bảo quy trình review được thực hiện nghiêm ngặt."
  },
  {
    id: "q_ch3_4",
    chapterId: "ch3",
    chapterName: "Chapter 3: Static Testing",
    kLevel: "K2",
    question: "What type of defects are MOST efficiently discovered by Static Analysis tools?",
    options: [
      "Uninitialized variables, syntax violations, and unreachable code",
      "User interface color mismatch",
      "High server load under 1000 concurrent users",
      "Business domain logic misunderstanding by end users"
    ],
    answer: 0,
    explanation: "Static Analysis Tool (Công cụ phân tích tĩnh) quét mã nguồn để phát hiện các lỗi cấu trúc như: biến chưa khởi tạo, vi phạm chuẩn code, code không bao giờ chạy tới (unreachable code), độ phức tạp quá cao."
  },

  // CHAPTER 4 QUESTIONS
  {
    id: "q_ch4_1",
    chapterId: "ch4",
    chapterName: "Chapter 4: Test Techniques",
    kLevel: "K2",
    question: "Which option is categorized as a Black-box test technique?",
    options: [
      "Equivalence Partitioning and Boundary Value Analysis",
      "Statement Coverage and Branch Coverage",
      "Cyclomatic Complexity Analysis",
      "Error Guessing based on personal intuition"
    ],
    answer: 0,
    explanation: "Phân vùng tương đương (EP) và Phân tích giá trị biên (BVA) là các kỹ thuật Hộp đen (Black-box / Specification-based)."
  },
  {
    id: "q_ch4_2",
    chapterId: "ch4",
    chapterName: "Chapter 4: Test Techniques",
    kLevel: "K3",
    question: "An input field accepts an integer age value from 18 to 65 inclusive. Using 2-value Boundary Value Analysis (BVA), which test set should be chosen?",
    options: [
      "17, 18, 65, 66",
      "18, 19, 64, 65",
      "0, 18, 65, 100",
      "17, 18, 19, 64, 65, 66"
    ],
    answer: 0,
    explanation: "Với khoảng hợp lệ từ 18 đến 65 (inclusive): Giá trị biên 2-point BVA gồm các điểm nằm ngay trên biên và ngay ngoài biên: {17, 18} cho biên dưới và {65, 66} cho biên trên."
  },
  {
    id: "q_ch4_3",
    chapterId: "ch4",
    chapterName: "Chapter 4: Test Techniques",
    kLevel: "K2",
    question: "Which statement correctly describes the relationship between Statement Coverage and Decision Coverage?",
    options: [
      "100% Decision Coverage guarantees 100% Statement Coverage, but 100% Statement Coverage does NOT guarantee 100% Decision Coverage",
      "100% Statement Coverage guarantees 100% Decision Coverage",
      "They are two completely independent metrics with no coverage overlap",
      "Statement coverage is always harder to achieve than Decision coverage"
    ],
    answer: 0,
    explanation: "Quy tắc vàng trong White-box testing: 100% Decision Coverage luôn bao phủ 100% Statement Coverage, nhưng chiều ngược lại không đúng (vì 100% statement coverage có thể chưa thử qua nhánh False của lệnh IF không có ELSE)."
  },
  {
    id: "q_ch4_4",
    chapterId: "ch4",
    chapterName: "Chapter 4: Test Techniques",
    kLevel: "K2",
    question: "Exploratory testing is BEST described as:",
    options: [
      "An experience-based technique where test design, execution, and learning take place concurrently",
      "Testing without any objective or domain knowledge",
      "Running automated test scripts overnight without supervision",
      "Reviewing requirements specifications with business analysts"
    ],
    answer: 0,
    explanation: "Kiểm thử khám phá (Exploratory Testing) là kỹ thuật dựa trên kinh nghiệm, trong đó tester thực hiện việc học hỏi hệ thống, thiết kế test case và chạy test case đồng thời cùng một lúc."
  },

  // CHAPTER 5 QUESTIONS
  {
    id: "q_ch5_1",
    chapterId: "ch5",
    chapterName: "Chapter 5: Test Management",
    kLevel: "K2",
    question: "Which of the following BEST describes how tasks are divided between the Test Manager and the Tester?",
    options: [
      "The Test Manager plans, monitors, and controls testing activities; the Tester analyzes requirements, designs and executes test cases",
      "The Test Manager writes code; the Tester executes test scripts",
      "The Test Manager tests component level; the Tester tests system level",
      "The Test Manager fixes bugs; the Tester logs defects"
    ],
    answer: 0,
    explanation: "Theo slide Ch5: Test Manager chịu trách nhiệm lập kế hoạch, điều phối, theo dõi và báo cáo; Tester chịu trách nhiệm phân tích yêu cầu, thiết kế test case, chuẩn bị dữ liệu và thực thi test."
  },
  {
    id: "q_ch5_2",
    chapterId: "ch5",
    chapterName: "Chapter 5: Test Management",
    kLevel: "K1",
    question: "What is the highest level of Test Independence?",
    options: [
      "Testing performed by an independent testing organization or external third-party testers",
      "Testing performed by a tester from a different internal development team",
      "Testing performed by the author of the code",
      "Testing performed by the project manager"
    ],
    answer: 0,
    explanation: "Mức độ độc lập cao nhất là khi kiểm thử được thực hiện bởi tổ chức/công ty kiểm thử bên ngoài độc lập (Outsourced / External 3rd party testers)."
  },
  {
    id: "q_ch5_3",
    chapterId: "ch5",
    chapterName: "Chapter 5: Test Management",
    kLevel: "K2",
    question: "What is the main distinction between Severity and Priority in defect management?",
    options: [
      "Severity reflects the technical impact of a defect on the system; Priority reflects business urgency for fixing it",
      "Severity is set by the customer; Priority is set by the tester",
      "Severity changes daily; Priority remains constant",
      "They are identical terms"
    ],
    answer: 0,
    explanation: "Severity = Mức độ thiệt hại kỹ thuật đối với hệ thống do Tester đánh giá; Priority = Độ khẩn cấp cần sửa theo góc độ kinh doanh do PM/PO quyết định."
  },

  // CHAPTER 6 QUESTIONS
  {
    id: "q_ch6_1",
    chapterId: "ch6",
    chapterName: "Chapter 6: Tool Support for Testing",
    kLevel: "K1",
    question: "What is a primary purpose of running a Pilot Project before deploying a new testing tool organization-wide?",
    options: [
      "To assess tool fit with existing processes, learn tool details, and establish standard usage guidelines",
      "To replace all human testers with automated scripts immediately",
      "To test whether the tool vendor will offer a discount",
      "To skip test planning and documentation"
    ],
    answer: 0,
    explanation: "Dự án thử nghiệm (Pilot Project) giúp đánh giá sự phù hợp của tool với quy trình hiện tại, xác định chuẩn mực triển khai và ước tính chi phí/lợi ích thực tế trước khi áp dụng đại trà."
  },
  {
    id: "q_ch6_2",
    chapterId: "ch6",
    chapterName: "Chapter 6: Tool Support for Testing",
    kLevel: "K2",
    question: "Which testing tool approach separates test data from the test execution scripts, allowing one script to run with multiple data sets?",
    options: [
      "Data-driven Testing",
      "Keyword-driven Testing",
      "Capture/Replay Testing",
      "Model-based Testing"
    ],
    answer: 0,
    explanation: "Data-driven Testing tách biệt dữ liệu kiểm thử (file Excel/CSV) ra khỏi kịch bản script, giúp 1 script có thể thực thi lặp lại với hàng ngàn bộ dữ liệu khác nhau."
  }
];
