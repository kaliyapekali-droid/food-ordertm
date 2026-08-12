/* =====================================================
   FOODIE - COMPLETE WEBSITE SCRIPT
   Cart + Order + Success + Track Order + Admin
===================================================== */


/* =====================================================
   COMMON HELPERS
===================================================== */

function getCart() {

    try {
        return JSON.parse(
            localStorage.getItem("cart")
        ) || [];
    } catch (error) {
        return [];
    }

}


function saveCart(cart) {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


function getOrders() {

    try {
        return JSON.parse(
            localStorage.getItem("orders")
        ) || [];
    } catch (error) {
        return [];
    }

}


function saveOrders(orders) {

    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );

}


function generateOrderId() {

    return "FD" +
        Date.now().toString().slice(-8);

}


function money(value) {

    return "₹" + (Number(value) || 0);

}


function getValue(id1, id2) {

    const first =
        document.getElementById(id1);

    if (first && first.value) {
        return first.value.trim();
    }

    if (id2) {

        const second =
            document.getElementById(id2);

        if (second && second.value) {
            return second.value.trim();
        }

    }

    return "";

}


function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {
        element.innerText = value;
    }

}


/* =====================================================
   CART
===================================================== */

function addToCart(name, price, image) {

    const cart = getCart();

    const existing =
        cart.find(function(item) {
            return item.name === name;
        });


    if (existing) {

        existing.quantity =
            (Number(existing.quantity) || 1) + 1;

    } else {

        cart.push({

            name: name,

            price: Number(price) || 0,

            image: image || "",

            quantity: 1

        });

    }


    saveCart(cart);

    updateCartCount();

    alert(name + " added to cart!");

}


/* =====================================================
   REMOVE CART ITEM
===================================================== */

function removeFromCart(index) {

    const cart = getCart();

    if (!cart[index]) return;

    cart.splice(index, 1);

    saveCart(cart);

    renderCart();

    updateCartCount();

}


/* =====================================================
   CHANGE QUANTITY
===================================================== */

function changeQuantity(index, amount) {

    const cart = getCart();

    if (!cart[index]) return;

    cart[index].quantity =
        (Number(cart[index].quantity) || 1) + amount;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    saveCart(cart);

    renderCart();

    updateCartCount();

}


/* =====================================================
   CART COUNT
===================================================== */

function updateCartCount() {

    const cart = getCart();

    let count = 0;


    cart.forEach(function(item) {

        count += Number(item.quantity) || 0;

    });


    const elements =
        document.querySelectorAll(
            "#cartCount, .cart-count"
        );


    elements.forEach(function(element) {

        element.innerText = count;

    });

}


/* =====================================================
   CART TOTAL
===================================================== */

function getCartTotal() {

    const cart = getCart();

    let total = 0;


    cart.forEach(function(item) {

        total +=
            (Number(item.price) || 0) *
            (Number(item.quantity) || 1);

    });


    return total;

}


function updateCartTotals() {

    const total = getCartTotal();


    document
        .querySelectorAll(
            "#cartTotal, .cart-total"
        )
        .forEach(function(element) {

            element.innerText = money(total);

        });


    const amount =
        document.getElementById("totalAmount");


    if (amount) {
        amount.innerText = money(total);
    }

}


/* =====================================================
   RENDER CART
===================================================== */

function renderCart() {

    const cart = getCart();

    const container =
        document.getElementById("cartItems");


    if (!container) return;


    container.innerHTML = "";


    if (cart.length === 0) {

        container.innerHTML = `

            <div style="
                text-align:center;
                padding:30px;
                color:#777;
            ">

                <div style="font-size:50px;">
                    🛒
                </div>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add some delicious food!
                </p>

            </div>

        `;

        updateCartTotals();

        return;

    }


    cart.forEach(function(item, index) {

        const quantity =
            Number(item.quantity) || 1;

        const price =
            Number(item.price) || 0;


        container.innerHTML += `

            <div class="cart-item">

                <div>

                    <strong>
                        ${item.name || "Food"}
                    </strong>

                    <div>
                        ${money(price)}
                    </div>

                </div>


                <div>

                    <button
                        onclick="changeQuantity(${index}, -1)"
                    >
                        −
                    </button>

                    <span style="margin:0 10px;">
                        ${quantity}
                    </span>

                    <button
                        onclick="changeQuantity(${index}, 1)"
                    >
                        +
                    </button>

                </div>


                <strong>
                    ${money(price * quantity)}
                </strong>


                <button
                    onclick="removeFromCart(${index})"
                >
                    🗑️
                </button>

            </div>

        `;

    });


    updateCartTotals();

}


/* =====================================================
   ORDER PAGE
===================================================== */

function loadOrderPage() {

    const cart = getCart();

    const container =
        document.getElementById("orderItems");


    if (!container) return;


    container.innerHTML = "";


    if (cart.length === 0) {

        container.innerHTML = `

            <p style="
                text-align:center;
                color:#777;
                padding:20px;
            ">
                Your cart is empty.
            </p>

        `;

        return;

    }


    cart.forEach(function(item) {

        const quantity =
            Number(item.quantity) || 1;

        const price =
            Number(item.price) || 0;


        container.innerHTML += `

            <div class="order-item">

                <span>
                    ${item.name || "Food"} × ${quantity}
                </span>

                <strong>
                    ${money(price * quantity)}
                </strong>

            </div>

        `;

    });


    const total =
        document.getElementById("orderTotal");


    if (total) {

        total.innerText =
            money(getCartTotal());

    }

}


/* =====================================================
   PLACE ORDER
===================================================== */

function placeOrder() {

    const cart = getCart();


    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    const name =
        getValue("customerName", "name");


    const phone =
        getValue("phone", "customerPhone");


    const address =
        getValue("address", "deliveryAddress");


    const city =
        getValue("city", "customerCity");


    const paymentElement =
        document.querySelector(
            'input[name="payment"]:checked'
        );


    const payment =
        paymentElement
            ? paymentElement.value
            : getValue(
                "payment",
                "paymentMethod"
            );


    if (!name || !phone || !address) {

        alert(
            "Please fill all delivery details."
        );

        return;

    }


    const order = {

        orderId: generateOrderId(),

        customerName: name,

        phone: phone,

        address: address,

        city: city,

        payment:
            payment || "Cash on Delivery",

        items: cart.map(function(item) {

            return {

                name: item.name,

                price: Number(item.price) || 0,

                quantity:
                    Number(item.quantity) || 1,

                image: item.image || ""

            };

        }),

        total: getCartTotal(),

        status: "Confirmed",

        date: new Date().toLocaleString()

    };


    const orders = getOrders();

    orders.push(order);

    saveOrders(orders);


    localStorage.setItem(
        "lastOrder",
        JSON.stringify(order)
    );


    localStorage.removeItem("cart");


    window.location.href =
        "success.html";

}


/* =====================================================
   SUCCESS PAGE
===================================================== */

function loadSuccessPage() {

    const text =
        localStorage.getItem("lastOrder");


    if (!text) return;


    let order;


    try {

        order = JSON.parse(text);

    } catch (error) {

        return;

    }


    setText(
        "successOrderId",
        order.orderId || "-"
    );


    setText(
        "successTotal",
        money(order.total)
    );


    setText(
        "successStatus",
        order.status || "Confirmed"
    );

}


/* =====================================================
   TRACK ORDER
===================================================== */

function trackOrder() {

    const input =
        document.getElementById("orderInput");


    if (!input) return;


    const orderId =
        input.value.trim().toUpperCase();


    if (!orderId) {

        alert("Please enter Order ID.");

        return;

    }


    const orders = getOrders();


    const order =
        orders.find(function(item) {

            return String(
                item.orderId || ""
            ).toUpperCase() === orderId;

        });


    if (!order) {

        showTrackNotFound();

        return;

    }


    showTrackedOrder(order);

}


/* =====================================================
   SHOW TRACKED ORDER
===================================================== */

function showTrackedOrder(order) {

    const result =
        document.getElementById("result");


    const notFound =
        document.getElementById("notFound");


    if (notFound) {
        notFound.style.display = "none";
    }


    if (result) {
        result.style.display = "block";
    }


    setText(
        "displayOrderId",
        order.orderId || "-"
    );


    setText(
        "displayDate",
        order.date || "-"
    );


    setText(
        "statusBadge",
        getStatusText(order.status)
    );


    setText(
        "customerName",
        order.customerName || "-"
    );


    setText(
        "customerPhone",
        order.phone || "-"
    );


    let address =
        order.address || "-";


    if (order.city) {

        address += ", " + order.city;

    }


    setText(
        "customerAddress",
        address
    );


    setText(
        "payment",
        order.payment || "-"
    );


    setText(
        "orderTotal",
        money(order.total)
    );


    renderTrackItems(order.items);

    updateTrackingSteps(order.status);

}


/* =====================================================
   STATUS TEXT
===================================================== */

function getStatusText(status) {

    switch (status) {

        case "Preparing":
            return "👨‍🍳 Preparing";

        case "Delivery":
            return "🛵 Out for Delivery";

        case "Delivered":
            return "🎉 Delivered";

        default:
            return "📝 Order Confirmed";

    }

}


/* =====================================================
   TRACK ITEMS
===================================================== */

function renderTrackItems(items) {

    const container =
        document.getElementById("foodList");


    if (!container) return;


    container.innerHTML = "";


    if (
        !Array.isArray(items) ||
        items.length === 0
    ) {

        container.innerHTML =
            "<p>No items found.</p>";

        return;

    }


    items.forEach(function(item) {

        const quantity =
            Number(item.quantity) || 1;

        const price =
            Number(item.price) || 0;


        container.innerHTML += `

            <div class="food">

                <span>
                    ${item.name || "Food"} × ${quantity}
                </span>

                <strong>
                    ${money(price * quantity)}
                </strong>

            </div>

        `;

    });

}


/* =====================================================
   TRACKING STEPS
===================================================== */

function updateTrackingSteps(status) {

    const steps = [

        document.getElementById("step1"),

        document.getElementById("step2"),

        document.getElementById("step3"),

        document.getElementById("step4")

    ];


    steps.forEach(function(step) {

        if (!step) return;

        step.classList.remove("completed");

        step.classList.remove("active");

    });


    let current = 0;


    if (status === "Preparing") {

        current = 1;

    }

    else if (status === "Delivery") {

        current = 2;

    }

    else if (status === "Delivered") {

        current = 3;

    }


    for (
        let i = 0;
        i <= current;
        i++
    ) {

        if (steps[i]) {

            steps[i].classList.add(
                "completed"
            );

        }

    }


    if (
        current < 3 &&
        steps[current]
    ) {

        steps[current].classList.add(
            "active"
        );

    }

}


/* =====================================================
   TRACK NOT FOUND
===================================================== */

function showTrackNotFound() {

    const result =
        document.getElementById("result");


    const notFound =
        document.getElementById("notFound");


    if (result) {
        result.style.display = "none";
    }


    if (notFound) {
        notFound.style.display = "block";
    }

}


/* =====================================================
   ADMIN LOGIN
===================================================== */

function adminLogin() {

    const username =
        getValue("username");


    const password =
        getValue("password");


    const error =
        document.getElementById("error");


    if (
        username === "admin" &&
        password === "foodie123"
    ) {

        localStorage.setItem(
            "adminLoggedIn",
            "true"
        );


        window.location.href =
            "admin.html";

        return;

    }


    if (error) {

        error.style.display = "block";

    } else {

        alert(
            "Invalid username or password."
        );

    }

}


/* =====================================================
   ADMIN LOGIN PROTECTION
===================================================== */

function checkAdminLogin() {

    const list =
        document.getElementById("ordersList");


    if (!list) return;


    const loggedIn =
        localStorage.getItem(
            "adminLoggedIn"
        );


    if (loggedIn !== "true") {

        window.location.href =
            "admin-login.html";

    }

}


/* =====================================================
   ADMIN DASHBOARD
===================================================== */

function loadAdminOrders() {

    const list =
        document.getElementById("ordersList");


    if (!list) return;


    const orders = getOrders();


    let sales = 0;

    let preparing = 0;

    let delivery = 0;


    orders.forEach(function(order) {

        sales +=
            Number(order.total) ||