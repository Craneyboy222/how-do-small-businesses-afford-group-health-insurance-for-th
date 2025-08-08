import React from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const Loading: React.FC = () => (
  <div className="flex justify-center items-center h-full" aria-live="polite" aria-busy="true">
    <AiOutlineLoading3Quarters className="animate-spin text-gray-500" size={24} />
    <span className="ml-2 text-gray-500">Loading...</span>
  </div>
);

export default Loading;
