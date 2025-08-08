import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCw, 
  Lock, 
  Star, 
  MoreVertical,
FlaskConical ,
AppWindow,
  X,
  User
  
} from 'lucide-react';
import { Page_content } from './Page_content';
import { Navbar } from '../layout/Navbar';


const ChromeBrowserMockup = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const tabs = [
    { id: 0, title: 'New Tab', url: 'chrome://newtab/', favicon: '🏠' },
    { id: 1, title: 'Example Domain - Learn...', url: 'https://example.com', favicon: '🌐' },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gray-200">
  
      <div className="w-full max-w-7xl h-[900px] bg-white rounded-t-lg shadow-2xl overflow-hidden border border-gray-300">
        <Navbar/>
        <div className="flex flex-col h-full">
          
        

    
          <div className="flex items-center px-3 py-2 bg-white border-b border-gray-200" style={{ height: '48px' }}>
   
            <div className="flex items-center mr-4 space-x-1">
              <button className="flex items-center justify-center w-8 h-8 transition-colors rounded-full hover:bg-gray-100">
                <ArrowLeft size={18} className="text-gray-700" />
              </button>
              <button className="flex items-center justify-center w-8 h-8 transition-colors rounded-full hover:bg-gray-100">
                <ArrowRight size={18} className="text-gray-400" />
              </button>
              <button className="flex items-center justify-center w-8 h-8 transition-colors rounded-full hover:bg-gray-100">
                <RotateCw size={16} className="text-gray-700" />
              </button>
            </div>

            <div className="flex-1 max-w-5xl">
              <div className="relative">
                <div className="flex items-center px-4 py-2 transition-all duration-200 border border-gray-200 rounded-full bg-gray-50 hover:bg-white hover:shadow-md hover:border-gray-300">
                  <Lock size={16} className="flex-shrink-0 mr-3 text-green-600" />
                  <div className="flex-1 text-sm font-normal text-gray-800">
                    {tabs[activeTab].url}
                  </div>
                  <div className="flex items-center ml-3 space-x-2">
                    <Star size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
                  
                  </div>
                </div>
              </div>
            </div>

          
            <div className="flex items-center ml-4">
              <button className="flex items-center justify-center w-8 h-8 transition-colors rounded-full hover:bg-gray-100">
                
                 <User size={24} className="text-black" />
                
                 
              </button>
               <button className="flex items-center justify-center w-8 h-8 transition-colors rounded-full hover:bg-gray-100">
                
            <MoreVertical size={18} className="text-gray-700" />
                 
              </button>
            </div>
          </div>

        
          <div className="px-3 py-1 text-xs ">
            <div className='flex justify-end p-4 gap-4 text-[16px]'>
                <p>gmail</p>
                <p>Imges</p>
                <FlaskConical size={24} className="text-black" />
                
                <AppWindow size={24} className="text-black" />
            </div>
          </div>

        

          <Page_content/>
          
        </div>
      </div>
    </div>
  );
};

export default ChromeBrowserMockup;