
const introScreen = document.getElementById("introScreen");
const counter = document.getElementById("counter");
const progressBar = document.getElementById("progressBar");

const introDuration = 2000;
const introStart = Date.now();

document.body.style.overflow = "hidden";

const introInterval = setInterval(() => {
    const elapsed = Date.now() - introStart;
    const progress = Math.min(Math.floor((elapsed / introDuration) * 100), 100);

    counter.textContent = progress;
    progressBar.style.width = progress + "%";

    if (progress >= 100) {
        clearInterval(introInterval);
        introScreen.classList.add("intro-hide");
        document.body.style.overflow = "auto";

        setTimeout(() => {
            introScreen.style.display = "none";
        }, 800);
    }
}, 30);


const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");

let cart = JSON.parse(localStorage.getItem("scshubCart")) || [];

function saveCart() {
    localStorage.setItem("scshubCart", JSON.stringify(cart));
}

function showToast(message) {
    toastText.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function openCartPanel() {
    cartSidebar.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCartPanel() {
    cartSidebar.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = introScreen.style.display === "none" ? "auto" : "hidden";
}

openCart.addEventListener("click", openCartPanel);
closeCart.addEventListener("click", closeCartPanel);
cartOverlay.addEventListener("click", closeCartPanel);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeCartPanel();
    }
});

document.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", () => {
        const id = Number(button.dataset.id);
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id,
                name,
                price,
                quantity: 1
            });
        }

        saveCart();
        renderCart();
        showToast(name + " added to your bag");
    });
});

function renderCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-bag-shopping"></i>
                <h3>Your bag is empty</h3>
                <p>Add a course to get started.</p>
            </div>
        `;
    }

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const itemElement = document.createElement("div");
        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>$${item.price} each</p>

                <div class="quantity-controls">
                    <button class="decrease" data-id="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button class="increase" data-id="${item.id}">+</button>
                </div>
            </div>

            <button class="remove-item" data-id="${item.id}">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        cartItems.appendChild(itemElement);
    });

    cartCount.textContent = count;
    cartTotal.textContent = "$" + total;

    document.querySelectorAll(".increase").forEach(button => {
        button.addEventListener("click", () => changeQuantity(Number(button.dataset.id), 1));
    });

    document.querySelectorAll(".decrease").forEach(button => {
        button.addEventListener("click", () => changeQuantity(Number(button.dataset.id), -1));
    });

    document.querySelectorAll(".remove-item").forEach(button => {
        button.addEventListener("click", () => removeItem(Number(button.dataset.id)));
    });
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();
    renderCart();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
    showToast("Course removed from bag");
}

document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Your bag is empty");
        return;
    }

    showToast("Checkout demo only");
});

renderCart();


const menuButton = document.getElementById("menuButton");
const navbar = document.getElementById("navbar");

menuButton.addEventListener("click", () => {
    navbar.classList.toggle("active");

    menuButton.innerHTML = navbar.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});


document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Your message has been received!");
    e.target.reset();
});


const revealElements = document.querySelectorAll(
    ".about-card, .course-card, .teacher-card, .section-heading, .learning-content, .contact-form"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => observer.observe(element));
