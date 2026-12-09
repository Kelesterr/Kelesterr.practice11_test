const BuyBtn = document.querySelector(".buy-button");
const BuyT = document.querySelector("#BuyTex")
BuyBtn.addEventListener("click", () => {
    BuyT.textContent = "Заказ сделан";
});