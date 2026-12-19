const defaultEn = [
  {
    question: 'What is a folder used for?',
    options: ['Organizing files', 'Typing letters', 'Showing pictures'],
    answer: 0,
  },
  {
    question: 'Which device do you use to type text?',
    options: ['Monitor', 'Keyboard', 'Printer'],
    answer: 1,
  },
  {
    question: 'What is Scratch?',
    options: ['A visual coding tool', 'A type of folder', 'A computer screen'],
    answer: 0,
  },
  {
    question: 'What is a good name for a saved file?',
    options: ['A name that describes your work', 'New file 1 for every file', 'No name'],
    answer: 0,
  },
  {
    question: 'What does a computer monitor do?',
    options: ['Displays text and pictures', 'Stores files in folders', 'Types words'],
    answer: 0,
  },
];

const defaultVi = [
  {
    question: 'Thư mục dùng để làm gì?',
    options: ['Sắp xếp tệp', 'Gõ chữ', 'Hiển thị hình ảnh'],
    answer: 0,
  },
  {
    question: 'Thiết bị nào dùng để gõ chữ?',
    options: ['Màn hình', 'Bàn phím', 'Máy in'],
    answer: 1,
  },
  {
    question: 'Scratch là gì?',
    options: ['Công cụ lập trình trực quan', 'Một loại thư mục', 'Màn hình máy tính'],
    answer: 0,
  },
  {
    question: 'Tên tệp đã lưu như thế nào là tốt?',
    options: ['Tên mô tả đúng bài của bạn', 'Luôn đặt là “Tệp mới 1”', 'Không đặt tên'],
    answer: 0,
  },
  {
    question: 'Màn hình máy tính có tác dụng gì?',
    options: ['Hiển thị chữ và hình ảnh', 'Lưu tệp vào thư mục', 'Gõ chữ'],
    answer: 0,
  },
];

export const INFORMATICS_QUESTIONS = { vi: defaultVi, en: defaultEn };

export const INFORMATICS_QUESTIONS_BY_CLASS = {
  1: {
    en: [
      {
        question: 'Which part shows pictures and words on the screen?',
        options: ['Monitor', 'Mouse', 'Keyboard'],
        answer: 0,
      },
      {
        question: 'Which part do you use to type letters?',
        options: ['Printer', 'Keyboard', 'Speaker'],
        answer: 1,
      },
      {
        question: 'Which device moves the pointer on the screen?',
        options: ['Mouse', 'Monitor', 'Printer'],
        answer: 0,
      },
      {
        question: 'What do you press to turn on the computer?',
        options: ['The mouse cable', 'The power button', 'The keyboard'],
        answer: 1,
      },
      {
        question: 'Where should your eyes look when using a computer?',
        options: ['At the floor', 'At the ceiling', 'At the screen from a comfortable distance'],
        answer: 2,
      },
      {
        question: 'Which type of computer is usually placed fixed on a desk?',
        options: ['PC (desktop: screen, case, keyboard)', 'Laptop', 'Tablet'],
        answer: 0,
      },
    ],
    vi: [
      {
        question: 'Bộ phận nào hiển thị hình ảnh và chữ trên màn hình?',
        options: ['A. Màn hình', 'B. Con chuột', 'C. Bàn phím'],
        answer: 0,
      },
      {
        question: 'Bạn dùng bộ phận nào để gõ chữ?',
        options: ['A. Máy in', 'B. Bàn phím', 'C. Loa'],
        answer: 1,
      },
      {
        question: 'Thiết bị nào di chuyển con trỏ trên màn hình?',
        options: ['A. Con chuột', 'B. Màn hình', 'C. Máy in'],
        answer: 0,
      },
      {
        question: 'Bạn bấm vào đâu để khởi động máy tính?',
        options: ['A. Dây chuột', 'B. Nút nguồn', 'C. Bàn phím'],
        answer: 1,
      },
      {
        question: 'Khi dùng máy tính, mắt bạn nên nhìn ở đâu?',
        options: ['A. Xuống sàn', 'B. Lên trần nhà', 'C. Vào màn hình ở khoảng cách thoải mái'],
        answer: 2,
      },
      {
        question: 'Với sự trợ giúp của máy tính, em có thể làm gì?',
        options: ['A. Học vẽ', 'B. Liên lạc với bạn bè', 'C. Cả A và B đều đúng'],
        answer: 2,
      },
      {
        question: 'Bàn phím dùng để làm gì?',
        options: ['A. Vẽ chữ', 'B. Gõ chữ', 'C. Tô chữ'],
        answer: 1,
      },
      {
        question: 'Thao tác nhấn và giữ chuột, di chuyển chuột đến vị trí cần thiết thì thả ra là thao tác?',
        options: ['A. Di chuyển chuột', 'B. Nháy chuột', 'C. Kéo thả chuột'],
        answer: 2,
      },
      {
        question: 'Thao tác nhấn nhanh hai lần liên tiếp vào nút trái chuột rồi thả ra là thao tác?',
        options: ['A. Nháy đúp chuột', 'B. Nháy chuột', 'C. Kéo thả chuột'],
        answer: 0,
      },
      {
        question: 'Chuột máy tính có những bộ phận nào ?',
        options: ['A. Nút nguồn, nút âm lượng và dây sạc', 'B. Phím số, phím chữ, phím mũi tên', 'C. Nút chuột trái, nút chuột phải và nút cuộn.'],
        answer: 2,
      },
      {
        question: 'Muốn vẽ đoạn nằm ngang hoặc thẳng đứng, em nhấn giữ phím nào trong khi kéo thả chuột ?',
        options: ['A. Ctrl', 'B. Shift', 'C. Caps lock'],
        answer: 1,
      },
    ],
  },
  2: {
    en: [
      {
        question: 'How many buttons does a mouse usually have?',
        options: ['A. One', 'B. Two', 'C. Five'],
        answer: 1,
      },
      {
        question: 'What does a double-click usually do?',
        options: ['A. Opens a file or program', 'B. Turns off the screen', 'C. Prints a page'],
        answer: 0,
      },
      {
        question: 'Which mouse button do you use most often to choose things?',
        options: ['A. Right button', 'B. Scroll wheel only', 'C. Left button'],
        answer: 2,
      },
      {
        question: 'What is the arrow you move on the screen called?',
        options: ['A. Icon', 'B. Pointer', 'C. Folder'],
        answer: 1,
      },
      {
        question: 'What is a small picture on the desktop that opens a program?',
        options: ['A. Icon', 'B. Folder', 'C. File'],
        answer: 0,
      },
    ],
    vi: [
      {
        question: 'Con chuột thường có mấy nút bấm?',
        options: ['A. Một', 'B. Hai', 'C. Năm'],
        answer: 1,
      },
      {
        question: 'Nháy đúp chuột thường dùng để làm gì?',
        options: ['A. Mở một tệp hoặc chương trình', 'B. Tắt màn hình', 'C. In một trang'],
        answer: 0,
      },
      {
        question: 'Nút chuột nào dùng nhiều nhất để chọn?',
        options: ['A. Nút phải', 'B. Chỉ vòng lăn', 'C. Nút trái'],
        answer: 2,
      },
      {
        question: 'Mũi tên bạn di chuyển trên màn hình gọi là gì?',
        options: ['A. Biểu tượng', 'B. Con trỏ', 'C. Thư mục'],
        answer: 1,
      },
      {
        question: 'Hình ảnh nhỏ trên màn hình nền dùng để mở chương trình gọi là gì?',
        options: ['A. Biểu tượng', 'B. Thư mục', 'C. Tệp'],
        answer: 0,
      },
      {
        question: 'Máy tính để bàn thường gồm có mấy bộ phận cơ bản ?',
        options: ['A. 2 bộ phận', 'B. 3 bộ phận', 'C. 4 bộ phận', 'D. 5 bộ phận'],
        answer: 2,
      },
      {
        question: 'Khi ngồi học với máy tính, khoảng cách từ mắt đến màn hình nên là bao nhiêu ?',
        options: ['A. 10cm - 20cm', 'B. 50cm - 80cm', 'C. 1 met - 2 met', 'D. Càng gần càng tốt'],
        answer: 1,
      },
      {
        question: 'Trên bàn phím máy tính, hai phím có gai (F và J) nằm ở hàng phím nào?',
        options: ['A. Hàng phím trên', 'B. Hàng phím cơ sở', 'C. Hàng phím dưới', 'D. Hàng phím số'],
        answer: 1,
      },
      {
        question: 'Bộ phận nào được ví như "bộ não" điều khiển mọi hoạt động của máy tính để bàn ?',
        options: ['A. Thân máy tính (CPU)', 'B. Loa', 'C. Bàn phím', 'D. Màn hình'],
        answer: 0,
      },
      {
        question: 'Thao tác nháy đúp chuột (nháy chuột trái liên tiếp hai lần nhanh) thường dùng để làm gì ?',
        options: ['A. Mở một tệp hoặc chương trình trên màn hình', 'B. Tắt màn hình', 'C. In một trang', 'D. Lưu một tệp'],
        answer: 0,
      },
      {
        question: 'Khi gõ bàn phím bằng hai tay, ngón tay cái của hai bàn tay thường đặt vào phím nào ?',
        options: ['A. Phím F', 'B. Phím J', 'C. Phím cách (Spacebar)', 'D. Phím Enter'],
        answer: 2,
      },
      {
        question: 'Trên máy tính, tập (file) và thư mục (folder) khác nhau ở điểm nào dễ hiểu nhất?',
        options: ['A. Tập là nội dung cụ thể (như bức tranh, bài viết), còn thư mục là nơi chứa và sắp xếp các tập cho gọn', 'B. Tập tin chỉ dùng để chứa thư mục, còn thư mục dùng để gõ chữ', 'C. Thư mục không thể chứa bất kỳ tập nào bên trong', 'D. Tập và thư mục đều là bộ phận cứng nằm bên ngoài bàn phím'],
        answer: 0,
      },
      {
        question: 'Thao tác nháy chuột phải vào một biểu tượng trên màn hình máy tính thường mở ra điều gì?',
        options: ['A. Mở ra bảng các lựa chọn thao tác (như mở, đổi tên, xóa...)', 'B. Làm máy tính tự động ngắt kết nối mạng', 'C. Xóa toàn bộ dữ liệu trên ổ đĩa ngay lập tức', 'D. Biến con trỏ chuột thành chữ cái'],
        answer: 0,
      },
      {
        question: 'Khi gõ chữ có dấu tiếng Việt (kiểu gõ Telex quen thuộc ở tiểu học), để tạo chữ â từ chữ a, em cần gõ thêm chữ gì?',
        options: ['A. Gõ thêm chữ a (thành aa)', 'B. Gõ thêm chữ w', 'C. Gõ thêm chữ s', 'D. Gõ thêm chữ f'],
        answer: 0,
      },
      {
        question: 'Khi sử dụng máy tính trong thời gian dài, việc đứng dậy vận động nhẹ nhàng và cho mắt nghỉ ngơi sau khoảng 20–30 phút mang lại lợi ích gì?',
        options: ['A. Giúp giảm mỏi mắt, đỡ mỏi lưng và giữ sự tập trung tốt hơn', 'B. Làm máy tính chạy nhanh gấp 10 lần', 'C. Giúp không cần phải gõ phím nữa', 'D. Làm máy tính tự động lưu tất cả các tệp đang mở'],
        answer: 0,
      },
      {
        question: 'Một bạn nhỏ có 4 chiếc bút chì màu: Đỏ, Xanh, Vàng, Tím. Bạn muốn xếp theo thứ tự bảng chữ cái tiếng Việt (Đ, T, V, X). Thứ tự đúng là:',
        options: ['A. Đỏ – Tím – Vàng – Xanh', 'B. Tím – Vàng – Xanh – Đỏ', 'C. Vàng – Xanh – Đỏ – Tím', 'D. Xanh – Vàng – Tím – Đỏ'],
        answer: 0,
      },
      {
        question: 'Trên bàn phím có hai phím nhỏ có gai nổi (thường ở phím F và phím J). Gai nổi đó giúp ích gì cho em?',
        options: ['A. Trang trí cho bàn phím đẹp hơn', 'B. Giúp ngón trỏ hai tay dễ nhận biết vị trí đặt tay mà không cần nhìn xuống bàn phím', 'C. Làm phím bấm kêu to hơn', 'D. Giúp bàn phím tự động gõ chữ'],
        answer: 1,
      },
      {
        question: 'Nếu em gõ nhầm một chữ cái ngay sau con trỏ soạn thảo và muốn xóa chữ vừa gõ, em thường dùng phím nào?',
        options: ['A. Phím Backspace (phím xóa lùi)', 'B. Phím cách (Spacebar)', 'C. Phím Enter', 'D. Phím Caps Lock'],
        answer: 0,
      },
    ],
  },
  3: {
    en: [
      {
        question: 'Where do you keep your saved drawings on a computer?',
        options: ['A. In a folder', 'B. On the keyboard', 'C. Inside the monitor'],
        answer: 0,
      },
      {
        question: 'Which file name is the clearest?',
        options: ['A. file1', 'B. drawing', 'C. My house drawing'],
        answer: 2,
      },
      {
        question: 'What happens when you close a document without saving?',
        options: ['A. Your new changes are lost', 'B. The computer turns off', 'C. The document prints itself'],
        answer: 0,
      },
      {
        question: 'What does saving a file do?',
        options: ['A. Deletes your work', 'B. Keeps your work on the computer', 'C. Turns off the screen'],
        answer: 1,
      },
      {
        question: 'How can you find a saved file later?',
        options: ['A. Shake the mouse', 'B. Ask the monitor', 'C. Remember the folder you saved it in'],
        answer: 2,
      },
    ],
    vi: [
      {
        question: 'Bạn lưu các bản vẽ của mình ở đâu trên máy tính?',
        options: ['A. Trong một thư mục', 'B. Trên bàn phím', 'C. Bên trong màn hình'],
        answer: 0,
      },
      {
        question: 'Tên tệp nào rõ ràng nhất?',
        options: ['A. tệp1', 'B. bản vẽ', 'C. Bản vẽ ngôi nhà của tôi'],
        answer: 2,
      },
      {
        question: 'Điều gì xảy ra khi bạn đóng tài liệu mà không lưu?',
        options: ['A. Những thay đổi mới bị mất', 'B. Máy tính tắt', 'C. Tài liệu tự in ra'],
        answer: 0,
      },
      {
        question: 'Lưu một tệp có tác dụng gì?',
        options: ['A. Xóa bài của bạn', 'B. Giữ bài của bạn trên máy tính', 'C. Tắt màn hình'],
        answer: 1,
      },
      {
        question: 'Làm sao để tìm lại tệp đã lưu sau này?',
        options: ['A. Lắc con chuột', 'B. Hỏi màn hình', 'C. Nhớ thư mục đã lưu tệp'],
        answer: 2,
      },
      {
        question: 'Tiếng trống trường báo hiệu cho em biết điều gì?',
        options: ['A. Đến giờ vào lớp hoặc ra chơi.', 'B. Máy tính đang hỏng.', 'C. Trời sắp mưa.', 'D. Em đang buồn ngủ.'],
        answer: 0,
      },
      {
        question: 'Đâu là thiết bị dùng để đưa thông tin vào máy tính?',
        options: ['A. Màn hình.', 'B. Loa.', 'C. Bàn phím.', 'D. Máy in.'],
        answer: 2,
      },
      {
        question: 'Khi cầm chuột bằng tay phải, ngón trỏ đặt vào đâu?',
        options: ['A. Nút phải chuột.', 'B. Bánh lăn.', 'C. Nút trái chuột.', 'D. Thân máy.'],
        answer: 2,
      },
      {
        question: 'Để tắt máy tính an toàn, em chọn lệnh nào sau đây?',
        options: ['A. Restart.', 'B. Shut down.', 'C. Sleep.', 'D. Log off.'],
        answer: 1,
      },
      {
        question: 'Khoảng cách tốt nhất từ mắt đến màn hình máy tính là bao nhiêu?',
        options: ['A. 10 - 20 cm.', 'B. 20 - 30 cm.', 'C. 30 - 40 cm.', 'D. 50 - 80 cm.'],
        answer: 3,
      },
      {
        question: 'Thành phần nào của máy tính được ví như "bộ não" điều khiển mọi hoạt động?',
        options: ['A. Chuột.', 'B. Màn hình.', 'C. Bàn phím.', 'D. Thân máy (CPU).'],
        answer: 3,
      },
      {
        question: 'Hành động "Nhấn nút trái chuột nhanh hai lần liên tiếp" gọi là gì?',
        options: ['A. Nháy chuột.', 'B. Nháy đúp chuột.', 'C. Nháy chuột phải.', 'D. Kéo thả chuột.'],
        answer: 1,
      },
      {
        question: 'Bạn Minh thấy mây đen kéo tới và quyết định mang ô đi học. Thông tin Minh nhận được là gì?',
        options: ['A. Mây đen kéo tới.', 'B. Mưa sắp đổ.', 'C. Cần mang ô đi học.', 'D. Trời mưa to.'],
        answer: 0,
      },
      {
        question: 'Thiết bị nào giúp em nhìn thấy kết quả xử lý của máy tính?',
        options: ['A. Chuột.', 'B. Màn hình.', 'C. Bàn phím.', 'D. Thân máy (CPU).'],
        answer: 1,
      },
      {
        question: 'Thiết bị nào sau đây của máy tính có hình dạng giống như một chiếc hộp, chứa các linh kiện điện tử bên trong?',
        options: ['A. Chuột.', 'B. Màn hình.', 'C. Thân máy.', 'D. Bàn phím.'],
        answer: 2,
      },
      {
        question: 'Khi em nghe thấy tiếng chuông báo thức reo vào buổi sáng, hành động "ngủ dậy" của em được gọi là gì?',
        options: ['A. Thông tin.', 'B. Quyết định.', 'C. Vật mang tin.', 'D. Máy tính.'],
        answer: 1,
      },
      {
        question: 'Để thực hiện thao tác "Nháy chuột", em sử dụng ngón tay nào?',
        options: ['A. Ngón trỏ.', 'B. Ngón giữa.', 'C. Ngón cái.', 'D. Ngón út.'],
        answer: 0,
      },
      {
        question: 'Tiếng còi xe cứu hỏa trên đường là loại thông tin dạng gì?',
        options: ['A. Thông tin âm thanh.', 'B. Thông tin hình ảnh.', 'C. Thông tin văn bản.', 'D. Thông tin số.'],
        answer: 0,
      },
      {
        question: 'Để mở một thư mục có sẵn trong máy tính, em dùng thao tác chuột nào?',
        options: ['A. Nháy chuột.', 'B. Nháy đúp chuột.', 'C. Kéo thả chuột.'],
        answer: 1,
      },
      {
        question: 'Internet mang lại lợi ích gì cho việc học tập của em?',
        options: ['A. Giúp em chơi game nhiều hơn.', 'B. Giúp em tìm kiếm bài hát, video ca nhạc.', 'C. Giúp em truy cập thông tin, học trực tuyến.', 'D. Cả B và C.'],
        answer: 3,
      },
      {
        question: 'Sắp xếp sách trên giá sách theo thứ tự vần chữ cái tên sách giúp em điều gì?',
        options: ['A. Tìm sách nhanh, dễ dàng hơn.', 'B. Trình bày đẹp hơn.', 'C. Tiết kiệm không gian.', 'D. Dễ bảo quản hơn.'],
        answer: 0,
      },
      {
        question: 'Tên, tuổi, ngày sinh, địa chỉ nhà là loại thông tin gì?',
        options: ['A. Thông tin cá nhân.', 'B. Thông tin tài chính.', 'C. Thông tin giáo dục.', 'D. Thông tin sức khỏe.'],
        answer: 0,
      },
      {
        question: 'Thao tác nào dùng để di chuyển một tệp từ thư mục này sang thư mục khác?',
        options: ['A. Nháy chuột phải và chọn "Di chuyển."', 'B. Kéo thả tệp.', 'C. Sao chép tệp.', 'D. Xóa tệp.'],
        answer: 1,
      },
      {
        question: 'Để mở một tệp tin đã lưu trong máy tính, em dùng thao tác nào?',
        options: ['A. Nháy đúp chuột.', 'B. Nháy chuột phải.', 'C. Kéo thả chuột.', 'D. Không có đáp án đúng.'],
        answer: 0,
      },
      {
        question: 'Khi em thấy đèn báo hiệu trên máy tính sáng lên, điều đó có nghĩa là gì?',
        options: ['A. Máy tính đang hoạt động bình thường.', 'B. Máy tính đang gặp sự cố.', 'C. Máy tính cần được cấp điện.', 'D. Máy tính đang chờ xử lý một tác vụ.'],
        answer: 0,
      },
      {
        question: 'Loại máy tính nào thường được đặt cố định trên bàn?',
        options: ['A. Máy tính để bàn (PC: màn hình, thân máy, bàn phím).', 'B. Máy tính xách tay.', 'C. Máy tính bảng.',],
        answer: 0,
      },
      {
        question: 'Thông tin nào sau đây KHÔNG nên chia sẻ cho người lạ trên mạng Internet?',
        options: ['A. Tên món ăn em yêu thích.', 'B. Màu sắc em yêu thích.', 'C. Địa chỉ nhà và số điện thoại của bố mẹ.', 'D. Tên một bộ phim hoạt hình em đã xem.'],
        answer: 2,
      },
      {
        question: 'Khi truy cập Internet, em có thể làm được việc nào dưới đây?',
        options: ['A. Tìm kiếm thông tin.', 'B. Gửi email.', 'D. Xem các video bài giảng trực tuyến.', 'D. Cả A , B và C.', ],
        answer: 3,
      },
      {
        question: 'Việc sắp xếp các tệp tin vào từng thư mục riêng biệt (như: Thư mục Ảnh, Thư mục Bài tập) được gọi là gì?',
        options: ['A. Sắp xếp tệp tin.', 'B. Tạo thư mục.', 'C. Di chuyển tệp tin.', 'D. Phân loại và sắp xếp thông tin.'],
        answer: 3,
      },
      {
        question: 'PowerPoint là phần mềm dùng để làm gì?',
        options: ['A. Tạo slide trình chiếu.', 'B. Soạn thảo văn bản.', 'C. Tạo bảng tính.', 'D. Vẽ hình ảnh.'],
        answer: 0,
      },
      {
        question: 'Để bắt đầu tạo bài trình chiếu mới, em nhấn vào đâu?',
        options: ['A. File → New.', 'B. File → Open.', 'C. File → Save.', 'D. File → Print.'],
        answer: 0,
      },
      {
        question: 'Một trang trình chiếu được gọi là gì?',
        options: ['A. Slide', 'B. File', 'C. Sheet', 'D. Page'],
        answer: 0,
      },
      {
        question: 'Để lưu bài trình chiếu, em nhấn tổ hợp phím nào?',
        options: ['A. Ctrl + S', 'B. Ctrl + O', 'C. Ctrl + N', 'D. Ctrl + P'],
        answer: 0,
      },
      {
        question: 'Để trình chiếu từ trang đầu tiên, em nhấn phím nào?',
        options: ['A. F5', 'B. F1', 'C. F12', 'D. F2'],
        answer: 0,
      },
      {
        question: 'Muốn thoát khỏi chế độ trình chiếu, em nhấn phím nào?',
        options: ['A. Esc', 'B. Enter', 'C. Spacebar', 'D. Shift'],
        answer: 0,
      },
      {
        question: 'Để chèn hình ảnh vào trang trình chiếu, em vào thẻ nào?',
        options: ['A. Insert', 'B. Home', 'C. Design', 'D. Transitions'],
        answer: 0,
      },
      {
        question: 'Để chọn màu nền cho trang trình chiếu, em vào thẻ nào?',
        options: ['A. Insert.', 'B. Animation.', 'C. Design.', 'D. Review.'],
        answer: 2,
      },
      {
        question: 'Để xóa một trang trình chiếu, em nhấn phím nào?',
        options: ['A. Delete', 'B. Backspace', 'C. Enter', 'D. Spacebar'],
        answer: 0,
      }
    ],
  },
  4: {
    en: [
      {
        question: 'Which key makes a space between words?',
        options: ['A. Spacebar', 'B. Shift', 'C. Caps Lock'],
        answer: 0,
      },
      {
        question: 'What does Ctrl + S usually do?',
        options: ['A. Prints the file', 'B. Saves the file', 'C. Deletes the file'],
        answer: 1,
      },
      {
        question: 'Which device makes a paper copy of a document?',
        options: ['A. Scanner', 'B. Printer', 'C. Webcam'],
        answer: 1,
      },
      {
        question: 'What does formatting text change?',
        options: ['A. The desk', 'B. How the text looks', 'C. The power cable'],
        answer: 1,
      },
      {
        question: 'Which key deletes the letter before the cursor?',
        options: ['A. Backspace', 'B. Enter', 'C. Spacebar'],
        answer: 0,
      },
    ],
    vi: [
      {
        question: 'Phím nào tạo khoảng trắng giữa các chữ?',
        options: ['A. Phím cách', 'B. Phím Shift', 'C. Phím Caps Lock'],
        answer: 0,
      },
      {
        question: 'Ctrl + S thường dùng để làm gì?',
        options: ['A. In tệp', 'B. Lưu tệp', 'C. Xóa tệp'],
        answer: 1,
      },
      {
        question: 'Thiết bị nào in tài liệu ra giấy?',
        options: ['A. Máy quét', 'B. Máy in', 'C. Webcam'],
        answer: 1,
      },
      {
        question: 'Định dạng chữ sẽ thay đổi điều gì?',
        options: ['A. Cái bàn', 'B. Cách chữ hiển thị', 'C. Dây nguồn'],
        answer: 1,
      },
      {
        question: 'Thao tác nhấn nhanh hai lần liên tiếp vào nút trái chuột rồi thả ra là thao tác?',
        options: ['A. Nháy đúp chuột', 'B. Nháy chuột', 'C. Kéo thả chuột'],
        answer: 0,
      },
      {
        question: 'Loại máy tính nào thường được đặt cố định trên bàn?',
        options: ['Máy tính để bàn (PC: màn hình, thân máy, bàn phím)', 'Máy tính xách tay', 'Máy tính bảng'],
        answer: 0,
      },
      {
        question: 'Phát biểu nào sau đây là sai? ?',
        options: ['A. Trò chơi trên máy tính là phần mềm.', 'B. Thân máy của máy tính là phần cứng.', 'C. . Chương trình luyện tập gõ bàn phím là phần cứng.', 'D. Ứng dụng xem video trên máy tính là phần mềm.'],
        answer: 2,
        description: 'Chương trình luyện tập gõ bàn phím là phần mềm, vì phần mềm là các chương trình hoặc ứng dụng giúp máy tính thực hiện các chức năng nhất định. Phần cứng là các thiết bị vật lý mà ta có thể thấy và chạm vào như bàn phím, màn hình, thân máy.',
      },
      {
        question: 'Phát biểu nào sau đây là đúng? ?',
        options: ['A. Phần cứng có thể làm việc độc lập, không cần đến phần mềm.', 'B. Phần mềm có thể tự làm mọi việc, không cần đến phần cứng.', 'C. Cả phần cứng và phần mềm đều cần thiết để máy tính hoạt động.', 'D. Phần cứng quan trọng hơn phần mềm.'],
        answer: 2,
        description: 'Máy tính cần cả phần cứng và phần mềm để hoạt động. Phần cứng thực hiện các chức năng vật lý, trong khi phần mềm điều khiển và chỉ dẫn phần cứng làm việc.A. Phần cứng có thể làm việc độc lập, không cần đến phần mềm - sai vì phần cứng không thể hoạt động đúng chức năng mà không có phần mềm điều khiển. B. Phần mềm có thể tự làm mọi việc, không cần đến phần cứng - sai vì phần mềm chỉ là các hướng dẫn; nó cần phần cứng để có thể thực hiện các thao tác.D. Phần cứng quan trọng hơn phần mềm - không hoàn toàn chính xác vì cả hai đều quan trọng và không thể thiếu trong hệ thống máy tính.',

      },
      {
        question: 'Chọn hành động sử dụng máy tính đúng cách. ?',
        options: ['A. Sử dụng dao để cạo sạch những vết bẩn trên màn hình máy tính.', 'B. Nháy chuột vào nút Start, chọn Power rồi chọn Shut down để tắt máy tính.', 'C. Sử dụng khăn ướt để vệ sinh máy tính.', 'D. Cài đặt và sử dụng bất kỳ trò chơi nào mình thích lên máy tính.'],
        answer: 1,
        description: 'Tắt máy tính đúng cách bằng cách sử dụng lệnh Shut down từ menu Start giúp bảo vệ phần mềm và phần cứng của máy tính, tránh các lỗi hệ thống. A. Sử dụng dao để cạo sạch những vết bẩn trên màn hình máy tính - sai vì dao có thể làm trầy xước hoặc hư hại màn hình.C. Sử dụng khăn ướt để vệ sinh máy tính - không an toàn vì nước có thể làm hỏng thiết bị nếu ngấm vào bên trong.D. Cài đặt và sử dụng bất kỳ trò chơi nào mình thích lên máy tính - không đúng cách vì trò chơi có thể không an toàn hoặc không phù hợp với cấu hình máy tính, dễ gây lỗi.',
      },
      {
        question: 'Phát biểu nào sau đây là đúng? ?',
        options: ['A. Màn hình là phần cứng, hình ảnh đang hiển thị là phần mềm', 'B. Cả màn hình và hình ảnh đang hiển thị đều là phần cứng.', 'C. Phần mềm trong máy tính điều khiển màn hình hiển thị hình ảnh.', 'D. Màn hình điều khiển hình ảnh hiển thị, nên là phần mềm.'],
        answer: 2,
        description: 'Vì màn hình là một phần cứng (hardware) của máy tính, trong khi hình ảnh hiển thị trên màn hình được điều khiển bởi phần mềm. Phần mềm, như hệ điều hành và các ứng dụng, tạo ra và quản lý hình ảnh trên màn hình bằng cách gửi tín hiệu và dữ liệu đến màn hình để hiển thị nội dung mong muốn. A. Màn hình là phần cứng, hình ảnh đang hiển thị là phần mềm  - sai vì hình ảnh hiển thị trên màn hình là kết quả của các phần mềm điều khiển, không phải là phần mềmB. Cả màn hình và hình ảnh đang hiển thị đều là phần cứng - sai vì hình ảnh được điều khiển bởi phần mềm, không phải phần cứng.D. Màn hình điều khiển hình ảnh hiển thị, nên là phần mềm - sai vì màn hình là phần cứng, không phải là phần mềm',
      },
      {
        question: 'Từ nào dưới đây có thể được dùng để nói về “phần cứng” ?',
        options: ['A. Ứng dụng', 'B. Chương trình', 'C. Bàn phím', 'D. Thiết bị'],
        answer: 2,
        description: 'Bàn phím là phần cứng vì nó là thiết bị vật lý hỗ trợ việc nhập liệu vào máy tính.A. Ứng dụng - là phần mềm, không phải phần cứng.B. Chương trình - là phần mềm, là các dòng mã để máy tính hoạt động.D. Thiết bị - chưa đủ cụ thể, vì thiết bị có thể là phần cứng hoặc phần mềm.',
      },
      {
        question: 'Cụm từ nào sau đây mô tả một loại phần mềm? ?',
        options: ['A. Các linh kiện, thiết bị của máy tính.', 'B. Trò chơi điện tử trên máy tính.', 'C. Nơi lưu trữ dữ liệu trên máy tính.', 'D. Phần được làm bằng nhựa của máy tính.'],
        answer: 1,
        description: 'Trò chơi điện tử là một loại phần mềm giải trí được lập trình để chạy trên máy tính. A. Các linh kiện, thiết bị của máy tính - là phần cứng.C. Nơi lưu trữ dữ liệu trên máy tính - là ổ cứng, thuộc phần cứng.D. Phần được làm bằng nhựa của máy tính - là một bộ phận vật lý, thuộc phần cứng.',
      },
      {
        question: 'Cụm từ nào dưới đây mô tả “phần mềm” ?',
        options: ['A. Các thiết bị tin học.', 'B. Các trò chơi trực tuyến.', 'C. Ứng dụng trong máy tính.', 'D. Phần mềm trình chiếu.'],
        answer: 2,
        description: 'Phần mềm là tập hợp các ứng dụng trong máy tính giúp thực hiện những chức năng cụ thể. A. Các thiết bị tin học - là phần cứng. B. Các trò chơi trực tuyến - chưa cụ thể, trò chơi trực tuyến bao gồm cả phần cứng và phần mềm. D. Phần mềm trình chiếu - chưa đủ cụ thể, vì không phải chỉ có phần mềm trình chiếu mới là phần mềm.',
      },
      {
        question: 'Cụm từ nào dưới đây mô tả một phần cứng ?',
        options: ['A. Bản in tài liệu bằng giấy.', 'B. Hướng dẫn sử dụng máy in.', 'C. Trình điều khiển máy in.', 'D. Trục quay trong máy in.'],
        answer: 3,
        description: 'Trục quay trong máy in là một bộ phận vật lý của máy in, thuộc phần cứng. A. Bản in tài liệu bằng giấy - là sản phẩm đầu ra.B. Hướng dẫn sử dụng máy in - là tài liệu hỗ trợ.C. Trình điều khiển máy in - là phần mềm.D. Trục quay trong máy in - là bộ phận vật lý, thuộc phần cứng.', 
      },
      {
        question: 'Em cần có những gì để có thể nghe được âm thanh từ máy tính ?',
        options: ['A. Loa được kết nối với máy tính và phần mềm điều khiển loa.', 'B. Chỉ cần có loa kết nối với máy tính mà không cần phần mềm.', 'C. Chỉ cần loa và micrô, chúng đều được kết nối với máy tính.', 'D. Có những phần mềm phát ra âm thanh mà không cần loa.'],
        answer: 0,
        description: 'Để nghe được âm thanh từ máy tính, em cần có loa hoặc tai nghe. A. Loa hoặc tai nghe - là thiết bị output để phát âm thanh.B. Màn hình - là thiết bị hiển thị hình ảnh.C. Bàn phím - là thiết bị nhập liệu.',
      },
      {
        question: 'Để tắt máy tính đúng cách, em nên: ?',
        options: ['A. Giữ nút nguồn trên thân máy cho đến khi máy tính tắt.', 'B. Nháy chuột vào nút Start, chọn Power, rồi chọn Shut down.', 'C. Rút dây nguồn khỏi ổ điện.', 'D. Để máy tính tự tắt khi hết pin.'],
        answer: 1,
        description: 'Để tắt máy tính đúng cách, em nên nhấn nút tắt máy. A. Nhấn nút tắt máy - là cách tắt máy tính đúng cách.B. Rút cắm nguồn điện - có thể gây hư hại cho thiết bị.C. Tắt các chương trình đang chạy - là bước bổ sung, nhưng không phải là cách tắt máy tính đúng cách.',
      },
      {
        question: 'Khi điện thoại quá nóng, Minh nên làm gì ?',
        options: ['A. Dùng quạt làm mát.', 'B. Kiểm tra pin và đi sạc pin.', 'C. Vẫn tiếp tục chơi.', 'D. Dùng đá làm mát.'],
        answer: 0,
        description: 'Khi điện thoại quá nóng, Minh nên đặt điện thoại vào ngăn mát để làm giảm nhiệt độ.',
      },
      {
        question: 'Khi có tin nhắn yêu cầu gửi địa chỉ email, Minh nên làm gì ?',
        options: ['A. Gửi thông tin theo yêu cầu.', 'B. Trả lại điện thoại cho cha,mẹ để cha,mẹ xử lý.', 'C. Gửi thông tin khác với yêu cầu.', 'D. Tiếp tục với phần mềm tra từ điển.'],
        answer: 1,
        description: 'Khi có tin nhắn yêu cầu gửi địa chỉ email, Minh nên trả lại điện thoại cho cha,mẹ để cha,mẹ xử lý.',
      },
      {
        question: 'Khi điện thoại sắp hết pin, Minh nên làm gì ?',
        options: ['A. Tiếp tục chơi cho đến khi hết pin.', 'B. Trả lại điện thoại cho mẹ để mẹ sạc pin.', 'C. Vừa sạc pin vừa chơi.', 'D. Không chơi nữa, để điện thoại ở một chỗ.'],
        answer: 1,
        description: 'Khi điện thoại sắp hết pin, Minh nên trả lại điện thoại cho mẹ để mẹ sạc pin.',
      },
      {
        question: 'Thiết bị nào sau đây là phần cứng hỗ trợ học trực tuyến ?',
        options: ['A. Tai nghe, micro, webcam.', 'B. Google Meet, Microsoft Teams.', 'C. Zoom, Google Classroom.', 'D. PowerPoint, phần mềm học gõ phím.'],
        answer: 0,
        description: 'A. Tai nghe, micro, webcam - là các thiết bị phần cứng hỗ trợ học trực tuyến.B. Google Meet, Microsoft Teams - là các phần mềm hỗ trợ học trực tuyến.C. Zoom, Google Classroom - là các phần mềm hỗ trợ học trực tuyến.D. Microsoft Word, PowerPoint - là các phần mềm soạn thảo văn bản và trình chiếu.',
      },
    ],
  },
  5: {
    en: [
      {
        question: 'What does a printer need to print a document?',
        options: ['A. Paper and ink', 'B. A song', 'C. A mouse'],
        answer: 0,
      },
      {
        question: 'You have many photos. What is a good way to organize them?',
        options: ['A. Delete half of them', 'B. Open them all at once', 'C. Put them in named folders'],
        answer: 2,
      },
      {
        question: 'Which device copies a paper picture into the computer?',
        options: ['A. Printer', 'B. Scanner', 'C. Speaker'],
        answer: 1,
      },
      {
        question: 'Why keep a backup copy of a document?',
        options: ['A. To make the file heavier', 'B. To keep a safe copy if one is lost', 'C. To hide it from everyone'],
        answer: 1,
      },
      {
        question: 'What does the Enter key do when you type?',
        options: ['A. Saves the file', 'B. Turns off typing', 'C. Starts a new line'],
        answer: 2,
      },
    ],
    vi: [
      {
        question: 'Máy in cần gì để in một tài liệu?',
        options: ['A. Giấy và mực in', 'B. Một bài hát', 'C. Một con chuột'],
        answer: 0,
      },
      {
        question: 'Bạn có nhiều ảnh. Cách sắp xếp nào là tốt?',
        options: ['A. Xóa một nửa số ảnh', 'B. Mở tất cả cùng lúc', 'C. Đặt chúng vào các thư mục có tên rõ ràng'],
        answer: 2,
      },
      {
        question: 'Thiết bị nào sao chép hình trên giấy vào máy tính?',
        options: ['A. Máy in', 'B. Máy quét', 'C. Loa'],
        answer: 1,
      },
      {
        question: 'Vì sao nên giữ một bản sao dự phòng của tài liệu?',
        options: ['A. Để tệp nặng hơn', 'B. Để có bản sao an toàn khi mất một bản', 'C. Để giấu tài liệu với mọi người'],
        answer: 1,
      },
      {
        question: 'Phím Enter có tác dụng gì khi gõ chữ?',
        options: ['A. Lưu tệp', 'B. Tắt chế độ gõ', 'C. Xuống một dòng mới'],
        answer: 2,
      },
    ],
  },
  6: {
    en: [
      {
        question: 'Where does your Scratch project appear?',
        options: ['A. On the stage', 'B. In a folder', 'C. On the keyboard'],
        answer: 0,
      },
      {
        question: 'Where do you get blocks to use in Scratch?',
        options: ['A. Inside the sprite', 'B. On the printer', 'C. In the blocks palette'],
        answer: 2,
      },
      {
        question: 'Which flag starts a Scratch program?',
        options: ['A. Red flag', 'B. Green flag', 'C. Yellow flag'],
        answer: 1,
      },
      {
        question: 'In Scratch, what is a sprite?',
        options: ['A. A computer cable', 'B. A kind of candy', 'C. A character or object in the project'],
        answer: 2,
      },
      {
        question: 'Which block category moves a sprite?',
        options: ['A. Looks blocks', 'B. Motion blocks', 'C. Sound blocks'],
        answer: 1,
      },
    ],
    vi: [
      {
        question: 'Dự án Scratch của bạn xuất hiện ở đâu?',
        options: ['A. Trên sân khấu', 'B. Trong một thư mục', 'C. Trên bàn phím'],
        answer: 0,
      },
      {
        question: 'Bạn lấy các khối lệnh ở đâu trong Scratch?',
        options: ['A. Bên trong nhân vật', 'B. Trên máy in', 'C. Trong bảng khối lệnh'],
        answer: 2,
      },
      {
        question: 'Cờ nào khởi động chương trình Scratch?',
        options: ['A. Cờ đỏ', 'B. Cờ xanh lá', 'C. Cờ vàng'],
        answer: 1,
      },
      {
        question: 'Trong Scratch, nhân vật (sprite) là gì?',
        options: ['A. Một sợi dây máy tính', 'B. Một loại bánh kẹo', 'C. Nhân vật hoặc vật thể trong dự án'],
        answer: 2,
      },
      {
        question: 'Nhóm khối lệnh nào làm nhân vật di chuyển?',
        options: ['A. Khối hiển thị', 'B. Khối chuyển động', 'C. Khối âm thanh'],
        answer: 1,
      },
    ],
  },
  7: {
    en: [
      {
        question: 'What does a sequence of blocks do?',
        options: ['A. Runs steps in order', 'B. Draws a circle', 'C. Saves a file'],
        answer: 0,
      },
      {
        question: 'What does a repeat block do?',
        options: ['A. Deletes all blocks', 'B. Runs the blocks again and again', 'C. Saves the project'],
        answer: 1,
      },
      {
        question: 'What is an event in Scratch?',
        options: ['A. A type of folder', 'B. Something that starts actions, like clicking the green flag', 'C. A printer setting'],
        answer: 1,
      },
      {
        question: 'What should you do when your project does not work as expected?',
        options: ['A. Test it, watch, and fix the blocks', 'B. Delete everything', 'C. Never test it'],
        answer: 0,
      },
      {
        question: 'Why test a Scratch project?',
        options: ['A. To make the computer noisy', 'B. To hide the sprite', 'C. To find and fix mistakes'],
        answer: 2,
      },
    ],
    vi: [
      {
        question: 'Một dãy khối lệnh có tác dụng gì?',
        options: ['A. Chạy các bước theo thứ tự', 'B. Vẽ một hình tròn', 'C. Lưu một tệp'],
        answer: 0,
      },
      {
        question: 'Khối lặp lại (repeat) dùng để làm gì?',
        options: ['A. Xóa hết các khối', 'B. Chạy các khối lặp đi lặp lại', 'C. Lưu dự án'],
        answer: 1,
      },
      {
        question: 'Sự kiện (event) trong Scratch là gì?',
        options: ['A. Một loại thư mục', 'B. Điều gì đó khởi động các hành động, như bấm cờ xanh', 'C. Cài đặt máy in'],
        answer: 1,
      },
      {
        question: 'Bạn nên làm gì khi dự án không chạy đúng ý muốn?',
        options: ['A. Chạy thử, quan sát và sửa các khối lệnh', 'B. Xóa hết mọi thứ', 'C. Không bao giờ chạy thử'],
        answer: 0,
      },
      {
        question: 'Vì sao cần chạy thử dự án Scratch?',
        options: ['A. Để máy tính kêu to', 'B. Để giấu nhân vật', 'C. Để tìm và sửa lỗi'],
        answer: 2,
      },
    ],
  },
};

export function getInformaticsQuestionsForClass(classId) {
  return INFORMATICS_QUESTIONS_BY_CLASS[Number(classId)] ?? INFORMATICS_QUESTIONS;
}
