/* Exercise 10.2 - Basic selectors */

// Bước 2: chọn theo id và gán giá trị cho textarea
var msg = $('#msgArea');
msg.val("here is some new text");

// Bước 3: html() lấy/đặt nội dung HTML của phần tử.
// Lưu ý: #first là cả khối <div id="first"> (gồm tiêu đề + textarea). Nếu ghi $('#first').html("new Title")
// thì toàn bộ khối bị thay bằng một dòng chữ và textarea biến mất, nên các bước sau không còn tác dụng.
// Vì vậy ở đây đổi đúng tiêu đề trang (#pageTitle):
// $('#first').html("new Title");
$('#pageTitle').html("new Title");

// Bước 4: attr() lấy/đặt thuộc tính HTML
$('#msgArea').val("My class is " + $('#msgArea').attr("class"));

// Bước 5: chọn mọi <button> - không cần vòng lặp, jQuery tự áp dụng cho cả tập phần tử
var buttons = $('button');
buttons.css('background-color', 'red');

// Bước 6: một tập chỉ có 1 phần tử vẫn dùng css() như bình thường
var temp = $('body');
temp.css("background-color", "ivory");

// Bước 7: chọn theo class và gắn thêm class (method chaining)
$('.center-icons').addClass('selected');
