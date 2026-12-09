
// Show or hide featured work
const toggleButton = document.querySelector("#toggle-work");
const featuredWork = document.querySelector("#featured-work");

if (toggleButton && featuredWork) {
    toggleButton.addEventListener("click", function() {
        featuredWork.hidden = !featuredWork.hidden;

        toggleButton.textContent = featuredWork.hidden
            ? "Show Featured Work"
            : "Hide Featured Work";

        toggleButton.setAttribute(
            "aria-expanded",
            String(!featuredWork.hidden)
        );
    });
}

// Contact form validation
const form = document.querySelector("#contact-form");
const fields = ["name", "email", "subject", "message"];

if (form) {
    const status = document.querySelector("#form-status");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let hasErrors = false;
        let firstInvalid = null;

        fields.forEach(function(fieldName) {
            const field = document.getElementById(fieldName);
            const error = document.getElementById(fieldName + "-error");
            const value = field.value.trim();
            let message = "";

            if (!value) {
                message = "Please complete this field.";
            } else if (
                fieldName === "email" &&
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
            ) {
                message = "Please enter a valid email address.";
            }

            error.textContent = message;
            field.setAttribute("aria-invalid", message ? "true" : "false");

            if (message) {
                hasErrors = true;
                if (!firstInvalid) firstInvalid = field;
            }
        });

        if (hasErrors) {
            status.textContent = "Please correct the errors in the form.";
            firstInvalid.focus();
        } else {
            status.textContent =
                "Form validated successfully. This demo does not send messages.";
        }
    });

    // Clear errors as users edit their answers
    fields.forEach(function(fieldName) {
        const field = document.getElementById(fieldName);
        const error = document.getElementById(fieldName + "-error");

        field.addEventListener("input", function() {
            error.textContent = "";
            field.removeAttribute("aria-invalid");
            status.textContent = "";
        });
    });
}
// Interactive Storefront Demo

const nookDemo = document.querySelector("#nook-demo");

if (nookDemo) {

    const demoProducts = [
        { price: 8, stock: 5, quantity: 0 },
        { price: 12, stock: 3, quantity: 0 }
    ];

    function updateDemo() {

        let total = 0;

        demoProducts.forEach(function(product, index) {

            const available = product.stock - product.quantity;

            document.getElementById("stock-" + index)
                .textContent = available;

            document.getElementById("quantity-" + index)
                .textContent = product.quantity;

            document.getElementById("add-" + index)
                .disabled = available === 0;

            document.getElementById("increase-" + index)
                .disabled = available === 0;

            document.getElementById("remove-" + index)
                .disabled = product.quantity === 0;

            total += product.price * product.quantity;
        });

        document.getElementById("demo-total")
            .textContent = total.toFixed(2);
    }

    function changeQuantity(index, amount) {

        const product = demoProducts[index];
        const newQuantity = product.quantity + amount;

        if (newQuantity >= 0 && newQuantity <= product.stock) {
            product.quantity = newQuantity;
            updateDemo();
        }
    }

    demoProducts.forEach(function(product, index) {

        document.getElementById("add-" + index)
            .addEventListener("click", function() {
                changeQuantity(index, 1);
            });

        document.getElementById("increase-" + index)
            .addEventListener("click", function() {
                changeQuantity(index, 1);
            });

        document.getElementById("remove-" + index)
            .addEventListener("click", function() {
                changeQuantity(index, -1);
            });
    });

    document.getElementById("reset-demo")
        .addEventListener("click", function() {

            demoProducts.forEach(function(product) {
                product.quantity = 0;
            });

            updateDemo();
        });

    updateDemo();
}