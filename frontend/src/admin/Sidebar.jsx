// src/admin/components/Sidebar.jsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {  Home, X, Menu,} from 'lucide-react';

const Sidebar = ({ 
    isOpen, 
    navItems = [],

}) => {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <div  className={`${isOpen ? 'w-64' : 'w-20'}  sticky top-0 bg-slate-950  transition-all duration-300 shadow-xl h-screen `}>
            {/* Logo Area */}
            <div className={`p-4 flex gap-6 items-center `}>
              
                     <h1 className="text-xl font-bold flex  gap-2">
                        <Home  size={24} className='w-12 h-12 bg-slate-800 p-2 rounded-xl text-white' />
                         {isOpen && (
                        <div>
                            <span className="text-white ">State Bank</span>
                            <p className="text-xs text-slate-400 mt-0.5">Admin</p>
                        </div>
                         )}
                    </h1>
               
            
            </div>

            {/* Navigation */}
            <nav className="mt-6 px-2">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path || 
                                    (item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path));
                    
                    return (
                        <button
                            key={item.path}
                            onClick={() => {
                                navigate(item.path);
                                item.onClick?.();
                            }}
                            className={`w-full flex items-center ${isOpen ? 'justify-start' : 'justify-center'} px-4 py-3 mb-1 rounded-lg transition-colors ${
                                isActive ? 'bg-emerald-500/10 text-emerald-500' : 'text-slate-300 hover:bg-slate-800'
                            }`}
                            title={!isOpen ? item.text : ''}
                        >
                            <div className={`flex items-center gap-3 ${!isOpen && 'justify-center'}`}>
                                {item.icon}
                                {isOpen && (
                                    <span className="text-sm font-medium">{item.text}</span>
                                )}
                            </div>
                        </button>
                    );
                })}
            </nav>

        </div>
    );
};

export default Sidebar;