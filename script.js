document.addEventListener("DOMContentLoaded", function () {
    const cartItemsContainer = document.getElementById("cart-items");
    const totalPriceElement = document.getElementById("total-price");
    const addToCartButtons = document.querySelectorAll(".add-to-cart");

    let total = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener("click", function () {
            const product = this.getAttribute("data-product");
            const price = parseFloat(this.getAttribute("data-price"));

            const listItem = document.createElement("li");
            listItem.textContent = product + " - $" + price.toFixed(2);

            listItem.style.marginBottom = "10px";
            listItem.style.borderBottom = "1px solid lightgray";
            listItem.style.paddingBottom = "5px";

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";
            removeBtn.style.marginLeft = "10px";
            removeBtn.style.padding = "3px 7px";
            removeBtn.style.backgroundColor = "red";
            removeBtn.style.color = "white";
            removeBtn.style.border = "none";
            removeBtn.style.borderRadius = "5px";
            removeBtn.style.cursor = "pointer";

            removeBtn.addEventListener("click", function () {
                cartItemsContainer.removeChild(listItem);
                total -= price;
                totalPriceElement.textContent = total.toFixed(2);
            });

            listItem.appendChild(removeBtn);
            cartItemsContainer.appendChild(listItem);

            total += price;
            totalPriceElement.textContent = total.toFixed(2);
        });
    });
});