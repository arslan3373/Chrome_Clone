import React from 'react';
import { Plus, X, Cross } from 'lucide-react';

export const Navbar = () => {
  return (
    <>
  
      <div className="flex items-center justify-between px-2 bg-yellow-100 border-b border-gray-200 h-9">
        <div className="flex items-center space-x-1">
          
          <div className="flex items-center h-8 min-w-0 px-3 bg-white border border-gray-300 rounded-t-lg max-w-48">
            <div className="flex-shrink-0 w-4 h-4 mr-2 bg-black rounded-full"></div>
            <span className="text-sm text-gray-700 truncate">New Tab</span>
            <button className="ml-2 hover:bg-gray-100 rounded p-0.5">
              <X size={12} className="text-gray-500" />
            </button>
          </div>
          
         
          
        
          <button className="p-1 rounded hover:bg-gray-200">
            <Plus size={14} className="text-gray-600" />
          </button>
        </div>
        
        <div className="text-sm font-normal text-gray-700"></div>
        
        <div className="flex items-center space-x-3">
          <button className="flex gap-4 p-3 rounded hover:bg-pink-200">
            <p className='mt-[-2px] text-3xl font-bold'>-</p>
            
          </button>
           <button className="flex gap-4 p-4 rounded hover:bg-red-400 hover:text-white">
            
           <X size={24} className="text-gray-500" />
          </button>
        </div>
      </div>
      
    
    </>
  );
};