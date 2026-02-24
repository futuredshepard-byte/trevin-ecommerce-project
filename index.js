document.addEventListener("DOMContentLoaded", function () {

  const shopNowBtn = document.getElementById("hero-btn");
  const searchInput = document.getElementById("searchInput");
  const searchIcon = document.getElementById("searchIcon");
  const openCartBtn = document.getElementById("cartIcon");

  let cart = JSON.parse(localStorage.getItem('cart')) || [];

 
  const slides = document.querySelectorAll('.slide');
  if (slides.length > 0) {
    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 4000);
  }

  if (openCartBtn) {
    openCartBtn.addEventListener("click", () => {
      window.location.href = "cart.html";
    });
  }

  if (shopNowBtn) {
    shopNowBtn.addEventListener("click", () => {
      window.location.href = "product.html";
    });
  }

  if (searchIcon && searchInput) {
    searchIcon.addEventListener("click", function () {
      searchInput.classList.toggle("close");
      searchInput.classList.toggle("active");
    });
  }

  function searchText() {
    const searchInput = document.getElementById("searchInput").value.toLowerCase();
    if (searchInput === "") {
      alert("please enter a search term.");
      return;
    } else if (window.find) {
      window.find(searchInput, false, false, true, false, false, false);
    } else {
      alert("Your browser does not support this search functionality.");
    }
  }

});