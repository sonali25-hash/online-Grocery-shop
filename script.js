
document.addEventListener("DOMContentLoaded", function () {

    const orderForm = document.querySelector("#order form");

    if (!orderForm) {
        console.error("Order form not found!");
        return;
    }

    orderForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("customer");
        const phone = document.getElementById("phone");
        const product = document.getElementById("product");
        const quantity = document.getElementById("quantity");
        const address = document.getElementById("address");

        // Name Validation
        if (name.value.trim() === "") {
            alert("Please enter your name.");
            name.focus();
            return;
        }

        if (!/^[A-Za-z ]+$/.test(name.value.trim())) {
            alert("Please enter a valid name.");
            name.focus();
            return;
        }

        // Phone Validation
        if (!/^[0-9]{10}$/.test(phone.value.trim())) {
            alert("Please enter a valid 10-digit mobile number.");
            phone.focus();
            return;
        }

        // Product Validation
        if (product.value.trim() === "") {
            alert("Please select a product.");
            product.focus();
            return;
        }

        // Quantity Validation
        if (
            quantity.value === "" ||
            !Number.isInteger(Number(quantity.value)) ||
            Number(quantity.value) <= 0
        ) {
            alert("Please enter a valid quantity.");
            quantity.focus();
            return;
        }

        // Address Validation
        if (address.value.trim() === "") {
            alert("Please enter your delivery address.");
            address.focus();
            return;
        }

        // Prepare Order Data
        const orderData = {
            customer: name.value.trim(),
            phone: phone.value.trim(),
            product: product.value,
            quantity: Number(quantity.value),
            address: address.value.trim()
        };

        // Disable Button During Submission
        const submitButton = orderForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        if (submitButton) {
            submitButton.disabled = true;
        }

        try {

            // Send Order to Node.js Server
            const response = await fetch("/place-order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(orderData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Order could not be saved."
                );
            }

            // Success Message
            alert(
                "Thank you, " +
                orderData.customer +
                "! " +
                (result.message || "Your order has been placed successfully.")
            );

            // Reset Form
            orderForm.reset();

        } catch (error) {

            console.error("Order Error:", error);

            alert("Order failed: " + error.message);

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
            }

        }

    });

});
