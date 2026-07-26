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
    // const renderMenuCardsRef = document.getElementById("menuWrapper");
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

function addToBasket(i, j) {
    let dish = menu[i].dishes[j];
    basket.push(dish);

    saveToLocalStorage();
    saveBasket();
    renderBasket();
}

function renderBasket() {
    const basketTableRef = document.getElementById("basketTable");
    let basketRef = document.getElementById("basketCards");
    basketRef.innerHTML = "";

    for (let i = 0; i < basket.length; i++) {
        basketRef.innerHTML += createBasketItem(basket[i], i);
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
// init();