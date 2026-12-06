/* main.js – tương tác cho trang chủ JavaScript-Labs
   Dùng JavaScript thuần: đối tượng (Lab 08), DOM và sự kiện (Lab 09). */

// ------------------------------------------------------------------ menu trên điện thoại
var navToggle = document.getElementById("navToggle");
var siteNav = document.getElementById("siteNav");
navToggle.addEventListener("click", function () {
    var open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
});
siteNav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    }
});

// ------------------------------------------------------------------ tab "Kiến thức đã học"
var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));

function selectTab(tab) {
    tabs.forEach(function (t) {
        var selected = (t === tab);
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.tabIndex = selected ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
    tab.focus();
}

tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () { selectTab(tab); });
    tab.addEventListener("keydown", function (e) {        // điều hướng bằng phím mũi tên
        if (e.key === "ArrowRight") { selectTab(tabs[(index + 1) % tabs.length]); }
        if (e.key === "ArrowLeft") { selectTab(tabs[(index + tabs.length - 1) % tabs.length]); }
    });
});

// ------------------------------------------------------------------ giỏ hàng demo
function Product(id, name, price) {          // constructor function như Exercise 8.10
    this.id = id;
    this.name = name;
    this.price = price;
}

var products = [
    new Product(1, "Tai nghe không dây", 450000),
    new Product(2, "Bàn phím cơ", 890000),
    new Product(3, "Chuột công thái học", 320000)
];

var cart = {};            // { idSảnPhẩm: sốLượng }
var discount = 0;         // 0.1 khi áp dụng mã UEH10

function formatVND(n) {
    return Math.round(n).toLocaleString("vi-VN") + " ₫";
}

function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) { return products[i]; }
    }
    return null;
}

function cartSubtotal() {
    var sum = 0;
    for (var id in cart) { sum += findProduct(Number(id)).price * cart[id]; }
    return sum;
}

function renderProducts() {
    var list = document.getElementById("productList");
    products.forEach(function (p) {
        var row = document.createElement("div");
        row.className = "product";
        row.innerHTML = '<div><div class="name"></div><div class="price"></div></div>';
        row.querySelector(".name").textContent = p.name;
        row.querySelector(".price").textContent = formatVND(p.price);
        var btn = document.createElement("button");
        btn.className = "btn small";
        btn.type = "button";
        btn.textContent = "Thêm vào giỏ";
        btn.setAttribute("data-add", p.id);
        row.appendChild(btn);
        list.appendChild(row);
    });
}

function renderCart() {
    var box = document.getElementById("cartLines");
    box.innerHTML = "";
    var ids = Object.keys(cart);
    if (ids.length === 0) {
        var empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent = "Chưa có sản phẩm. Chọn “Thêm vào giỏ” ở bên trái.";
        box.appendChild(empty);
    }
    ids.forEach(function (id) {
        var p = findProduct(Number(id));
        var line = document.createElement("div");
        line.className = "cart-line";
        line.innerHTML =
            '<span class="n"></span>' +
            '<span class="qty"><button type="button" data-dec="' + id + '" aria-label="Giảm số lượng">−</button>' +
            '<span>' + cart[id] + '</span>' +
            '<button type="button" data-inc="' + id + '" aria-label="Tăng số lượng">+</button></span>' +
            '<span class="sum">' + formatVND(p.price * cart[id]) + '</span>';
        line.querySelector(".n").textContent = p.name;
        box.appendChild(line);
    });
    var total = cartSubtotal() * (1 - discount);
    document.getElementById("cartTotal").textContent = formatVND(total);
}

document.getElementById("productList").addEventListener("click", function (e) {
    var id = e.target.getAttribute("data-add");
    if (id) {
        cart[id] = (cart[id] || 0) + 1;
        renderCart();
    }
});

document.getElementById("cartLines").addEventListener("click", function (e) {
    var inc = e.target.getAttribute("data-inc");
    var dec = e.target.getAttribute("data-dec");
    if (inc) { cart[inc]++; }
    if (dec) {
        cart[dec]--;
        if (cart[dec] <= 0) { delete cart[dec]; }        // xoá sản phẩm khi số lượng về 0
    }
    if (inc || dec) { renderCart(); }
});

// kiểm tra ô mã giảm giá (giống Exercise 9.8: không cho để trống)
document.getElementById("couponForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = document.getElementById("couponInput");
    var msg = document.getElementById("couponMsg");
    var code = input.value.trim().toUpperCase();
    input.classList.remove("invalid");
    msg.className = "msg";

    if (code === "") {
        input.classList.add("invalid");
        msg.className = "msg error";
        msg.textContent = "Vui lòng nhập mã giảm giá.";
        return;
    }
    if (code === "UEH10") {
        discount = 0.1;
        msg.className = "msg ok";
        msg.textContent = "Đã áp dụng mã UEH10: giảm 10%.";
    } else {
        discount = 0;
        input.classList.add("invalid");
        msg.className = "msg error";
        msg.textContent = "Mã “" + input.value.trim() + "” không hợp lệ. Thử mã UEH10.";
    }
    renderCart();
});

renderProducts();
renderCart();
