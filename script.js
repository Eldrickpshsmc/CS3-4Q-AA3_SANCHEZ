// cookie functions

function setCookie(name, value, maxAge) {
    document.cookie = name + "=" + encodeURIComponent(value) + "; max-age=" + maxAge + "; path=/";
}

function getCookie(name) {
    let cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        let parts = cookies[i].split("=");
        if (parts[0] === name) {
            return decodeURIComponent(parts[1]);
        }
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = name + "=; max-age=0; path=/";
}

// show address

function toggleAddress(show) {
    let addressDiv = document.getElementById("addressDiv");
    if (show) {
        addressDiv.classList.remove("hidden");
    } else {
        addressDiv.classList.add("hidden");
    }
}

function validateForm() {
    let errors = [];

    let name = document.getElementById("custName").value.trim();
    let product = document.getElementById("productName").value;
    let quantity = document.getElementById("quantity").value;
    let pickup = document.querySelector('input[name="pickup"]:checked');
    let address = document.getElementById("address").value.trim();
    let terms = document.getElementById("terms").checked;

    if (name === "") errors.push("Customer Name is required");
    if (product === "") errors.push("Product must be selected");
    if (quantity === "" || quantity <= 0) errors.push("Quantity must be greater than 0");
    if (!pickup) errors.push("Pickup method is required");
    if (pickup && pickup.value === "Delivery" && address === "") {
        errors.push("Address is required for delivery");
    }
    if (!terms) errors.push("You must accept the terms");

    return errors;
}

function handleOrder(event) {
    event.preventDefault();

    let errorDiv = document.getElementById("error-list");
    errorDiv.innerHTML = "";

    let errors = validateForm();

    if (errors.length > 0) {
        errorDiv.innerHTML = errors.join("<br>");
        return false;
    }

    // get the values
    let name = document.getElementById("custName").value;
    let productSelect = document.getElementById("productName");
    let product = productSelect.value;
    let price = productSelect.options[productSelect.selectedIndex].dataset.price;
    let quantity = document.getElementById("quantity").value;
    let pickup = document.querySelector('input[name="pickup"]:checked').value;
    let address = document.getElementById("address").value;

    // stores data
    setCookie("customerName", name, 3600); // 1 hour

    localStorage.setItem("product", product);
    localStorage.setItem("price", price);
    localStorage.setItem("quantity", quantity);
    localStorage.setItem("pickup", pickup);
    localStorage.setItem("address", address);

    // redirects
    window.location.href = "summary.html";

    return false;
}

// Loads the previous order
function loadPreviousOrder() {
    let name = getCookie("customerName");
    let product = localStorage.getItem("product");
    let quantity = localStorage.getItem("quantity");
    let pickup = localStorage.getItem("pickup");
    let address = localStorage.getItem("address");

    let errorDiv = document.getElementById("error-list");
    errorDiv.innerHTML = "";

    if (!name && !product) {
        errorDiv.innerHTML = "No previous order data";
        return;
    }

    document.getElementById("custName").value = name || "";
    document.getElementById("productName").value = product || "";
    document.getElementById("quantity").value = quantity || "";

    if (pickup) {
        let radios = document.querySelectorAll('input[name="pickup"]');
        radios.forEach(r => {
            if (r.value === pickup) r.checked = true;
        });

        if (pickup === "Delivery") {
            toggleAddress(true);
            document.getElementById("address").value = address || "";
        } else {
            toggleAddress(false);
        }
    }
}