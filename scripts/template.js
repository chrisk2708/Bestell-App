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
            <div><img src="./assets/img/${menu[i].dishes[j].fileName}" alt="${menu[i].dishes[j].fileName}"></div>
            <div class="dishes-description">
                <h3>${menu[i].dishes[j].name}</h3>
                <p>${menu[i].dishes[j].description}</p>
            </div>
            <div class="dishes-price">
                <h3>${formatPrice(menu[i].dishes[j].price)}</h3>
                <button id="addToBasket" class="add-to-basket" onclick="addToBasket(${i}, ${j})">Add to basket</button>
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
                <tr class="total">
                    <th>Total</th>
                    <td id="total">0,00 €</td>
                </tr>
            </table>
            <button class="buyNow-btn">Buy Now</button>
    `;
}
// Single Basket Item
function createBasketItem(dish, i) {
    return /*html*/`
        
        <div class="basket-item">
            <div class="order">
                <h4>${dish.name}</h4>
                <p>-</p>
            </div>
            <div class="price">
                <div class="trash">
                    <img src="./assets/icons/delete.png" alt="Mülltonne">
                    <img id="deleteDish" src="./assets/icons/delete_hover.png" onclick="deleteDish(${i})" alt="Mülltonne">
                </div>
                <p>${formatPrice(dish.price)}</p>
            </div>
        </div>
        
    `;
}