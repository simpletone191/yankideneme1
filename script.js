let cart = JSON.parse(localStorage.getItem("cart")) || 0;
updateCart();

function addToCart() {
  cart++;
  localStorage.setItem("cart", cart);
  updateCart();
  alert("Ürün sepete eklendi!");
}

function updateCart() {
  document.querySelectorAll("#cart-count").forEach(el => {
    el.textContent = cart;
  });
}
