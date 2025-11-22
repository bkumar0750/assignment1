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
      <div className="flex gap-4 p-6 overflow-x-auto">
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
    </div>
  );
};

export default PulsePage;
