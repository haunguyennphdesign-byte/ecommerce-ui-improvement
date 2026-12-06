/* Exercise 9.2 - DOM family relations
   Bước 2-5 thực hiện trực tiếp trong Console của trình duyệt:
     document.getElementById("first")
     document.getElementById("first").firstChild                -> #text (khoảng trắng), không phải <h1>
     document.getElementById("first").firstChild.nextSibling    -> <h1 id="pageTitle">
     document.getElementById("first").parentNode                -> <div class="container">   */

// Bước 6: duyệt các nút con (childNodes) của <div id="stories">
var stories = document.getElementById("stories");
for (i = 0; i < stories.childNodes.length; i++) {
    console.log("child " + i + " =" + stories.childNodes[i] +
                " nodeType=" + stories.childNodes[i].nodeType);
}

// Bước 7: chỉ tô màu nền các nút không phải text (nodeType 1 = element; nodeType 3 = text)
for (i = 0; i < stories.childNodes.length; i++) {
    if (stories.childNodes[i].nodeType == 1) {
        stories.childNodes[i].style.backgroundColor = "#ffe9a8";
    }
}
