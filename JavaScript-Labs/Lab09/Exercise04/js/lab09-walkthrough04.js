/* Exercise 9.4 - Simple event handling */

var btn = document.getElementById("testButton");

// Bước 2 (phiên bản đầu): function simpleHandler(event) { alert("button was clicked"); }
// Bước 5: nút bật/tắt nội dung
// Bước 6: dùng CSS transition + setTimeout để ẩn/hiện mượt hơn
function simpleHandler(event) {
    var content = document.getElementById("content");
    if (btn.innerHTML == "Hide") {
        btn.innerHTML = "Show";
        content.className = "makeItDisappear";
        // đổi display sau 1000 ms (đợi hiệu ứng mờ dần xong)
        setTimeout(function () {
            content.style.display = "none";
        }, 1000);
    }
    else {
        btn.innerHTML = "Hide";
        content.style.display = "block";

        // đổi class sau 500 ms
        setTimeout(function () {
            content.className = "makeItNormal";
        }, 500);
    }
}

btn.addEventListener("click", simpleHandler);

var img = document.getElementById("mainImage");

/* Bước 3: đổi style của ảnh khi rê chuột vào */
img.addEventListener("mouseover", function (event) {
    img.className = "makeItGray";
});

/* Bước 4: bỏ style khi chuột rời khỏi ảnh */
img.addEventListener("mouseout", function (event) {
    img.className = "makeItNormal";
});
