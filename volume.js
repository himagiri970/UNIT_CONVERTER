function convertVolume() {
    const fromUnit = document.getElementById("value1").value;
    const toUnit = document.getElementById("value2").value;
    const inputValue = parseFloat(document.getElementById("inputValue").value);
    const output = document.getElementById("output");

    if (isNaN(inputValue) || inputValue <= 0) {
        output.innerText = "Please enter a valid positive number.";
        
        return;
    }

    const conversionRates = {
        "Liter_Milliliter": 1000,
        "Milliliter_Liter": 0.001,
        "Liter_Gallon": 0.264172,
        "Gallon_Liter": 3.78541,
        "Liter_CubicMeter": 0.001,
        "CubicMeter_Liter": 1000,
        "Milliliter_CubicMeter": 0.000001,
        "CubicMeter_Milliliter": 1000000,
        "Gallon_CubicMeter": 0.00378541,
        "CubicMeter_Gallon": 264.172
    };

    const key = `${fromUnit}_${toUnit}`;

    if (conversionRates[key]) {
        const convertedAmount = inputValue * conversionRates[key];
        output.innerText = `Converted Amount: ${convertedAmount.toFixed(4)} ${toUnit}`;
        output.cl
    } else {
        output.innerText = "Conversion not supported!";
    }
}