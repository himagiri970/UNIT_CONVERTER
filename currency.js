
    async function getExchangeRate(fromCurrency, toCurrency) {
        const apiKey = 'YOUR_API_KEY'; // You need to replace this with your own API key
        const url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;
        const response = await fetch(url);
        const data = await response.json();
        return data.rates[toCurrency];
}

    async function convertCurrency() {
        const fromCurrency = document.getElementById("currency1").value;
        const toCurrency = document.getElementById("currency2").value;
        const amount = document.getElementById("inputValue").value;
        const exchangeRate = await getExchangeRate(fromCurrency, toCurrency);
        const convertedAmount = amount * exchangeRate;
        document.getElementById("output").innerText = `Converted Amount : ${convertedAmount.toFixed(2)} ${toCurrency}`;
}
