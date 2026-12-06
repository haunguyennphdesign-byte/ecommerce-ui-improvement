/* Exercise 10.5 - Inserting DOM elements */
$(function () {
    // create a new DOM element
    var img = $('<img src="../images/art/thumbs/13030.jpg" >');

    // and now add the new element relative to the panel
    var panel = $('.panel');

    // Bước 2: panel.after(img);          - chèn ngay SAU panel (cùng cấp)
    // Bước 3: panel.before(img);         - chèn ngay TRƯỚC panel (cùng cấp)
    // Bước 4: panel.append(img);         - chèn vào CUỐI bên trong panel
    // Bước 5: panel.prepend(img);        - chèn vào ĐẦU bên trong panel
    // Bước 6: img.appendTo(panel);       - tương đương bước 4 (đảo chủ ngữ)
    // Bước 7: img.prependTo(panel);      - tương đương bước 5
    // Bước 8 (đang dùng): tương đương bước 3
    img.insertBefore(panel);
});
