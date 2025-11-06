import React from 'react';

const ErrorMessage = ({
  message = 'データの読み込みに失敗しました。',
  onRetry = null,
  showIcon = true
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      {showIcon && (
        <div className="text-red-500 mb-4">
          <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      )}
      <p className="text-red-600 text-lg font-medium mb-2">{message}</p>
      <p className="text-gray-500 text-sm mb-4">
        再試行しても問題が解決しない場合は、管理者にお問い合わせください。
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          再試行
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;