'use strict'


let celsius = document.getElementById("celsius");
let farhenheit = document.getElementById("fahrenheit");
let kelvin = document.getElementById("kelvin");






let celsiusText = document.querySelector('.cText');

let farhenheitText = document.querySelector('.fText')

let kelvinText = document.querySelector('.kText');




celsius.addEventListener("input", function () {


    const c = Number(celsius.value);

    if (c != 0) {

        celsiusText.textContent = "Celsius:" + c;

        farhenheitText.textContent = "Fahrenheit:" + (c * 1.8 + 32).toFixed(2);

        kelvinText.textContent = "Kelvin:" + (c + 273.15).toFixed(2);
    } else {
        celsiusText.textContent = "Celsius:"
        farhenheitText.textContent = "Fahrenheit:"

        kelvinText.textContent = "Kelvin:"

    }






});

farhenheit.addEventListener("input", function () {

    const f = Number(farhenheit.value)
    if (f != 0) {
        farhenheitText.textContent = "Fahrenheit:" + f;

        celsiusText.textContent = "Celsius:" + ((f - 32) * 5 / 9).toFixed(2)

        kelvinText.textContent = "Kelvin:" + ((f - 32) * 5 / 9 + 273.15).toFixed(2);
    }
    else {
        celsiusText.textContent = "Celsius:"
        farhenheitText.textContent = "Fahrenheit:"

        kelvinText.textContent = "Kelvin:"

    }




});


kelvin.addEventListener("input", function () {
    const k = Number(kelvin.value)
    if (k != 0) {
        kelvinText.textContent = "Kelvin:" + k;

        celsiusText.textContent = "Celsius:" + (k - 273.15).toFixed(2);

        farhenheitText.textContent = "Fahrenheit:" + ((k - 273.15) * 9 / 5 + 32).toFixed(2);
    }
    else {
        celsiusText.textContent = "Celsius:"
        farhenheitText.textContent = "Fahrenheit:"

        kelvinText.textContent = "Kelvin:"

    }


});


let inputs = document.querySelectorAll(".tempInput");





inputs.forEach(function (input) {

    input.addEventListener("click", function () {

        if (input.value === "") {

            celsiusText.textContent = "Celsius:";

            farhenheitText.textContent = "Fahrenheit:";

            kelvinText.textContent = "Kelvin:";

            celsius.value = "";
            farhenheit.value = "";
            kelvin.value = "";
        }

    });

});







