// ===== Lọc sản phẩm theo danh mục =====
const tabs = document.querySelectorAll(".tab");
const products = document.querySelectorAll(".product");

function filterProducts(category) {
  products.forEach(function (product) {
    const match = category === "all" || product.dataset.category === category;
    product.style.visibility = match ? "visible" : "hidden";
  });
}

tabs.forEach(function (tab) {
  tab.addEventListener("click", function (e) {
    e.preventDefault();
    filterProducts(tab.dataset.filter);
  });
});

// Nút VIEW ALL -> hiện tất cả sản phẩm
document.querySelector(".btn-view").addEventListener("click", function (e) {
  e.preventDefault();
  filterProducts("all");
});

// ===== Thêm vào giỏ hàng =====
let cart = [];

document.querySelectorAll(".btn-cart").forEach(function (btn) {
  btn.addEventListener("click", function () {
    cart.push(btn.dataset.name);
    alert("Đã thêm \"" + btn.dataset.name + "\" vào giỏ hàng! (Tổng: " + cart.length + ")");
  });
});
