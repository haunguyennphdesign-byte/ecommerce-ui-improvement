/* Exercise 9.7 - Working with forms: đổi màu nền ô nhập khi nhận/mất focus */

// Bước 2: một hàm xử lý chung cho cả hai sự kiện focus và blur
function setBackground(e) {
    if (e.type == "focus") {
        e.target.style.backgroundColor = "#FFE393";
    }
    else if (e.type == "blur") {
        e.target.style.backgroundColor = "white";
    }
}

// Bước 3: gắn hàm vào các ô nhập sau khi trang đã tải xong
window.addEventListener("load", function () {
    var cssSelector = "input[type=text],input[type=password]";
    var fields = document.querySelectorAll(cssSelector);

    for (i = 0; i < fields.length; i++) {
        fields[i].addEventListener("focus", setBackground);
        fields[i].addEventListener("blur", setBackground);
    }
});
