import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="relative bg-[#0f1012] rounded-lg p-3 border border-gray-800/50 animate-pulse">
      {/* Header Section */}
      <div className="flex items-start gap-3 mb-3">
        {/* Avatar Skeleton */}
        <div className="w-16 h-16 rounded-full bg-gray-800" />
        
        {/* Info Skeleton */}
        <div className="flex-1">
          <div className="h-4 bg-gray-800 rounded w-24 mb-2" />
          <div className="h-3 bg-gray-800 rounded w-16 mb-2" />
          <div className="flex gap-3">
            <div className="h-4 w-4 bg-gray-800 rounded" />
            <div className="h-4 w-4 bg-gray-800 rounded" />
            <div className="h-4 w-4 bg-gray-800 rounded" />
            <div className="h-4 w-4 bg-gray-800 rounded" />
          </div>
        </div>
        
        {/* Market Cap Skeleton */}
        <div className="text-right">
          <div className="h-3 bg-gray-800 rounded w-12 mb-2" />
          <div className="h-4 bg-gray-800 rounded w-16 mb-2" />
          <div className="h-3 bg-gray-800 rounded w-12 mb-2" />
          <div className="h-3 bg-gray-800 rounded w-12" />
        </div>
      </div>
      
      {/* Stats Row Skeleton */}
      <div className="flex gap-2 mb-3">
        <div className="h-3 bg-gray-800 rounded w-16" />
        <div className="h-3 bg-gray-800 rounded w-16" />
        <div className="h-3 bg-gray-800 rounded w-16" />
      </div>
      
      {/* Metrics Skeleton */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="text-center">
            <div className="h-4 bg-gray-800 rounded w-12 mx-auto mb-1" />
            <div className="h-3 bg-gray-800 rounded w-8 mx-auto" />
          </div>
        ))}
      </div>
      
      {/* Progress Bar Skeleton */}
      <div className="mb-3">
        <div className="h-1 bg-gray-800 rounded-full w-full" />
      </div>
      
      {/* Footer Skeleton */}
      <div className="flex justify-between items-center">
        <div className="h-3 bg-gray-800 rounded w-32" />
        <div className="h-6 bg-gray-800 rounded-full w-20" />
      </div>
    </div>
  );
};

export default SkeletonCard;
