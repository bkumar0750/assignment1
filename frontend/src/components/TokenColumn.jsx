import React, { memo } from 'react';
import { ArrowUpDown, Filter, BarChart3 } from 'lucide-react';
import TokenCard from './TokenCard';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Badge } from './ui/badge';

const TokenColumn = memo(({ title, tokens, onSort, priceUpdates }) => {
  return (
    <div className="flex-1 min-w-[320px] max-w-[400px]">
      {/* Column Header */}
      <div className="bg-[#0a0a0f] border-b border-gray-800 p-4 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h2 className="text-white font-bold text-lg">{title}</h2>
            <Badge variant="secondary" className="bg-gray-800 text-gray-400 text-xs">
              {tokens.length}
            </Badge>
          </div>
        </div>

        {/* Sorting Controls */}
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-gray-400 hover:text-white h-7 text-xs"
          >
            ⚡ 0
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-7 text-xs gap-1">
                <BarChart3 className="w-3 h-3" />
                Sort
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-gray-900 border-gray-800">
              <DropdownMenuItem onClick={() => onSort('marketCap')} className="text-gray-300 hover:text-white">
                Market Cap
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSort('volume')} className="text-gray-300 hover:text-white">
                Volume
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSort('age')} className="text-gray-300 hover:text-white">
                Age
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSort('holders')} className="text-gray-300 hover:text-white">
                Holders
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-1">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-blue-500 hover:text-blue-400 h-7 text-xs px-2"
            >
              P1
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-400 hover:text-white h-7 text-xs px-2"
            >
              P2
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-400 hover:text-white h-7 text-xs px-2"
            >
              P3
            </Button>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-7 text-xs">
                <Filter className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-gray-900 border-gray-800">
              <DropdownMenuItem className="text-gray-300 hover:text-white">
                Min Market Cap
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-300 hover:text-white">
                Min Volume
              </DropdownMenuItem>
              <DropdownMenuItem className="text-gray-300 hover:text-white">
                Min Holders
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Token Cards */}
      <div className="space-y-3 p-4 max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar">
        {tokens.map((token) => (
          <TokenCard 
            key={token.id} 
            token={token} 
            isPriceUpdating={priceUpdates[token.id] && (Date.now() - priceUpdates[token.id] < 500)}
          />
        ))}
      </div>
    </div>
  );
});

TokenColumn.displayName = 'TokenColumn';

export default TokenColumn;
