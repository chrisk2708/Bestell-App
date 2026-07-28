let basket = [];
const delivery = 4.99;
const renderMenuCardsRef = document.getElementById("menuWrapper");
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
    } else {
        alert("Keine Daten vorhanden !");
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
    return dish;
}

function addToBasket(i, j, btn) {
    const dish = menu[i].dishes[j];
    let basketDish = basket.find(item => item.dish.name === dish.name);
    let basketDishIndex = basket.findIndex(item => item.dish.name === dish.name);
    console.log("btn: " + btn);
    
    console.log(basketDishIndex);
    if (basketDish) {
        basketDish.amount++;
        calculateBasket();
        renderNewValues(basketDishIndex, basketDish, btn);
        console.log(basketDish);
    } else {
        basket.push({dish, amount: 1});
        console.log(basket);
        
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

    for (let i = 0; i < basket.length; i++) {
        console.log(basket[i].dish.price);
        const priceOneDish = formatPrice(basket[i].dish.price * basket[i].amount)
        basketRef.innerHTML += createBasketItem(i, basket[i], priceOneDish);
        
    }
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
    localStorage.removeItem("basket");

    renderBasket();
}

function deleteDish (i) {
    basket.splice(i, 1)

    saveBasket();
    renderBasket();
}

function increaseAmount(index) {
    basket[index].amount++;

    saveBasket();
    calculateBasket();
    renderNewValues(index, basket[index]);
}

function decreaseAmount(index) {
    basket[index].amount--;

    if (basket[index].amount === 0) {
        deleteDish(index);
    } else {
        renderNewValues(index, basket[index]);
    }

    saveBasket();
    calculateBasket();
    
}

function renderNewValues(i, basketDish, btn) {
    console.log("btn: " + btn);
    const amountRef = document.getElementById(`basketAmount${i}`);
    const priceRef = document.getElementById(`priceOneDish${i}`);
    amountRef.innerText = basketDish.amount;
    priceRef.innerText = formatPrice(basketDish.dish.price * basketDish.amount);
    btn.innerText = `Added ${basket[i].amount}`;
}
// init()