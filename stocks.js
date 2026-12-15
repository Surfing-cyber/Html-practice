const apiKey = 'dc6dhs9r01qodsd4de00dc6dhs9r01qodsd4de0g'; // Paste your key here

async function getPrice(symbol) {
  const url = `https://finnhub.io{symbol}&token=${apiKey}`;
  
  const response = await fetch(url);
  const data = await response.json();
  
  console.log(`${symbol} Current Price: $${data.c}`);
}

getPrice('AAPL');
