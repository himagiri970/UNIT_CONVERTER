function convertLength() {
    const fromUnit = document.getElementById("value1").value;
    const toUnit = document.getElementById("value2").value;
    const inputValue = parseFloat(document.getElementById("inputValue").value);
    const output = document.getElementById("output");

    if (isNaN(inputValue) || inputValue <= 0) {
        output.innerHTML = `<b>Please enter a valid positive number.</b>`;
        return;
    }

    const conversionRates = {
        "Meter_Kilometer": 0.001,
        "Kilometer_Meter": 1000,
        "Meter_Centimeter": 100,
        "Centimeter_Meter": 0.01,
        "Meter_Millimeter": 1000,
        "Millimeter_Meter": 0.001,
        "Kilometer_Centimeter": 100000,
        "Centimeter_Kilometer": 0.00001,
        "Kilometer_Millimeter": 1000000,
        "Millimeter_Kilometer": 0.000001,
        "Centimeter_Millimeter": 10,
        "Millimeter_Centimeter": 0.1,
        "Meter_Inch": 39.3701,
        "Inch_Meter": 0.0254,
        "Meter_Feet": 3.28084,
        "Feet_Meter": 0.3048,
        "Kilometer_Mile": 0.621371,
        "Mile_Kilometer": 1.60934,
        "Feet_Inch": 12,
        "Inch_Feet": 0.0833333,
        "Mile_Meter": 1609.34,
        "Meter_Mile": 0.000621371
    };

    const key = `${fromUnit}_${toUnit}`;

    if (conversionRates[key]) {
        const convertedAmount = inputValue * conversionRates[key];
        output.innerHTML = `<b>Converted Length: ${convertedAmount.toFixed(4)} ${toUnit}</b>`;
    } else {
        output.innerHTML = `<b>Conversion not supported!</b>`;
    }
}
