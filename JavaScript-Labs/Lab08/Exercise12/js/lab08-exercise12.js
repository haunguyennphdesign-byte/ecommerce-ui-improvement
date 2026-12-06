/* Exercise 8.12 (bổ sung) - Dùng hàm JavaScript để sinh HTML từ dữ liệu trong travel-data.js
   travel-data.js cung cấp 3 biến toàn cục: continents, countries, posts. */

// Danh sách châu lục -> các <li> của panel "Continents"
function outputContinents() {
    for (var i = 0; i < continents.length; i++) {
        document.write('<li class="list-group-item"><a href="#">' + continents[i] + '</a></li>');
    }
}

// Danh sách quốc gia; quốc gia đang chọn (activeName) hiển thị dạng active, không có liên kết
function outputCountries(activeName) {
    for (var i = 0; i < countries.length; i++) {
        if (countries[i] == activeName) {
            document.write('<li class="list-group-item active">' + countries[i] + '</li>');
        } else {
            document.write('<li class="list-group-item"><a href="#">' + countries[i] + '</a></li>');
        }
    }
}

// Một bài đăng -> một hàng (row) tóm tắt; nhận vào một đối tượng post
function outputPostRow(post) {
    var html = '<div class="row">';
    html += '<div class="col-md-2">';
    html += '<a href="post.php?id=' + post.id + '"><img src="../images/travel/' + post.thumb + '" alt="' + post.title + '" class="img-thumbnail"/></a>';
    html += '</div>';
    html += '<div class="col-md-10">';
    html += '<h2>' + post.title + '</h2>';
    html += '<div class="details">Posted by ' + post.user;
    html += '<span class="pull-right">' + post.postdate + '</span></div>';
    html += '<p class="excerpt">' + post.excerpt + '</p>';
    html += '<p><a href="post.php?id=' + post.id + '" class="btn btn-primary btn-sm">Read more</a></p>';
    html += '</div></div><hr/>';
    return html;
}

function outputPosts() {
    for (var i = 0; i < posts.length; i++) {
        document.write(outputPostRow(posts[i]));
    }
}

// Phân trang: trang hiện tại (current) trên tổng số trang (total)
function outputPagination(current, total) {
    document.write('<li><a href="#">&laquo;</a></li>');
    for (var p = 1; p <= total; p++) {
        if (p == current) {
            document.write('<li class="active"><a href="#">' + p + '</a></li>');
        } else {
            document.write('<li><a href="#">' + p + '</a></li>');
        }
    }
    document.write('<li><a href="#">&raquo;</a></li>');
}
