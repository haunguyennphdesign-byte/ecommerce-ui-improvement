/* Exercise 10.9 - GET requests: lấy danh sách thành phố từ web service (JSON) */

// Địa chỉ web service của đề (dùng https để không bị chặn "mixed content" khi trang chạy trên GitHub Pages)
var CITIES_URL = "https://www.randyconnolly.com/funwebdev/services/travel/cities.php";
// Dữ liệu mẫu cục bộ, chỉ dùng khi web service không phản hồi (xem phần .fail bên dưới)
var CITIES_BACKUP = "../data/cities-sample.json";

$(function () {
    $("#consume").click(function () {
        // Bước 5: tạo sẵn <ul> rồi thêm từng <li> bằng $.each()
        $("#results").html("<ul></ul>");

        /* Bước 3 (phiên bản đầu): nối chuỗi bằng vòng for
           $.get(url, function (data, status) {
               var list = "";
               for (var i = 0; i < data.length; i++) { list += data[i].name + "<br>"; }
               $("#results").html(list);
           });                                                                           */

        $.get(CITIES_URL, function (data, status) {
            // Bước 4: chỉ xử lý khi yêu cầu thành công
            if (status == "success") {
                $.each(data, function (index, value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
            }
        }, "json")
        // Mở rộng (không có trong đề): nếu web service không phản hồi thì hiển thị dữ liệu mẫu cục bộ
        .fail(function () {
            $.getJSON(CITIES_BACKUP, function (data) {
                $("#results").prepend("<p><em>Web service không phản hồi - đang hiển thị dữ liệu mẫu dự phòng.</em></p>");
                $.each(data, function (index, value) {
                    $('<li/>').html(value.name).appendTo("div#results ul");
                });
            });
        });
    });
});
