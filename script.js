/*jslint browser */
"use strict";

function init() {
    const form = document.getElementById("order");
    const product = document.getElementById("product");
    const quantity = document.getElementById("quantity");
    const result = document.getElementById("result");

    function resetResult() {
        result.className = "";
        result.textContent = "—";
    }

    function calculate(event) {
        event.preventDefault();
        const value = quantity.value;
        const price = Number.parseInt(product.value, 10);
        const total = price * Number.parseInt(value, 10);
        if (!(/^[1-9][0-9]*$/).test(value)) {
            result.className = "error";
            result.textContent = "Введите целое число от 1 без пробелов и ведущих нулей.";
        } else if (!Number.isSafeInteger(total)) {
            result.className = "error";
            result.textContent = "Слишком большое количество.";
        } else {
            result.className = "";
            result.textContent = total.toLocaleString("ru-RU") + " ₽";
        }
    }

    form.addEventListener("submit", calculate);
    quantity.addEventListener("input", resetResult);
    product.addEventListener("change", resetResult);
}

document.addEventListener("DOMContentLoaded", init);
