/* Exercise 8.7 - Arrays: tạo, thêm phần tử, duyệt mảng và dựng bảng lịch tháng */

// Bước 2: tạo mảng các ngày Thứ Hai - Thứ Sáu
var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
//document.write(daysOfWeek + "<br>");

// Bước 3: thêm Saturday vào cuối mảng
daysOfWeek.push("Sat");
//document.write(daysOfWeek + "<br/>");

// Bước 4: thêm Sunday vào đầu mảng
daysOfWeek.unshift("Sun");
//document.write(daysOfWeek + "<br/>");   // bước 5: đã comment lại

// Bước 6-7: duyệt mảng để in hàng tiêu đề; tên dài hơn 3 ký tự được in nghiêng (<em>)
document.write("<table border=1>");
document.write("<tr>");
for (var i = 0; i < daysOfWeek.length; i++) {
    var day;
    if (daysOfWeek[i].length < 4)
        day = daysOfWeek[i];
    else
        day = "<em>" + daysOfWeek[i] + "</em>";
    document.write("<th>" + day + "</th>");
}
document.write("</tr>");

// Bước 8: in các ngày 1..30, giả sử tháng bắt đầu vào Chủ Nhật (ngày 1 nằm dưới cột Sun)
var daysInMonth = 30;
var dayNumber = 1;
while (dayNumber <= daysInMonth) {
    document.write("<tr>");
    for (var col = 0; col < daysOfWeek.length; col++) {
        if (dayNumber <= daysInMonth)
            document.write("<td>" + dayNumber + "</td>");
        else
            document.write("<td></td>");      // ô trống ở tuần cuối
        dayNumber++;
    }
    document.write("</tr>");
}
document.write("</table>");
