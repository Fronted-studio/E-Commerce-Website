// ========================================
// MOBILE MENU
// ========================================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navMenu.classList.contains("show")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});


// ========================================
// SEARCH
// ========================================

const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", () => {

    searchPanel.classList.add("show");

    searchInput.focus();

});

closeSearch.addEventListener("click", () => {

    searchPanel.classList.remove("show");

});


// ========================================
// LIVE SEARCH
// ========================================

searchInput.addEventListener("input", () => {

    const value =
        searchInput.value.toLowerCase().trim();

    const products =
        document.querySelectorAll(".product-card");

    products.forEach(product => {

        const name =
            product.dataset.name.toLowerCase();

        const brand =
            product.querySelector(".brand")
                .textContent
                .toLowerCase();

        if (
            name.includes(value) ||
            brand.includes(value)
        ) {

            product.style.display = "";

        } else {

            product.style.display = "none";

        }

    });

});


// ========================================
// PRODUCT FILTER
// ========================================

const filterButtons =
    document.querySelectorAll(".filter");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter =
            button.dataset.filter;

        const products =
            document.querySelectorAll(".product-card");

        products.forEach(product => {

            if (
                filter === "all" ||
                product.dataset.category === filter
            ) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

});


// ========================================
// WISHLIST
// ========================================

let wishlistCount = 0;

const wishlistCounter =
    document.getElementById("wishlistCount");

document.querySelectorAll(".wishlist")
    .forEach(button => {

        button.addEventListener("click", () => {

            const icon =
                button.querySelector("i");

            if (
                icon.classList.contains("fa-regular")
            ) {

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");

                button.classList.add("liked");

                wishlistCount++;

            } else {

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");

                button.classList.remove("liked");

                wishlistCount--;

            }

            wishlistCounter.textContent =
                wishlistCount;

        });

    });


// ========================================
// CART
// ========================================

let cart = [];

const cartBtn =
    document.getElementById("cartBtn");

const cartDrawer =
    document.getElementById("cartDrawer");

const closeCart =
    document.getElementById("closeCart");

const overlay =
    document.getElementById("overlay");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");


function openCart() {

    cartDrawer.classList.add("show");

    overlay.classList.add("show");

}


function closeCartDrawer() {

    cartDrawer.classList.remove("show");

    overlay.classList.remove("show");

}


cartBtn.addEventListener("click", openCart);

closeCart.addEventListener(
    "click",
    closeCartDrawer
);

overlay.addEventListener(
    "click",
    closeCartDrawer
);


// ========================================
// ADD TO CART
// ========================================

document.querySelectorAll(".add-cart")
    .forEach(button => {

        button.addEventListener("click", () => {

            const product =
                button.closest(".product-card");

            const name =
                product.dataset.name;

            const price =
                Number(product.dataset.price);

            const image =
                product.querySelector("img").src;

            const existing =
                cart.find(item =>
                    item.name === name
                );

            if (existing) {

                existing.quantity++;

            } else {

                cart.push({
                    name,
                    price,
                    image,
                    quantity: 1
                });

            }

            updateCart();

            openCart();

        });

    });


// ========================================
// UPDATE CART
// ========================================

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">

                <i class="fa-solid fa-bag-shopping"></i>

                <h3>Your bag is empty</h3>

                <p>
                    Add something beautiful to your bag.
                </p>

            </div>
        `;

    }


    cart.forEach((item, index) => {

        total +=
            item.price * item.quantity;

        count += item.quantity;


        const element =
            document.createElement("div");

        element.className = "cart-item";

        element.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>
                    $${item.price}
                </p>

                <div class="cart-controls">

                    <button
                        onclick="changeQuantity(${index}, -1)"
                    >
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="changeQuantity(${index}, 1)"
                    >
                        +
                    </button>

                    <button
                        class="remove"
                        onclick="removeItem(${index})"
                    >
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            </div>

        `;

        cartItems.appendChild(element);

    });


    cartCount.textContent = count;

    cartTotal.textContent =
        "$" + total.toFixed(2);

}


// ========================================
// CHANGE QUANTITY
// ========================================

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


// ========================================
// REMOVE ITEM
// ========================================

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// ========================================
// QUICK VIEW
// ========================================

const quickModal =
    document.getElementById("quickModal");

const closeModal =
    document.getElementById("closeModal");

const modalImage =
    document.getElementById("modalImage");

const modalTitle =
    document.getElementById("modalTitle");

const modalBrand =
    document.getElementById("modalBrand");

const modalPrice =
    document.getElementById("modalPrice");

const modalAdd =
    document.getElementById("modalAdd");

let selectedProduct = null;


document.querySelectorAll(".quick-view")
    .forEach(button => {

        button.addEventListener("click", () => {

            const product =
                button.closest(".product-card");

            selectedProduct = product;

            modalImage.src =
                product.querySelector("img").src;

            modalTitle.textContent =
                product.dataset.name;

            modalPrice.textContent =
                "$" + product.dataset.price;

            modalBrand.textContent =
                product.querySelector(".brand")
                    .textContent;

            quickModal.classList.add("show");

        });

    });


closeModal.addEventListener("click", () => {

    quickModal.classList.remove("show");

});


quickModal.addEventListener("click", event => {

    if (event.target === quickModal) {

        quickModal.classList.remove("show");

    }

});


// ========================================
// MODAL ADD TO CART
// ========================================

modalAdd.addEventListener("click", () => {

    if (!selectedProduct) return;

    const name =
        selectedProduct.dataset.name;

    const price =
        Number(selectedProduct.dataset.price);

    const image =
        selectedProduct.querySelector("img").src;


    const existing =
        cart.find(item =>
            item.name === name
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            name,
            price,
            image,
            quantity: 1
        });

    }


    updateCart();

    quickModal.classList.remove("show");

    openCart();

});


// ========================================
// COUNTDOWN
// ========================================

let saleTime =
    (5 * 24 * 60 * 60) +
    (12 * 60 * 60) +
    (30 * 60);


function updateTimer() {

    const days =
        Math.floor(
            saleTime / (24 * 60 * 60)
        );

    const hours =
        Math.floor(
            (saleTime % (24 * 60 * 60))
            / (60 * 60)
        );

    const minutes =
        Math.floor(
            (saleTime % (60 * 60))
            / 60
        );

    const seconds =
        saleTime % 60;


    document.getElementById("days")
        .textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours")
        .textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes")
        .textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds")
        .textContent =
        String(seconds).padStart(2, "0");


    if (saleTime > 0) {

        saleTime--;

    }

}


setInterval(updateTimer, 1000);

updateTimer();


// ========================================
// NEWSLETTER
// ========================================

const newsletterForm =
    document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", event => {

    event.preventDefault();

    alert(
        "Thank you! You are now subscribed to LUXORA."
    );

    newsletterForm.reset();

});


// ========================================
// MOBILE NAV CLOSE
// ========================================

document.querySelectorAll("#navMenu a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            const icon =
                menuBtn.querySelector("i");

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        });

    });