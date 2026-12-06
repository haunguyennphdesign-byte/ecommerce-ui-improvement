/* Exercise 8.5 - hello.js (đã chuyển vào thư mục js/)

   Thử nghiệm lỗi cú pháp (bước 4): khi cố tình viết sai tên đối tượng
       doccumment.write("this text was written from JS");
   trang không hiện chữ và Console báo "doccumment is not defined".
   Sau khi sửa lại đúng chính tả "document" (bước 7) thì chạy bình thường như bên dưới. */
document.write("this text was written from JS");
var count = 1;
document.write(" Count = " + count);

count++;
var output = "<br>Count = " + count;
document.write(output);

/* Các lệnh thử trong Console (bước 9-12):
     count            -> 2
     output           -> "<br>Count = 2"
     var temp = count * 7;  -> undefined
     temp             -> 14                                                   */
