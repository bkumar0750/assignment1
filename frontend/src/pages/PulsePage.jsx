import React, { useEffect, useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import TokenColumn from '../components/TokenColumn';
import Header from '../components/Header';
import { updateTokenPrice, setSortBy } from '../store/tokenSlice';
import { mockWebSocketUpdate } from '../mockData';

const PulsePage = () => {
  const dispatch = useDispatch();
  const { tokens, priceUpdates } = useSelector((state) => state.tokens);
  
  // Categorize tokens
  const newPairs = tokens.filter(t => t.category === 'newPairs');
  const finalStretch = tokens.filter(t => t.category === 'finalStretch');
  const migrated = tokens.filter(t => t.category === 'migrated');

  // Simulate WebSocket price updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update random token
      const randomToken = tokens[Math.floor(Math.random() * tokens.length)];
      if (randomToken) {
        const updatedToken = mockWebSocketUpdate(randomToken);
        dispatch(updateTokenPrice({
          id: updatedToken.id,
          price: updatedToken.price,
          marketCap: updatedToken.marketCap,
          volume: updatedToken.volume,
          metrics: updatedToken.metrics
        }));
      }
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [tokens, dispatch]);

  const handleSort = useCallback((sortType) => {
    dispatch(setSortBy({ sortBy: sortType, sortOrder: 'desc' }));
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Header />
      
      {/* Main Content */}
      <div className="flex gap-4 p-4 md:p-6 overflow-x-auto pb-20">
        <TokenColumn 
          title="New Pairs" 
          tokens={newPairs} 
          onSort={handleSort}
          priceUpdates={priceUpdates}
        />
        <TokenColumn 
          title="Final Stretch" 
          tokens={finalStretch} 
          onSort={handleSort}
          priceUpdates={priceUpdates}
        />
        <TokenColumn 
          title="Migrated" 
          tokens={migrated} 
          onSort={handleSort}
          priceUpdates={priceUpdates}
        />
      </div>

      {/* Bottom Stats Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0a0a0f] border-t border-gray-800 px-6 py-3 flex items-center justify-between text-xs z-40">
        <div className="flex items-center gap-6">
          <button className="text-blue-500 hover:text-blue-400 flex items-center gap-1">
            ≡ PRESET 1
          </button>
          <div className="flex items-center gap-4 text-gray-500">
            <span className="flex items-center gap-1">
              ≡ 1 = 0
            </span>
            <span className="flex items-center gap-1">
              💰 Wallet
            </span>
            <span>X Twitter</span>
            <span>○ Discover</span>
            <span>✦ Pulse</span>
            <span>|| PnL</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6 text-gray-500">
          <div className="flex items-center gap-2">
            <span>🔄</span>
            <span className="text-white">$94.3K</span>
            <span className="text-blue-500">$310T</span>
            <span className="text-green-500">$139B/24</span>
          </div>
          <span>$STAX</span>
          <span className="flex items-center gap-1">
            📊 00:38 ⏱️ 00:37
          </span>
          <span className="text-green-500">● Connection is stable</span>
          <button className="text-white hover:text-gray-300">GLOBAL ▼</button>
        </div>
      </div>
    </div>
  );
};

export default PulsePage;
