/* Exercise 10.10 - jqXHR handling: xử lý lỗi và trạng thái chờ khi gọi web service */

var CITIES_URL = "https://www.randyconnolly.com/funwebdev/services/travel/cities.php";
var CITIES_BACKUP = "../data/cities-sample.json";   // dữ liệu mẫu dự phòng (mở rộng, không có trong đề)

$(function () {
    $('.animLoading').hide();

    $("#consume").click(function () {
        $('.animLoading').show();
        $("#results ul").empty();
        var url = CITIES_URL;

        $.get({ url: url, dataType: "json" })
            // done sẽ chạy đầu tiên khi yêu cầu thành công
            .done(function (data) {
                $.each(data, function (index, value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
            })
            // nếu có lỗi thì chạy fail (trước always)
            .fail(function (xhr, status, error) {
                alert("failed loading data - status=" + status +
                      " error=" + error);
                // Mở rộng: sau khi báo lỗi, hiển thị dữ liệu mẫu cục bộ để trang vẫn dùng được
                $.getJSON(CITIES_BACKUP, function (data) {
                    $.each(data, function (index, value) {
                        $('<li/>').html(value.name + " (dữ liệu mẫu)").appendTo("div#results ul");
                    });
                });
            })
            // always luôn chạy sau cùng: ẩn ảnh đang tải
            .always(function (data) {
                $('.animLoading').fadeOut("slow");
            });
    });
});
