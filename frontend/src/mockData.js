// Mock data for token trading table
export const generateMockTokens = () => {
  const tokenNames = [
    { name: 'SPIRIT', ticker: 'SPIRIT', image: 'https://via.placeholder.com/100/4ade80/000000?text=SP' },
    { name: 'paint dry', ticker: 'lets watch paint dry', image: 'https://via.placeholder.com/100/64748b/000000?text=PD' },
    { name: 'Alphabet Coin', ticker: 'A', image: 'https://via.placeholder.com/100/ffffff/000000?text=A' },
    { name: 'AB88 Cult', ticker: 'AB88', image: 'https://via.placeholder.com/100/f8fafc/000000?text=AB' },
    { name: 'Crypto', ticker: 'Crypto', image: 'https://via.placeholder.com/100/fbbf24/000000?text=CR' },
    { name: 'MEXC', ticker: 'MEXC', image: 'https://via.placeholder.com/100/3b82f6/ffffff?text=MX' },
    { name: 'Google token', ticker: 'Google', image: 'https://via.placeholder.com/100/ef4444/ffffff?text=GO' },
    { name: 'CocaCola', ticker: 'Coca-Cola', image: 'https://via.placeholder.com/100/dc2626/ffffff?text=CC' },
    { name: 'meow', ticker: 'i will not meow', image: 'https://via.placeholder.com/100/f97316/ffffff?text=MW' },
    { name: 'ZKTELL', ticker: 'Zktell', image: 'https://via.placeholder.com/100/8b5cf6/ffffff?text=ZK' },
    { name: '888', ticker: 'Abundance', image: 'https://via.placeholder.com/100/eab308/000000?text=888' },
    { name: 'SON', ticker: 'SON', image: 'https://via.placeholder.com/100/71717a/ffffff?text=SN' }
  ];

  const categories = ['newPairs', 'finalStretch', 'migrated'];
  const tokens = [];

  tokenNames.forEach((token, index) => {
    const category = categories[index % 3];
    const basePrice = Math.random() * 100000 + 1000;
    
    tokens.push({
      id: `token-${index}`,
      category,
      ...token,
      marketCap: Math.floor(basePrice * (Math.random() * 50 + 10)),
      volume: Math.floor(basePrice * (Math.random() * 5 + 0.5)),
      price: (Math.random() * 20 + 0.1).toFixed(2),
      priceUSD: (Math.random() * 0.1).toFixed(4),
      age: Math.floor(Math.random() * 240) + 1, // in minutes
      holders: Math.floor(Math.random() * 500) + 10,
      transactions: Math.floor(Math.random() * 5000) + 100,
      buys: Math.floor(Math.random() * 3000) + 50,
      sells: Math.floor(Math.random() * 2000) + 50,
      trustScore: Math.random() * 0.1,
      fdv: Math.random() * 100,
      metrics: {
        change5m: (Math.random() * 50 - 25).toFixed(0),
        change1h: (Math.random() * 40 - 20).toFixed(0),
        change6h: (Math.random() * 30 - 15).toFixed(0),
        change24h: (Math.random() * 20 - 10).toFixed(0),
        liquidity5m: (Math.random() * 100).toFixed(0) + 'K',
        liquidity1h: (Math.random() * 100).toFixed(0) + 'K',
        liquidity6h: (Math.random() * 100).toFixed(0) + 'K',
        liquidity24h: (Math.random() * 100).toFixed(0) + 'K'
      },
      contractAddress: `${token.ticker}_pump_${Math.random().toString(36).substring(7)}`
    });
  });

  return tokens;
};

export const mockWebSocketUpdate = (token) => {
  const priceChange = (Math.random() - 0.5) * 0.02;
  const newPrice = parseFloat(token.price) * (1 + priceChange);
  
  return {
    ...token,
    price: newPrice.toFixed(2),
    priceUSD: (parseFloat(token.priceUSD) * (1 + priceChange)).toFixed(4),
    marketCap: Math.floor(token.marketCap * (1 + priceChange * 0.5)),
    volume: Math.floor(token.volume * (1 + Math.random() * 0.1)),
    metrics: {
      ...token.metrics,
      change5m: (parseFloat(token.metrics.change5m) + (Math.random() - 0.5) * 5).toFixed(0)
    },
    lastUpdate: Date.now()
  };
};
