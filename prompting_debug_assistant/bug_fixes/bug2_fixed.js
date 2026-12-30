function calculateDiscount(price, discountPercent) {
    if (price < 0 || discountPercent < 0) {
        return 0;
    }

    const discountAmount = price * (discountPercent / 100);
    const finalPrice = price - discountAmount;

    console.log("Final price: $" + finalPrice.toFixed(2));
    return finalPrice;
}

const total = calculateDiscount(120, 15);
console.log("Returned:", total);