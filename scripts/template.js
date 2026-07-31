function createCategory(i, dishes) {
    return /*html*/ `
        <article class="category">
            <img src="./assets/img/${menu[i].iconFileName}" alt="Menu Logo">
            <h2>${menu[i].category}</h2>
        </article>
        <article class="card-wrapper">
            ${dishes}
        </article>
    `;
}

// Menu Card
function createMenuCard(i, j) {
    return /*html*/ `
        <div id="menuCard${i}${j}" class="menu-card">
            <div class="menu-pic"><img src="./assets/img/${menu[i].dishes[j].fileName}" alt="${menu[i].dishes[j].fileName}"></div>
            <div class="dishes-description">
                <h3>${menu[i].dishes[j].name}</h3>
                <p>${menu[i].dishes[j].description}</p>
            </div>
            <div class="dishes-price">
                <h3>${formatPrice(menu[i].dishes[j].price)}</h3>
                <button id="addToBasket${i}${j}" class="add-to-basket" onclick="addToBasket(${i}, ${j}, this)">Add to basket</button>
            </div>
        </div>
    `;
}

// Basket
function createBasket() {
    return /*html*/ `
            <table class="costs">
                <tr>
                    <th>Subtotal</th>
                    <td id="subtotal">0,00 €</td>
                </tr>
                <tr>
                    <th>Delivery fee</th>
                    <td id="delivery">0,00 €</td>
                </tr>
                <tr>
                    <td colspan="2" class="underline"></td>
                </tr>
                <tr>
                    <th class="total">Total</th>
                    <td class="total" id="total">0,00 €</td>
                </tr>
            </table>
            <button class="buyNow-btn" onclick="confirmDialogOpen()">Buy Now</button>
    `;
}
// Single Basket Item
function createBasketItem(i, basketDish, priceOneDish) {
    return /*html*/`
        <div class="basket-item">
            <div class="order">
                <h4>${basketDish.dish.name}</h4>
                <div class="amount">
                    <img src="./assets/icons/minus.png" alt="Minus" onclick="decreaseAmount(${i})">
                    <span id="basketAmount${i}">&nbsp;${basketDish.amount}&nbsp;</span>
                    <img src="./assets/icons/plus.png" alt="Plus" onclick="increaseAmount(${i})">
                </div>
            </div>
            <div class="price">
                <div class="trash">
                    <img src="./assets/icons/delete.png" alt="Mülltonne">
                    <img id="deleteDish" src="./assets/icons/delete_hover.png" onclick="deleteDish(${i})" alt="Mülltonne">
                </div>
                <p id="priceOneDish${i}">${priceOneDish}</p>
            </div>
        </div>
    `;
}

function emptyBasketTemplate() {
    return /*html*/`
        <p>Nothing here yet.
            Go ahead and choose something delicious!</p>
        <img src="./assets/img/basket.png" alt="empty Basket">
    `;
}