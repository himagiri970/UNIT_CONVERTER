function convertTime() {
    const fromUnit = document.getElementById("value1").value;
    const toUnit = document.getElementById("value2").value;
    const inputValue = parseFloat(document.getElementById("inputValue").value);
    const output = document.getElementById("output");

    if (isNaN(inputValue) || inputValue <= 0) {
        output.innerHTML = `<b>Please enter a valid positive number.</b>`;
        return;
    }

    const conversionRates = {
        "Second_Minute": 1 / 60,
        "Minute_Second": 60,
        "Minute_Hour": 1 / 60,
        "Hour_Minute": 60,
        "Hour_Day": 1 / 24,
        "Day_Hour": 24,
        "Day_Week": 1 / 7,
        "Week_Day": 7,
        "Day_Month": 1 / 30.417, 
        "Month_Day": 30.417,
        "Month_Year": 1 / 12,
        "Year_Month": 12,
        "Year_Day": 365,
        "Day_Year": 1 / 365,
        "Hour_Second": 3600,
        "Second_Hour": 1 / 3600,
        "Week_Year": 1 / 52.143, 
        "Year_Week": 52.143
    };

    const key = `${fromUnit}_${toUnit}`;

    if (conversionRates[key]) {
        const convertedAmount = inputValue * conversionRates[key];
        output.innerHTML = `<b>Converted Amount: ${convertedAmount.toFixed(4)} ${toUnit}</b>`;
    } else {
        output.innerHTML = `<b>Conversion not supported!</b>`;
    }
}
