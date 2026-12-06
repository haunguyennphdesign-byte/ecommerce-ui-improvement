// define functions in this file

// Bước 8: biến toàn cục (global scope)
var boxClass = 'movingDiv';

/* Các phiên bản trước của hàm (bước 1-5), giữ lại để so sánh:
   function outputBox() {                       // bước 1: hàm tự in ra trang
      document.write("<div class='movingDiv' id='div1'>");
      document.write("This is div 1");
      document.write("</div>");
   }
   bước 4: hàm trả về chuỗi (return box) thay vì tự in
   bước 6: thêm tham số num                                               */

// Bước 6-8: hàm có tham số, trả về chuỗi HTML của một ô <div>
function outputBox(num) {
   // Bước 10: luôn khai báo biến bằng var. Nếu bỏ var, box trở thành biến toàn cục
   // và console.log(box) bên ngoài hàm sẽ chạy được -> dễ gây lỗi khó tìm.
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}
