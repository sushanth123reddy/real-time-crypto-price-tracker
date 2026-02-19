const btcPrice = document.getElementById("btc-price");
const ethPrice = document.getElementById("eth-price");
const dogePrice = document.getElementById("doge-price");

// Fetch prices
async function fetchCryptoPrices() {
    try {
        const response = await fetch(
            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=inr"
        );
        const data = await response.json();

        btcPrice.innerText = "₹ " + data.bitcoin.inr;
        ethPrice.innerText = "₹ " + data.ethereum.inr;
        dogePrice.innerText = "₹ " + data.dogecoin.inr;

    } catch (error) {
        btcPrice.innerText = "Error";
        ethPrice.innerText = "Error";
        dogePrice.innerText = "Error";
        console.error("Error fetching prices:", error);
    }
}

// Run initially
fetchCryptoPrices();

// Update every 10 seconds
setInterval(fetchCryptoPrices, 10000);
