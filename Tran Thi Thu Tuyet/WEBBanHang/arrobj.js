var woment = [
    { id: 1, name: "Quần jean nữ", code: "KO0002", price: "269.000", oldPrice: "370.000", image: "Anhnu1.jpg" },
    { id: 2, name: "Áo khoác nữ",  code: "VN0002", price: "249.000", oldPrice: "369.000", image: "Anhnu2.jpg" },
    { id: 3, name: "Áo phông nữ",  code: "US0002", price: "159.000", oldPrice: "390.000", image: "Anhnu3.jpg" }
];

var man = [
    { id: 1, name: "The Cosmo (Đen) Quần short khaki", code: "TC1025011BA",  price: "250.000", image: "Anhnam1.jpg" },
    { id: 2, name: "Quần baggy đen sang trọng QQ",     code: "TC1025011BA",  price: "398.000", image: "Anhnam2.jpg" },
    { id: 3, name: "The Cosmo (Đen) Quần short khaki", code: "TC1025011BA",  price: "300.000", image: "Anhnam3.jpg" },
    { id: 4, name: "The Cosmo (Đen) Quần short khaki", code: "TC1025011BA",  price: "300.000", image: "Anhnam4.jpg" }
];

function showWomen() {
    var demo = '';
    for (let i = 0; i < woment.length; i++) {
        demo += '<div class="col-12 col-md-4 mb-4">';
        demo += '<div class="card h-100">';
        demo += '<img src="' + woment[i].image + '" class="card-img-top" alt="' + woment[i].name + '">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + woment[i].name + ' - ' + woment[i].code + '</h5>';
        demo += '<p class="card-text">' + woment[i].price + ' vnđ';
        demo += '<span class="gia-cu">' + woment[i].oldPrice + ' vnđ</span></p>';
        demo += '<button class="btn btn-danger" onclick="order()">Đặt Mua</button>';
        demo += '</div></div></div>';
    }
    document.getElementById("woment").innerHTML = demo;
}

function showMen() {
    var demo = '';
    for (let i = 0; i < man.length; i++) {
        demo += '<div class="col-12 col-sm-6 col-md-3 mb-4">';
        demo += '<div class="card">';
        demo += '<img src="' + man[i].image + '" class="card-img-top" alt="' + man[i].name + '">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">' + man[i].name + '</h5>';
        demo += '<p class="card-text">' + man[i].price + '</p>';
        demo += '<button class="btn btn-primary" onclick="order()">Đặt mua</button>';
        demo += '</div></div></div>';
    }
    document.getElementById("men").innerHTML = demo;
}

function listProducts() {
    showWomen();
    showMen();
}

function order() {
    alert("Thank you for your order");
}