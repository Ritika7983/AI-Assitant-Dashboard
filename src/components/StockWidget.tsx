import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCw, DollarSign } from 'lucide-react';
import { getStockPrice } from '../services/api';

interface Stock {
  symbol: string;
  price: string;
  change: string;
  changePercent: string;
}

const StockWidget: React.FC = () => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [symbols, setSymbols] = useState<string[]>(['AAPL', 'GOOGL', 'MSFT', 'TSLA']);
  const [newSymbol, setNewSymbol] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchStocks = async () => {
      setLoading(true);
      try {
        const promises = symbols.map(symbol => getStockPrice(symbol));
        const results = await Promise.all(promises);
        setStocks(results);
      } catch (error) {
        console.error('Error fetching stocks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStocks();
    const interval = setInterval(fetchStocks, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, [symbols]);

  const handleAddSymbol = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSymbol && !symbols.includes(newSymbol.toUpperCase())) {
      setSymbols([...symbols, newSymbol.toUpperCase()]);
      setNewSymbol('');
    }
  };

  const handleRemoveSymbol = (symbol: string) => {
    setSymbols(symbols.filter(s => s !== symbol));
  };

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const promises = symbols.map(symbol => getStockPrice(symbol));
      const results = await Promise.all(promises);
      setStocks(results);
    } catch (error) {
      console.error('Error fetching stocks:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="widget">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary-600" />
          Stock Prices
        </h2>
        <button
          onClick={handleRefresh}
          disabled={loading}
          className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <form onSubmit={handleAddSymbol} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newSymbol}
            onChange={(e) => setNewSymbol(e.target.value.toUpperCase())}
            className="input flex-1 text-sm"
            placeholder="Add symbol (e.g., AAPL)"
            maxLength={5}
          />
          <button type="submit" className="btn-primary text-sm">
            Add
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {stocks.map((stock) => {
          const change = parseFloat(stock.change);
          const isPositive = change >= 0;
          return (
            <div
              key={stock.symbol}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
            >
              <div className="flex-1">
                <div className="font-bold text-gray-900 dark:text-white">{stock.symbol}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  ${stock.price}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className={`text-right ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  <div className="flex items-center gap-1 font-semibold">
                    {isPositive ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {isPositive ? '+' : ''}{stock.change} ({isPositive ? '+' : ''}{stock.changePercent}%)
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveSymbol(stock.symbol)}
                  className="ml-2 text-gray-400 hover:text-red-600 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StockWidget;

