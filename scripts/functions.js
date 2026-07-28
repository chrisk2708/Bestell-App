const formatPrice = (value) =>
    value.toLocaleString("de-DE", {
        style: "currency",
        currency: "EUR",
    }
);

function calculateBasket() {
    let subtotal = 0;
    let total = 0;
    for (let i = 0; i < basket.length; i++) {
        subtotal += basket[i].dish.price * basket[i].amount;
    }
    const subtotalRef = document.getElementById("subtotal");
    subtotalRef.innerText = formatPrice(subtotal);
    const deliveryRef = document.getElementById("delivery");
    deliveryRef.innerText = formatPrice(delivery);

    if (subtotal != 0) {
        total = subtotal + delivery;
    }
    const totalRef = document.getElementById("total")
    totalRef.innerText = formatPrice(total);
}
