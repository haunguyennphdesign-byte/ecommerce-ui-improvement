/* Exercise 10.3 - Advanced selectors */

// Bước 2: chọn mọi ô mật khẩu (bước 3: đã comment lại)
// $(':password').css('background-color', 'yellow');

// Bước 4: chọn các phần tử con thứ 4, 8, 12... của <form>
$('form :nth-child(4n)').css('background-color', 'yellow');

// Bước 5: chọn các <label> có chứa chữ "word" và đổi màu chữ
$('label:contains("word")').css("color", "black");
