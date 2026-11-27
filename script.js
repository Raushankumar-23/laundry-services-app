// Laundry Services Data

const services = [

    {
        id: 1,
        name: "Dry Cleaning",
        price: 200,
        icon: "👕"
    },

    {
        id: 2,
        name: "Wash & Fold",
        price: 140,
        icon: "🧺"
    },

    {
        id: 3,
        name: "Ironing",
        price: 30,
        icon: "👔"
    },

    {
        id: 4,
        name: "Stain Removal",
        price: 500,
        icon: "🫧"
    },

    {
        id: 5,
        name: "Leather & Suede Cleaning",
        price: 999,
        icon: "👜"
    },

    {
        id: 6,
        name: "Wedding Dress Cleaning",
        price: 2400,
        icon: "👗"
    },

    {
        id: 7,
        name: "Curtain Cleaning",
        price: 350,
        icon: "🪟"
    },

    {
        id: 8,
        name: "Shoe Cleaning",
        price: 250,
        icon: "👟"
    },

    {
        id: 9,
        name: "Blanket Cleaning",
        price: 300,
        icon: "🛏️"
    },

    {
        id: 10,
        name: "Express Laundry",
        price: 400,
        icon: "⚡"
    }

];


// Cart Array

const cart = [];


// DOM Elements

const serviceList = document.getElementById("serviceList");

const cartItems = document.getElementById("cartItems");

const totalAmount = document.getElementById("totalAmount");

const bookButton = document.getElementById("bookButton");


// Display Services

function renderServices() {

    serviceList.innerHTML = services.map(service => {

        const added = cart.some(
            item => item.id === service.id
        );

        return `

        <div class="service-row">

            <div>

                <span>${service.icon}</span>

                <strong>${service.name}</strong>

                <span class="price">
                    ₹${service.price.toFixed(2)}
                </span>

            </div>

            <div class="actions">

                ${
                    added

                    ? `
                    <button
                        class="small-btn remove"
                        data-action="remove"
                        data-id="${service.id}"
                    >
                        Remove Item ⊖
                    </button>
                    `

                    : `
                    <button
                        class="small-btn add"
                        data-action="add"
                        data-id="${service.id}"
                    >
                        Add Item ⊕
                    </button>
                    `
                }

            </div>

        </div>

        `;

    }).join("");

}


// Display Cart

function renderCart() {

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty">

                <span>ⓘ</span>

                <b>No Items Added</b>

                <small>
                    Add items to the cart from the services bar
                </small>

            </div>

        `;

    }

    else {

        cartItems.innerHTML = cart.map((service, index) => {

            return `

                <div class="cart-line">

                    <span>${index + 1}</span>

                    <span>${service.name}</span>

                    <b>₹${service.price.toFixed(2)}</b>

                </div>

            `;

        }).join("");

    }


    // Calculate Total

    const total = cart.reduce((sum, service) => {

        return sum + service.price;

    }, 0);


    totalAmount.textContent = `₹${total.toFixed(2)}`;


    // Enable / Disable Booking Button

    bookButton.disabled = cart.length === 0;

}


// Add and Remove Items

serviceList.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    const service = services.find(item => item.id === id);


    // Add Item

    if (
        button.dataset.action === "add" &&
        !cart.some(item => item.id === id)
    ) {

        cart.push(service);

    }


    // Remove Item

    if (button.dataset.action === "remove") {

        const index = cart.findIndex(
            item => item.id === id
        );

        if (index !== -1) {

            cart.splice(index, 1);

        }

    }


    renderServices();

    renderCart();

});


// Booking Form

document.getElementById("bookingForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const message = document.getElementById("bookingMessage");


        if (cart.length === 0) {

            message.textContent =
                "Please add at least one service.";

            return;

        }


        // Customer Details

        const name = document.getElementById("fullName").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();


        // Order Details

        const details = cart.map(service => {

            return `${service.name} - ₹${service.price}`;

        }).join(", ");


        // Calculate Total

        const total = cart.reduce((sum, service) => {

            return sum + service.price;

        }, 0);


        // EmailJS Credentials

        const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

        const SERVICE_ID = "YOUR_SERVICE_ID";

        const TEMPLATE_ID = "YOUR_TEMPLATE_ID";


        // Send Email Using EmailJS

        if (
            window.emailjs &&
            PUBLIC_KEY !== "YOUR_PUBLIC_KEY"
        ) {

            try {

                emailjs.init({
                    publicKey: PUBLIC_KEY
                });


                await emailjs.send(

                    SERVICE_ID,

                    TEMPLATE_ID,

                    {

                        customer_name: name,

                        customer_email: email,

                        phone_number: phone,

                        order_details: details,

                        total_amount: `₹${total.toFixed(2)}`

                    }

                );


                message.textContent =
                    "✓ Thank you! Confirmation email sent successfully.";

            }

            catch(error) {

                console.error(error);

                message.textContent =
                    "Booking received, but email could not be sent. Check EmailJS settings.";

            }

        }

        else {

            message.textContent =
                "✓ Thank you for booking! We will get back to you soon. Connect EmailJS to send an email.";

        }


        // Reset Form and Cart

        event.target.reset();

        cart.length = 0;

        renderServices();

        renderCart();

    }

);


// Newsletter Subscription

document.getElementById("newsletterForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        document.getElementById("newsletterMessage").textContent =
            "Thank you for subscribing!";

        event.target.reset();

    }
);


// Mobile Navbar

document.getElementById("menuToggle").addEventListener(
    "click",
    function() {

        document.getElementById("navLinks").classList.toggle("open");

    }
);


// Close Mobile Navbar After Clicking Link

document.querySelectorAll("#navLinks a").forEach(link => {

    link.addEventListener("click", function() {

        document.getElementById("navLinks").classList.remove("open");

    });

});


// Initial Rendering

renderServices();

renderCart();