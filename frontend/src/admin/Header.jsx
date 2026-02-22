// src/admin/components/Header.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search, Bell, ChevronDown, LogOut, Settings,
    User, HelpCircle, Moon, Sun, Menu, X
} from 'lucide-react';

const Header = ({
    user = null,
    isOpen,
    onLogout,
    showSearch = true,
    showNotifications = true,
    onToggle,
    searchValue = '',
    onSearchChange,
    notifications = [],
}) => {
    const navigate = useNavigate();
    const [profileDropdown, setProfileDropdown] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);


    return (
        <header className={` px-4 md:px-6 py-3 sticky top-0 z-20 border-b border-slate-200 bg-white`}>
            <div className="flex items-center justify-between w-full">
                {/* Left Section - Title and Menu */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-3">
                        <button onClick={onToggle}
                            className={`p-1 w-12 h-12 flex items-center justify-center text-slate-600 bg-slate-100 border border-slate-200 rounded-xl transition-colors ${!isOpen && 'mx-auto'}`}
                        >
                            {isOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>

                    {/* Center Section - Search */}
                    {showSearch && (
                        <div className="hidden md:block flex-1 max-w-7xl mx-auto">
                            <div className="relative">
                                <Search className={`absolute left-3 top-1/2 transform text-slate-600 -translate-y-1/2 `} size={18} />
                                <input
                                    type="text"
                                    placeholder="Search Here..."
                                    value={searchValue}
                                    onChange={(e) => onSearchChange?.(e.target.value)}
                                    className='w-full pl-10 pr-4 py-3 rounded-3xl  border border-slate-200 focus:outline-none focus:ring-3 focus:border-emerald-500 focus:ring-emerald-500/20 transition-colors'
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Section - Icons & Profile */}
                <div className="flex items-center gap-2">


                    <div className="relative">
                        <button
                            onClick={() => setNotificationsOpen(!notificationsOpen)}
                            className="p-2 rounded-lg transition-colors relative"
                        >
                            <Bell size={20}
                                className={`w-11 h-11 bg-slate-100 border border-slate-200 p-2 rounded-xl text-slate-600 transition-transform duration-200`}
                            />

                            {notifications.length > 0 && (
                                <span className="absolute top-4 right-5 w-2 h-2 bg-red-500 rounded-full"></span>
                            )}
                        </button>

                        {/* Animated Dropdown */}
                        <div
                            className={`
      absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl  z-50 border border-slate-200
      transform transition-all duration-200 ease-out origin-top-right
      ${notificationsOpen
                                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}
    `}
                        >
                            <div className="px-4 py-2 border-b border-slate-200">
                                <p className="font-semibold text-slate-800">Notifications</p>
                            </div>

                            <div className="max-h-96 overflow-y-auto">
                                {notifications.length > 0 ? (
                                    notifications.map((notif, index) => (
                                        <div
                                            key={index}
                                            className="px-4 py-3 hover:bg-slate-50 cursor-pointer border-b border-slate-200 last:border-0 transition-colors"
                                        >
                                            <p className="text-sm text-slate-800">{notif.text}</p>
                                            <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-slate-500 text-center py-4">
                                        No notifications
                                    </p>
                                )}
                            </div>

                        </div>
                    </div>

                    {/* Profile Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setProfileDropdown(!profileDropdown)}
                            className="flex items-center gap-2 md:gap-3 rounded-xl bg-slate-100 border border-slate-200 p-2 transition-colors"
                        >
                            <div className="w-9 h-9 bg-linear-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-semibold">
                                <img src={user?.profilePhoto || '/default-avatar.png'} alt="Profile" className="w-9 h-9 rounded-full object-cover" />
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-sm font-medium">
                                    {user?.name || 'Admin'}
                                </p>
                                <p className="text-xs text-slate-500">
                                    {user?.role || 'Administrator'}
                                </p>
                            </div>
                            <ChevronDown
                                size={16}
                                className={`text-slate-500 hidden md:block transition-transform duration-200 ${profileDropdown ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {/* Animated Dropdown */}
                        <div
                            className={`
      absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200 z-50
      transform transition-all duration-200 ease-out origin-top-right
      ${profileDropdown
                                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}
    `}
                        >
                            <button
                                onClick={() => navigate('/admin/profile')}
                                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                            >
                                <User size={16} /> Profile
                            </button>

                            <button
                                onClick={() => navigate('/admin/settings')}
                                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                            >
                                <Settings size={16} /> Settings
                            </button>

                            <div className="border-t border-slate-200 "></div>

                            <button
                                onClick={onLogout}
                                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Search - Visible only on mobile */}
            {showSearch && (
                <div className="md:hidden mt-3">
                    <div className="relative">
                        <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500`} size={18} />
                        <input
                            type="text"
                            placeholder="Search Here..."
                            value={searchValue}
                            onChange={(e) => onSearchChange?.(e.target.value)}
                            className='w-full pl-10 pr-4 py-3 rounded-3xl  border border-slate-200 focus:outline-none focus:ring-3 focus:border-emerald-500 focus:ring-emerald-500/20 transition-colors'
                        />
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;