let basket = [];
const delivery = 4.99;
const dialogRef = document.getElementById("confirmOrderDialog");
init();

function init() {
    getFromLocalStorage();
    renderMenuCategory();
    loadBasket();
    renderBasket();
}

function getFromLocalStorage() {
    const myMenu = JSON.parse(localStorage.getItem("BurgerHouseMenu"));

    if (myMenu != null) {
        menu = myMenu;
    }
}

function saveToLocalStorage() {
    localStorage.setItem("BurgerHouseMenu", JSON.stringify(menu));
}

function renderMenuCategory() {
    const renderMenuCardsRef = document.getElementById("menuWrapper");
    renderMenuCardsRef.innerHTML = "";

    for (let i = 0; i < menu.length; i++) {
        const dishes = renderMenuCards(i);
        renderMenuCardsRef.innerHTML += createCategory(i, dishes);
    }
}

function renderMenuCards(i) {
    let dish = "";

    for (let j = 0; j < menu[i].dishes.length; j++) {
        dish += createMenuCard(i, j);
    }
    saveToLocalStorage();
    return dish;
}

function addToBasket(i, j) {
    const dish = menu[i].dishes[j];
    let basketDishIndex = basket.findIndex(
        (item) => item.dish.name === dish.name,
    );
    const btn = document.getElementById(`addToBasket${i}${j}`);

    if (basketDishIndex !== -1) {
        basket[basketDishIndex].amount++;
        calculateBasket();
        renderNewValues(basketDishIndex);
    } else {
        basket.push({ dish, amount: 1, menuIndex: i, dishesIndex: j });

        btn.innerText = `Added ${basket[basket.length - 1].amount}`;
        btn.classList.add("add-to-basket-btn");
        renderBasket();
    }
    saveBasket();
}

function renderBasket() {
    const basketTableRef = document.getElementById("basketTable");
    let basketRef = document.getElementById("basketCards");
    basketRef.innerHTML = "";

    if (basket.length === 0) {
        basketRef.innerHTML = emptyBasketTemplate();
        basketRef.classList.add("empty_basket");
        basketTableRef.innerHTML = "";

        return;
    }

    for (let i = 0; i < basket.length; i++) {
        const priceOneDish = formatPrice(
            basket[i].dish.price * basket[i].amount,
        );
        basketRef.innerHTML += createBasketItem(i, basket[i], priceOneDish);
    }
    basketRef.classList.remove("empty_basket");

    basketTableRef.innerHTML = createBasket();
    calculateBasket();
    saveBasket();
}

function saveBasket() {
    localStorage.setItem("BurgerHouseBasket", JSON.stringify(basket));
}

function loadBasket() {
    let savedBasket = localStorage.getItem("BurgerHouseBasket");

    if (savedBasket) {
        basket = JSON.parse(savedBasket);
    }
}

function clearBasket() {
    basket = [];
    localStorage.removeItem("BurgerHouseBasket");

    renderBasket();
}

function deleteDish(i) {
    const m = basket[i].menuIndex;
    const j = basket[i].dishesIndex;
    const btn = document.getElementById(`addToBasket${m}${j}`);
    basket.splice(i, 1);
    btn.textContent = "Add to basket";
    btn.classList.remove("add-to-basket-btn");

    saveBasket();
    renderBasket();
}

function increaseAmount(index) {
    basket[index].amount++;

    saveBasket();
    calculateBasket();
    renderNewValues(index);
}

function decreaseAmount(index) {
    basket[index].amount--;
    if (basket[index].amount === 0) {
        deleteDish(index);
    } else {
        renderNewValues(index);
        calculateBasket();
    }

    saveBasket();
}

function renderNewValues(basketIndex) {
    const i = basket[basketIndex].menuIndex;
    const j = basket[basketIndex].dishesIndex;
    const btn = document.getElementById(`addToBasket${i}${j}`);
    const amountRef = document.getElementById(`basketAmount${basketIndex}`);
    const priceRef = document.getElementById(`priceOneDish${basketIndex}`);
    amountRef.innerText = basket[basketIndex].amount;
    priceRef.innerText = formatPrice(
        basket[basketIndex].dish.price * basket[basketIndex].amount,
    );
    if (basket[basketIndex].amount > 0) {
        btn.innerText = `Added ${basket[basketIndex].amount}`;
    } else {
        btn.textContent = "Add to basket";
    }
}

function confirmDialogOpen() {
    dialogRef.showModal();

    setTimeout(() => {
        dialogRef.classList.add('opened');
        setTimeout(() => {
            confirmDialogClose();
        }, 4000);
    });
}

function confirmDialogClose() {
    dialogRef.close();
    dialogRef.classList.remove("opened");
    clearBasket();
    location.reload();
}

function showBasket() {
    const cart = document.getElementById("basketWrapper");
    cart.classList.toggle("active");
}