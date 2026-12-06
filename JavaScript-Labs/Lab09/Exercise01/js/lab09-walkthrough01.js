/* Exercise 9.1 - Basic DOM selection */

/* Step 2 */
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

/* Step 3-4 */
var title = document.getElementById("pageTitle");
title.innerHTML = "New Title";
document.getElementById("pageTitle").innerHTML = "Even newer title";   // không cần biến tạm

/* Step 5-6: innerHTML trả về cả thẻ HTML, innerText chỉ trả về chữ */
msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

/* Step 7: đọc giá trị thuộc tính */
msg.value = "My class is " + msg.getAttribute("class");

/* Step 8: chọn theo tên thẻ (trả về danh sách phần tử) */
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

/* Step 9: gom nội dung mọi thẻ <span> vào textarea */
elem = document.getElementsByTagName("span");
for (i = 0; i < elem.length; i++) {
    document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}

/* Step 10: chọn theo class */
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (i = 0; i < counts.length; i++) {
    document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}

/* Step 11: querySelector - chỉ trả về phần tử đầu tiên khớp bộ chọn CSS */
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;

/* Step 12: querySelectorAll - trả về tất cả phần tử khớp */
ps = document.querySelectorAll("#first p");
for (i = 0; i < ps.length; i++) {
    document.getElementById("msgArea").value += ps[i].innerHTML + "\n";
}

/* Step 13: đổi class của textarea thành "hidden" (ẩn phần tử) */
document.getElementById("msgArea").setAttribute("class", "hidden");

/* Step 14: đổi kiểu hiển thị (CSS) bằng thuộc tính style */
document.getElementById("features").style.backgroundColor = "green";
