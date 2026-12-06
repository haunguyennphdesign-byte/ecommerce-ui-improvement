/* Exercise 10.8 - Complex animations */
$(function () {
    /* Bước 2: animate một thuộc tính CSS
       $("#box").animate({left: '495px'});
       Bước 3: animate cùng lúc 3 thuộc tính (left, opacity, height)                 */

    // Bước 4: chuỗi 3 hoạt ảnh, mỗi hoạt ảnh chạy sau khi hoạt ảnh trước kết thúc
    $("button").click(function () {
        $("#box")
            .animate({
                left: '495px',
                opacity: '1',
                height: '50px'
            })
            .animate({ top: '400px', opacity: '0.2' })
            .animate({ height: '200px' }, 2000);
    });
});
