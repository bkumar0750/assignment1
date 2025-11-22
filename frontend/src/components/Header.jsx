import React from 'react';
import { Search, ChevronDown, Home, Star, TrendingUp, Wallet, Bell, Settings, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Header = () => {
  return (
    <header className="bg-[#0a0a0f] border-b border-gray-800 sticky top-0 z-50">
      {/* Top Navigation */}
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo and Main Nav */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="text-blue-500 font-bold text-xl">AXIOM</div>
            <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded">Pro</span>
          </div>

          <nav className="flex items-center gap-6">
            <button className="text-gray-400 hover:text-white text-sm transition-colors">
              Discover
            </button>
            <button className="text-white text-sm font-semibold">
              Pulse
            </button>
            <button className="text-gray-400 hover:text-white text-sm transition-colors">
              Trackers
            </button>
            <button className="text-gray-400 hover:text-white text-sm transition-colors">
              Perpetuals
            </button>
            <button className="text-gray-400 hover:text-white text-sm transition-colors">
              Yield
            </button>
            <button className="text-gray-400 hover:text-white text-sm transition-colors">
              Vision
            </button>
            <button className="text-gray-400 hover:text-white text-sm transition-colors">
              Portfolio
            </button>
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Search by token or CA..."
              className="w-64 pl-10 bg-gray-900 border-gray-800 text-white placeholder:text-gray-500 h-9"
            />
            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 text-xs">/</span>
          </div>

          {/* SOL Selector */}
          <Button variant="ghost" className="text-gray-400 hover:text-white gap-1 h-9">
            <span className="text-blue-500">≡</span> SOL <ChevronDown className="w-4 h-4" />
          </Button>

          {/* Deposit Button */}
          <Button className="bg-blue-600 hover:bg-blue-700 text-white h-9 px-6">
            Deposit
          </Button>

          {/* Icons */}
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-9 w-9">
            <Star className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-9 w-9">
            <Bell className="w-4 h-4" />
          </Button>

          {/* Wallet Info */}
          <Button variant="ghost" className="text-gray-400 hover:text-white gap-2 h-9">
            <Wallet className="w-4 h-4" />
            <span className="text-xs">= 0</span>
          </Button>

          <Button variant="ghost" className="text-gray-400 hover:text-white gap-2 h-9">
            <div className="text-blue-500 text-xs">💎 0</div>
            <ChevronDown className="w-4 h-4" />
          </Button>

          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-9 w-9">
            <User className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Secondary Nav */}
      <div className="flex items-center justify-between px-6 py-2 border-t border-gray-800">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-8 w-8">
            <Home className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-8 w-8">
            <Star className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-8 w-8">
            <TrendingUp className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-white text-lg font-bold">Pulse</div>
          <Button variant="ghost" className="text-gray-400 hover:text-white gap-1 h-8">
            <span className="text-blue-500">≡</span>
            Display <ChevronDown className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-8 w-8">
            <Settings className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-8 w-8">
            💾
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-8 w-8">
            🔊
          </Button>
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white h-8 w-8">
            🎯
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
