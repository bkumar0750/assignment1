import { createSlice } from '@reduxjs/toolkit';
import { generateMockTokens } from '../mockData';

const initialState = {
  tokens: generateMockTokens(),
  selectedCategory: 'newPairs',
  sortBy: 'marketCap',
  sortOrder: 'desc',
  filters: {
    minMarketCap: 0,
    maxMarketCap: Infinity,
    minVolume: 0
  },
  loading: false,
  priceUpdates: {}
};

const tokenSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    updateTokenPrice: (state, action) => {
      const { id, price, marketCap, volume, metrics } = action.payload;
      const tokenIndex = state.tokens.findIndex(t => t.id === id);
      if (tokenIndex !== -1) {
        state.tokens[tokenIndex] = {
          ...state.tokens[tokenIndex],
          price,
          marketCap,
          volume,
          metrics
        };
        state.priceUpdates[id] = Date.now();
      }
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSortBy: (state, action) => {
      const { sortBy, sortOrder } = action.payload;
      state.sortBy = sortBy;
      state.sortOrder = sortOrder;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

export const { 
  updateTokenPrice, 
  setSelectedCategory, 
  setSortBy, 
  setFilters, 
  setLoading 
} = tokenSlice.actions;

export default tokenSlice.reducer;
