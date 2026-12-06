/* Exercise 10.4 - jQuery listeners */

/* Bước 2: phương thức rút gọn click()
$(".panel").click(function() {
    $("#message").html("You clicked in the panel");
});
   Bước 3: on() dùng được cho mọi sự kiện
$(".panel").on("click", function() { ... });                                          */

// Bước 4-5: $(function () {...}) là cách viết tắt của sự kiện "document ready"
$(function () {
    // chaining handlers: gắn nhiều sự kiện liên tiếp cho cùng một phần tử
    $(".panel")
        .on("mousemove", function (e) {
            $("#message").html("x=" + e.pageX + " y=" + e.pageY);
        })
        .on("mouseleave", function (e) {
            $("#message").html("goodbye!");
        })
        .on("click", function () {
            $("#message").html("stopped move reporting");
            $(".panel").off("mousemove");       // gỡ sự kiện mousemove
        });
});
