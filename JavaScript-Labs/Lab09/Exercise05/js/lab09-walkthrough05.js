
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

/* Exercise 9.5 - Responding to load events
   Bước 2-3: nếu chạy trực tiếp ở đây, các <div> chưa được tạo nên getElementById trả về null
   và Console báo lỗi "Cannot read properties of null":
       var divToGet = document.getElementById("div1");
       alert(divToGet.innerHTML);
   Bước 4: đưa code vào sự kiện load để chạy sau khi DOM đã tải xong. */
window.addEventListener("load", function () {
    var divToGet = document.getElementById("div1");
    alert(divToGet.innerHTML);
});
