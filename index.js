const textBox = document.getElementById("textBox")
const toFarenheit = document.getElementById("toFarenheit")
const toCelsius = document.getElementById("toCelsius")
const result = document.getElementById("result")
let temp;

function convert()
{
    if(toFarenheit.checked)
    {
        temp = Number(textBox.value);
        temp = temp * 9 / 5 + 32;
        result.textContent = temp + "°Fahrenheit"
    }
    else if(toCelsius.checked)
    {
        temp = Number(textBox.value);
        temp = (temp - 32) * (5/9);
        result.textContent = temp.toFixed(1) + "°Celsius"
    }
    else
    {
        result.textContent = "select a unit";
    }
}