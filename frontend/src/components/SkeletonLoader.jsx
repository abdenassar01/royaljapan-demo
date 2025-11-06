import React from 'react';

const SkeletonLoader = ({ type = 'card', count = 3 }) => {
  const CardSkeleton = () => (
    <div className="animate-pulse">
      <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
    </div>
  );

  const TableSkeleton = () => (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded mb-2"></div>
      {[...Array(count)].map((_, i) => (
        <div key={i} className="h-12 bg-gray-100 rounded mb-1"></div>
      ))}
    </div>
  );

  const ProductSkeleton = () => (
    <div className="animate-pulse list-item">
      <div className="list-item-thumb bg-gray-200 h-64"></div>
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2 mt-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
    </div>
  );

  const renderSkeleton = () => {
    switch (type) {
      case 'table':
        return <TableSkeleton />;
      case 'product':
        return <ProductSkeleton />;
      default:
        return <CardSkeleton />;
    }
  };

  return (
    <div className="skeleton-loader">
      {[...Array(count)].map((_, index) => (
        <div key={index} className="mb-4">
          {renderSkeleton()}
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;