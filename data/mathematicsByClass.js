import { MATHEMATICS_CLASS3_QUESTIONS, MATHEMATICS_CLASS3_WORD_PROBLEMS } from './mathematicsQuestions';

export const MATHEMATICS_TOPICS_BY_CLASS = {
  1: [
    { title: 'Đếm và so sánh số trong phạm vi 100', summary: 'Đếm, đọc, viết số và so sánh các số có hai chữ số.' },
    { title: 'Phép cộng và phép trừ trong phạm vi 20', summary: 'Cộng, trừ trong phạm vi 20 và làm quen với bài toán có lời văn.' },
    { title: 'Hình phẳng và độ dài', summary: 'Nhận biết hình tam giác, hình vuông, hình tròn và đo độ dài bằng cm.' },
  ],
  2: [
    { title: 'Phép cộng và phép trừ trong phạm vi 100', summary: 'Cộng, trừ có nhớ trong phạm vi 100 và bài toán nhiều hơn, ít hơn.' },
    { title: 'Phép nhân và phép chia', summary: 'Bảng nhân 2, 3, 4, 5 và bảng chia tương ứng.' },
    { title: 'Đơn vị đo độ dài', summary: 'Làm quen với xăng-ti-mét, đề-xi-mét và mét.' },
  ],
  3: [
    { title: 'Phép cộng và phép trừ trong phạm vi 1000', summary: 'Luyện cộng, trừ các số có ba chữ số và tìm số liền sau, số liền trước.' },
    { title: 'Phép nhân và phép chia', summary: 'Luyện bảng nhân, chia trong phạm vi đã học, ví dụ 6 x 7 và 56 : 8.' },
    { title: 'Hình học', summary: 'Nhận biết hình chữ nhật, hình vuông và đếm số cạnh của mỗi hình.' },
    { title: 'Đo lường', summary: 'Luyện đổi đơn vị độ dài như 1 m = 100 cm và thời gian như 1 giờ = 60 phút.' },
  ],
  4: [
    { title: 'Số có nhiều chữ số', summary: 'Nhân, chia số có nhiều chữ số với số có một chữ số.' },
    { title: 'Phân số', summary: 'So sánh, cộng và trừ các phân số có cùng mẫu số.' },
    { title: 'Hình học và chu vi', summary: 'Tính chu vi hình vuông, hình chữ nhật và các đơn vị đo diện tích đã học.' },
  ],
  5: [
    { title: 'Phân số và số thập phân', summary: 'Cộng, trừ, nhân, chia phân số và số thập phân.' },
    { title: 'Tỉ số phần trăm', summary: 'Tính tỉ số phần trăm của hai số và tìm giá trị phần trăm của một số.' },
    { title: 'Diện tích và thể tích', summary: 'Tính diện tích hình tam giác, hình thang và thể tích hình hộp chữ nhật.' },
  ],
  6: [
    { title: 'Số nguyên', summary: 'Cộng, trừ, nhân số nguyên âm và số nguyên dương.' },
    { title: 'Phân số và tỉ số phần trăm', summary: 'Rút gọn phân số, tìm ước chung lớn nhất và tỉ số phần trăm.' },
    { title: 'Hình học cơ bản', summary: 'Điểm, đường thẳng, góc và các hình phẳng cơ bản.' },
  ],
  7: [
    { title: 'Số hữu tỉ và lũy thừa', summary: 'Cộng, trừ, nhân, chia số hữu tỉ và tính lũy thừa đơn giản.' },
    { title: 'Tỉ lệ thức', summary: 'Tìm thành phần chưa biết trong tỉ lệ thức và chia theo tỉ lệ.' },
    { title: 'Hình học tam giác', summary: 'Các góc của tam giác và quan hệ giữa các cạnh trong tam giác.' },
  ],
};

export const MATHEMATICS_QUESTIONS_BY_CLASS = {
  1: {
    vi: [
      { question: '7 + 5 = ?', options: ['11', '12', '13'], answer: 1 },
      { question: '14 - 6 = ?', options: ['8', '7', '9'], answer: 0 },
      { question: 'Số tròn chục liền trước 60 là số nào?', options: ['40', '70', '50'], answer: 2 },
      { question: 'Hình tam giác có mấy cạnh?', options: ['3 cạnh', '4 cạnh', '2 cạnh'], answer: 0 },
      { question: 'Số nào lớn nhất trong các số sau?', options: ['9', '12', '15'], answer: 2 },
    ],
    en: [
      { question: '7 + 5 = ?', options: ['11', '12', '13'], answer: 1 },
      { question: '14 - 6 = ?', options: ['8', '7', '9'], answer: 0 },
      { question: 'Which round ten comes right before 60?', options: ['40', '70', '50'], answer: 2 },
      { question: 'How many sides does a triangle have?', options: ['3 sides', '4 sides', '2 sides'], answer: 0 },
      { question: 'Which number is the largest?', options: ['9', '12', '15'], answer: 2 },
    ],
  },
  2: {
    vi: [
      { question: '47 + 25 = ?', options: ['62', '72', '82'], answer: 1 },
      { question: '83 - 36 = ?', options: ['47', '57', '37'], answer: 0 },
      { question: '2 x 8 = ?', options: ['12', '18', '16'], answer: 2 },
      { question: '10 : 2 = ?', options: ['4', '5', '6'], answer: 1 },
      { question: '1 dm = bao nhiêu cm?', options: ['1 cm', '10 cm', '100 cm'], answer: 1 },
    ],
    en: [
      { question: '47 + 25 = ?', options: ['62', '72', '82'], answer: 1 },
      { question: '83 - 36 = ?', options: ['47', '57', '37'], answer: 0 },
      { question: '2 x 8 = ?', options: ['12', '18', '16'], answer: 2 },
      { question: '10 : 2 = ?', options: ['4', '5', '6'], answer: 1 },
      { question: '1 dm = how many cm?', options: ['1 cm', '10 cm', '100 cm'], answer: 1 },
    ],
  },
  3: MATHEMATICS_CLASS3_QUESTIONS,
  4: {
    vi: [
      { question: '248 x 3 = ?', options: ['724', '744', '634'], answer: 1 },
      { question: '945 : 9 = ?', options: ['105', '95', '115'], answer: 0 },
      { question: 'Phân số nào bằng 1/2?', options: ['2/4', '1/3', '3/5'], answer: 0 },
      { question: '3/5 + 1/5 = ?', options: ['2/5', '4/5', '3/5'], answer: 1 },
      { question: 'Chu vi hình vuông có cạnh 9 cm là bao nhiêu?', options: ['18 cm', '27 cm', '36 cm'], answer: 2 },
    ],
    en: [
      { question: '248 x 3 = ?', options: ['724', '744', '634'], answer: 1 },
      { question: '945 : 9 = ?', options: ['105', '95', '115'], answer: 0 },
      { question: 'Which fraction equals 1/2?', options: ['2/4', '1/3', '3/5'], answer: 0 },
      { question: '3/5 + 1/5 = ?', options: ['2/5', '4/5', '3/5'], answer: 1 },
      { question: 'What is the perimeter of a square with side 9 cm?', options: ['18 cm', '27 cm', '36 cm'], answer: 2 },
    ],
  },
  5: {
    vi: [
      { question: '3,6 + 2,45 = ?', options: ['6,05', '5,95', '6,15'], answer: 0 },
      { question: '15% của 200 là bao nhiêu?', options: ['20', '30', '40'], answer: 1 },
      { question: '7/8 - 1/4 = ?', options: ['5/8', '6/8', '7/12'], answer: 0 },
      { question: 'Diện tích hình chữ nhật có chiều dài 12 cm và chiều rộng 5 cm là bao nhiêu?', options: ['34 cm²', '60 cm²', '17 cm²'], answer: 1 },
      { question: '2,5 giờ bằng bao nhiêu phút?', options: ['120 phút', '250 phút', '150 phút'], answer: 2 },
    ],
    en: [
      { question: '3.6 + 2.45 = ?', options: ['6.05', '5.95', '6.15'], answer: 0 },
      { question: 'What is 15% of 200?', options: ['20', '30', '40'], answer: 1 },
      { question: '7/8 - 1/4 = ?', options: ['5/8', '6/8', '7/12'], answer: 0 },
      { question: 'A rectangle is 12 cm long and 5 cm wide. What is its area?', options: ['34 cm²', '60 cm²', '17 cm²'], answer: 1 },
      { question: '2.5 hours equals how many minutes?', options: ['120 minutes', '250 minutes', '150 minutes'], answer: 2 },
    ],
  },
  6: {
    vi: [
      { question: '(-8) + 12 = ?', options: ['4', '-4', '20'], answer: 0 },
      { question: 'ƯCLN của 12 và 18 là bao nhiêu?', options: ['3', '6', '9'], answer: 1 },
      { question: 'Rút gọn phân số 18/24 về phân số tối giản là phân số nào?', options: ['3/4', '9/12', '6/8'], answer: 0 },
      { question: 'Tỉ số phần trăm của 25 và 100 là bao nhiêu?', options: ['20%', '25%', '50%'], answer: 1 },
      { question: '(-3) x (-7) = ?', options: ['21', '-21', '10'], answer: 0 },
    ],
    en: [
      { question: '(-8) + 12 = ?', options: ['4', '-4', '20'], answer: 0 },
      { question: 'What is the GCD of 12 and 18?', options: ['3', '6', '9'], answer: 1 },
      { question: 'What is 18/24 reduced to its simplest fraction?', options: ['3/4', '9/12', '6/8'], answer: 0 },
      { question: 'What is the percentage ratio of 25 to 100?', options: ['20%', '25%', '50%'], answer: 1 },
      { question: '(-3) x (-7) = ?', options: ['21', '-21', '10'], answer: 0 },
    ],
  },
  7: {
    vi: [
      { question: '1/2 + 1/3 = ?', options: ['5/6', '2/5', '1/6'], answer: 0 },
      { question: '2³ = ?', options: ['6', '8', '9'], answer: 1 },
      { question: 'Nếu x/6 = 3/4 thì x bằng bao nhiêu?', options: ['18', '8', '4,5'], answer: 2 },
      { question: 'Căn bậc hai của 49 là bao nhiêu?', options: ['24', '7', '7,5'], answer: 1 },
      { question: '(-2)² = ?', options: ['4', '-4', '2'], answer: 0 },
    ],
    en: [
      { question: '1/2 + 1/3 = ?', options: ['5/6', '2/5', '1/6'], answer: 0 },
      { question: '2³ = ?', options: ['6', '8', '9'], answer: 1 },
      { question: 'If x/6 = 3/4, what is x?', options: ['18', '8', '4.5'], answer: 2 },
      { question: 'What is the square root of 49?', options: ['24', '7', '7.5'], answer: 1 },
      { question: '(-2)² = ?', options: ['4', '-4', '2'], answer: 0 },
    ],
  },
};

export const MATHEMATICS_WORD_PROBLEMS_BY_CLASS = {
  1: {
    vi: [
      { question: 'An có 6 viên bi. Mẹ cho thêm 4 viên bi, rồi An cho em 2 viên bi. An còn lại bao nhiêu viên bi?', options: ['8 viên bi', '10 viên bi', '6 viên bi'], answer: 0 },
      { question: 'Tổ 1 có 7 bạn, tổ 2 có 6 bạn. Có 3 bạn đi vắng. Lớp còn lại bao nhiêu bạn đi học?', options: ['9 bạn', '10 bạn', '13 bạn'], answer: 1 },
      { question: 'Minh có 15 quyển truyện. Buổi sáng Minh đọc 4 quyển, buổi chiều đọc 3 quyển. Minh còn lại bao nhiêu quyển truyện chưa đọc?', options: ['7 quyển', '9 quyển', '8 quyển'], answer: 2 },
    ],
    en: [
      { question: 'An has 6 marbles. His mother gives him 4 more marbles, then An gives 2 marbles to his younger sibling. How many marbles does An have left?', options: ['8 marbles', '10 marbles', '6 marbles'], answer: 0 },
      { question: 'Group 1 has 7 students and group 2 has 6 students. 3 students are absent. How many students are still in class?', options: ['9 students', '10 students', '13 students'], answer: 1 },
      { question: 'Minh has 15 story books. In the morning Minh reads 4 books, in the afternoon he reads 3 books. How many books has Minh not read yet?', options: ['7 books', '9 books', '8 books'], answer: 2 },
    ],
  },
  2: {
    vi: [
      { question: 'Có 5 giỏ cam, mỗi giỏ có 10 quả cam. Người ta bán đi 12 quả cam. Còn lại bao nhiêu quả cam?', options: ['38 quả', '62 quả', '40 quả'], answer: 0 },
      { question: 'Lan có 28 viên bi. Lan mua thêm 3 túi bi, mỗi túi có 6 viên bi. Lan có tất cả bao nhiêu viên bi?', options: ['34 viên', '46 viên', '40 viên'], answer: 1 },
      { question: 'Một đoạn dây dài 45 cm. Người ta cắt đi hai lần, mỗi lần cắt 9 cm. Đoạn dây còn lại dài bao nhiêu cm?', options: ['27 cm', '36 cm', '18 cm'], answer: 0 },
    ],
    en: [
      { question: 'There are 5 baskets of oranges, each with 10 oranges. 12 oranges are sold. How many oranges are left?', options: ['38 oranges', '62 oranges', '40 oranges'], answer: 0 },
      { question: 'Lan has 28 marbles. Lan buys 3 more bags of marbles, each with 6 marbles. How many marbles does Lan have in all?', options: ['34 marbles', '46 marbles', '40 marbles'], answer: 1 },
      { question: 'A rope is 45 cm long. It is cut twice, each cut 9 cm. How long is the remaining rope in cm?', options: ['27 cm', '36 cm', '18 cm'], answer: 0 },
    ],
  },
  3: MATHEMATICS_CLASS3_WORD_PROBLEMS,
  4: {
    vi: [
      { question: 'Một xe tải chở 6 chuyến, mỗi chuyến 1450 kg hàng. Xe giao đi 3200 kg hàng. Trên xe còn lại bao nhiêu ki-lô-gam hàng?', options: ['5500 kg', '8700 kg', '5400 kg'], answer: 0 },
      { question: 'Một cửa hàng có 96 m vải. Ngày đầu cửa hàng bán 1/3 số vải đó. Cửa hàng còn lại bao nhiêu mét vải?', options: ['32 m', '48 m', '64 m'], answer: 2 },
      { question: 'Một mảnh đất hình chữ nhật có chiều dài 18 m và chiều rộng 9 m. Chu vi của mảnh đất đó là bao nhiêu?', options: ['27 m', '54 m', '162 m'], answer: 1 },
    ],
    en: [
      { question: 'A truck makes 6 trips, each carrying 1450 kg of goods. It delivers 3200 kg of goods. How many kilograms of goods are left on the truck?', options: ['5500 kg', '8700 kg', '5400 kg'], answer: 0 },
      { question: 'A shop has 96 m of fabric. On the first day the shop sells 1/3 of that fabric. How many meters of fabric are left?', options: ['32 m', '48 m', '64 m'], answer: 2 },
      { question: 'A rectangular plot of land is 18 m long and 9 m wide. What is the perimeter of the plot?', options: ['27 m', '54 m', '162 m'], answer: 1 },
    ],
  },
  5: {
    vi: [
      { question: 'Một chiếc áo giá 250000 đồng được giảm giá 20%. Giá chiếc áo sau khi giảm là bao nhiêu?', options: ['50000 đồng', '200000 đồng', '220000 đồng'], answer: 1 },
      { question: 'Một bể nước có 2,5 m³ nước. Ngày thứ nhất dùng 1,2 m³ nước. Ngày thứ hai dùng bằng một nửa ngày thứ nhất. Bể còn lại bao nhiêu mét khối nước?', options: ['1,3 m³', '0,7 m³', '1,8 m³'], answer: 1 },
      { question: 'Một ô tô đi quãng đường 150 km. Trong 2 giờ đầu, mỗi giờ ô tô đi được 45 km. Ô tô còn phải đi bao nhiêu ki-lô-mét nữa?', options: ['60 km', '90 km', '105 km'], answer: 0 },
    ],
    en: [
      { question: 'A shirt costs 250000 VND and is discounted by 20%. What is the price after the discount?', options: ['50000 VND', '200000 VND', '220000 VND'], answer: 1 },
      { question: 'A water tank holds 2.5 m³ of water. On day 1, 1.2 m³ is used. On day 2, half of day 1 is used. How many cubic meters of water are left in the tank?', options: ['1.3 m³', '0.7 m³', '1.8 m³'], answer: 1 },
      { question: 'A car travels a 150 km road. In the first 2 hours, it travels 45 km each hour. How many more kilometers does the car have to travel?', options: ['60 km', '90 km', '105 km'], answer: 0 },
    ],
  },
  6: {
    vi: [
      { question: 'Nhiệt độ buổi sáng là -5 độ C. Đến trưa nhiệt độ tăng thêm 9 độ C, rồi buổi chiều giảm đi 3 độ C. Nhiệt độ buổi chiều là bao nhiêu?', options: ['-1 độ C', '1 độ C', '4 độ C'], answer: 1 },
      { question: 'Lớp 6A có 40 bạn. Số bạn thích môn Toán là 3/8 số bạn trong lớp. Số bạn còn lại không thích môn Toán là bao nhiêu bạn?', options: ['15 bạn', '25 bạn', '30 bạn'], answer: 1 },
      { question: 'Mẹ mua 4 kg gạo, mỗi ki-lô-gam giá 18000 đồng và 2 kg thịt, mỗi ki-lô-gam giá 95000 đồng. Mẹ phải trả tất cả bao nhiêu tiền?', options: ['262000 đồng', '190000 đồng', '252000 đồng'], answer: 0 },
    ],
    en: [
      { question: 'The morning temperature is -5°C. By noon it rises by 9°C, then in the afternoon it drops by 3°C. What is the afternoon temperature?', options: ['-1°C', '1°C', '4°C'], answer: 1 },
      { question: 'Class 6A has 40 students. The number of students who like Math is 3/8 of the class. How many students do not like Math?', options: ['15 students', '25 students', '30 students'], answer: 1 },
      { question: 'Mom buys 4 kg of rice at 18000 VND per kilogram and 2 kg of meat at 95000 VND per kilogram. How much money does Mom pay in all?', options: ['262000 VND', '190000 VND', '252000 VND'], answer: 0 },
    ],
  },
  7: {
    vi: [
      { question: 'Một chiếc áo giá 400000 đồng. Cửa hàng giảm giá 10%, sau đó giảm tiếp 10% trên giá đã giảm. Giá cuối cùng của chiếc áo là bao nhiêu?', options: ['324000 đồng', '320000 đồng', '360000 đồng'], answer: 0 },
      { question: 'Ba bạn chia nhau 120 viên bi theo tỉ lệ 1 : 2 : 3. Bạn thứ ba nhận được bao nhiêu viên bi?', options: ['20 viên', '40 viên', '60 viên'], answer: 2 },
      { question: 'Bạn An gửi tiết kiệm 50 triệu đồng với lãi suất 6% mỗi năm. Sau 2 năm, bạn An nhận được tất cả bao nhiêu tiền (gốc và lãi)?', options: ['53 triệu đồng', '56 triệu đồng', '6 triệu đồng'], answer: 1 },
    ],
    en: [
      { question: 'A shirt costs 400000 VND. The shop discounts it by 10%, then discounts another 10% on the reduced price. What is the final price?', options: ['324000 VND', '320000 VND', '360000 VND'], answer: 0 },
      { question: 'Three friends share 120 marbles in the ratio 1 : 2 : 3. How many marbles does the third friend receive?', options: ['20 marbles', '40 marbles', '60 marbles'], answer: 2 },
      { question: 'An saves 50 million VND at 6% interest per year. After 2 years, how much money does An receive in all (principal and interest)?', options: ['53 million VND', '56 million VND', '6 million VND'], answer: 1 },
    ],
  },
};
