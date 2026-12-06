
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

/* Exercise 9.6 - Debugging events
   Bước 2-6 (Chrome DevTools): tab Sources -> mở file này -> bấm vào số dòng bên trái lệnh alert()
   để đặt breakpoint, rồi rê chuột vào một ô để dừng và xem biến e, e.target trong Scope/Watch. */

// Bước 7: gắn sự kiện mouseover cho mọi phần tử có class "movingDiv"
window.addEventListener("load", function () {
    var divs = document.querySelectorAll(".movingDiv");
    for (i = 0; i < divs.length; i++) {
        divs[i].addEventListener("mouseover", function (e) {
            alert("triggered by " + e.target.id);
        });
    }
});
