import React, { memo, useState } from 'react';
import { Copy, Users, ExternalLink, MessageCircle, Search, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { Button } from './ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './ui/popover';
import { cn } from '../lib/utils';

const TokenCard = memo(({ token, isPriceUpdating }) => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(token.contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(1)}K`;
    return `$${num}`;
  };

  const formatAge = (minutes) => {
    if (minutes < 1) return '<1m';
    if (minutes < 60) return `${Math.floor(minutes)}m`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)}h`;
    return `${Math.floor(minutes / 1440)}d`;
  };

  const getMetricColor = (value) => {
    const num = parseFloat(value);
    if (num > 0) return 'text-green-500';
    if (num < 0) return 'text-red-500';
    return 'text-gray-400';
  };

  return (
    <div className="relative bg-[#0f1012] hover:bg-[#151618] transition-all duration-200 rounded-lg p-3 border border-gray-800/50 hover:border-gray-700 group">
      {/* Token Header */}
      <div className="flex items-start gap-3 mb-3">
        {/* Token Image */}
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-800 group-hover:border-blue-500/50 transition-colors">
            <img src={token.image} alt={token.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Token Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-white font-semibold text-sm truncate">{token.name}</h3>
            <span className="text-gray-500 text-xs truncate">{token.ticker}</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button onClick={handleCopy} className="text-gray-500 hover:text-white transition-colors">
                    <Copy className="w-3 h-3" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{copied ? 'Copied!' : 'Copy address'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          {/* Time Indicator */}
          <div className="flex items-center gap-1 text-cyan-400 text-xs mb-2">
            <Clock className="w-3 h-3" />
            <span>{formatAge(token.age)}</span>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <Users className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{token.holders} holders</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>View on Explorer</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Community Chat</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <Search className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Search Token</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        {/* Market Cap & Volume */}
        <div className="text-right flex-shrink-0">
          <div className="text-xs text-gray-500 mb-1">MC</div>
          <div className={cn(
            "text-white font-semibold text-sm mb-2 transition-colors duration-300",
            isPriceUpdating && "text-green-400"
          )}>
            {formatNumber(token.marketCap)}
          </div>
          <div className="text-xs text-gray-500 mb-1">V</div>
          <div className="text-gray-400 text-xs">{formatNumber(token.volume)}</div>
          <div className="text-gray-400 text-xs mt-1">{formatNumber(token.price)}</div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="flex items-center gap-2 text-xs mb-3">
        <Popover>
          <PopoverTrigger asChild>
            <button className="text-gray-500 hover:text-white">👤 {token.holders}</button>
          </PopoverTrigger>
          <PopoverContent className="w-48 bg-gray-900 border-gray-800">
            <div className="space-y-1">
              <p className="text-white">Holders: {token.holders}</p>
              <p className="text-gray-400 text-xs">Total unique wallets</p>
            </div>
          </PopoverContent>
        </Popover>

        <span className="text-gray-600">|</span>
        
        <Popover>
          <PopoverTrigger asChild>
            <button className="text-gray-500 hover:text-white">📊 {token.transactions}</button>
          </PopoverTrigger>
          <PopoverContent className="w-48 bg-gray-900 border-gray-800">
            <div className="space-y-1">
              <p className="text-white">Transactions: {token.transactions}</p>
              <p className="text-green-500 text-xs">Buys: {token.buys}</p>
              <p className="text-red-500 text-xs">Sells: {token.sells}</p>
            </div>
          </PopoverContent>
        </Popover>

        <span className="text-gray-600">|</span>
        <span className="text-gray-500">💰 0</span>
        <span className="text-gray-600">|</span>
        <span className="text-gray-500">🔒 0</span>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        <div className="text-center">
          <div className={cn("text-sm font-semibold", getMetricColor(token.metrics.change5m))}>
            {token.metrics.change5m > 0 && '+'}{token.metrics.change5m}%
          </div>
          <div className="text-gray-600 text-xs">5m</div>
        </div>
        <div className="text-center">
          <div className={cn("text-sm font-semibold", getMetricColor(token.metrics.change1h))}>
            {token.metrics.change1h > 0 && '+'}{token.metrics.change1h}%
          </div>
          <div className="text-gray-600 text-xs">1h</div>
        </div>
        <div className="text-center">
          <div className={cn("text-sm font-semibold", getMetricColor(token.metrics.change6h))}>
            {token.metrics.change6h > 0 && '+'}{token.metrics.change6h}%
          </div>
          <div className="text-gray-600 text-xs">6h</div>
        </div>
        <div className="text-center">
          <div className={cn("text-sm font-semibold", getMetricColor(token.metrics.change24h))}>
            {token.metrics.change24h > 0 && '+'}{token.metrics.change24h}%
          </div>
          <div className="text-gray-600 text-xs">24h</div>
        </div>
      </div>

      {/* Trust Score Bar */}
      <div className="mb-3">
        <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
            style={{ width: `${token.trustScore * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>F {token.trustScore.toFixed(3)}</span>
          <span>TX {token.fdv.toFixed(0)}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-600 truncate flex-1">{token.contractAddress}</div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-1.5 h-auto rounded-full flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          0.SOL
        </Button>
      </div>
    </div>
  );
});

TokenCard.displayName = 'TokenCard';

export default TokenCard;
