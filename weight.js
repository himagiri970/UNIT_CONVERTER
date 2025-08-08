function conversion() {
    const val1 = document.getElementById("value1").value;
    const val2 = document.getElementById("value2").value;
    const ConVal = parseFloat(document.getElementById("inputValue").value);
    const output = document.getElementById("output");

    if (isNaN(ConVal) || parseInt(ConVal)<=-1) {
        output.innerText = "Please enter a valid number.";
        return;
    }

    const conversionRates = {
        "Kilogram_Gram": 1000,
        "Gram_Kilogram": 0.001,
        "Kilogram_Pound": 2.20462,
        "Pound_Kilogram": 0.453592,
        "Gram_Pound": 0.00220462,
        "Pound_Gram": 453.592,
        "Kilogram_Milligram": 1000000,
        "Milligram_Kilogram": 0.000001,
        "Gram_Milligram": 1000,
        "Milligram_Gram": 0.001
    };

    const key = `${val1}_${val2}`;

    if (conversionRates[key] ) {
        const convertedAmount = ConVal * conversionRates[key];
        output.innerText = `Converted Amount: ${convertedAmount.toFixed(3)} ${val2}s`;
    } else {
        output.innerText = "Conversion not supported!";
    }
}