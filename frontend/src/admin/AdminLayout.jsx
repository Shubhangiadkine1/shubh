// src/admin/layouts/AdminLayout.jsx
import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { 
    Users, Clock, FileText, CreditCard, LayoutDashboard,
    BarChart3, RefreshCw, Download, Filter, Home
} from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';

const AdminLayout = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [notifications] = useState([
        { id: 1, text: 'New user registration', time: '5 min ago' },
        { id: 2, text: 'Document pending verification', time: '1 hour ago' },
        { id: 3, text: 'Large transaction detected', time: '2 hours ago' }
    ]);

    const handleLogout = () => {
        logout();
        navigate('/login');
        toast.success('Logged out successfully');
    };

    // Navigation items for sidebar
    const navItems = [
        { path: '/admin', icon: <LayoutDashboard size={20} />, text: 'Dashboard', exact: true },
        { path: '/admin/users', icon: <Users size={20} />, text: 'Users', badge: { count: 3 } },
        { path: '/admin/pending', icon: <Clock size={20} />, text: 'Pending Approvals', badge: { count: 5 } },
        { path: '/admin/documents', icon: <FileText size={20} />, text: 'KYC Documents' },
        { path: '/admin/accounts', icon: <CreditCard size={20} />, text: 'Bank Accounts' },
    ];



    // Get current page title
    const getPageTitle = () => {
        const item = navItems.find(item => 
            item.path === location.pathname || 
            location.pathname.startsWith(item.path)
        );
        return item ? item.text : 'Admin Panel';
    };

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <Sidebar 
                isOpen={sidebarOpen}
                navItems={navItems}
            />

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <Header
                    title={getPageTitle()}
                    user={user}
                    onLogout={handleLogout}
                    onMenuClick={() => setSidebarOpen(!sidebarOpen)}
                    showSearch={true}
                    showNotifications={true}
                    searchPlaceholder="Search users, accounts, transactions..."
                    searchValue={searchTerm}
                    onSearchChange={setSearchTerm}
                    notifications={notifications}
                    onToggle={() => setSidebarOpen(!sidebarOpen)}
                    isOpen={sidebarOpen}
               
                />

                {/* Page Content */}
                <div className="flex-1  px-6 py-5 h-screen overflow-y-auto">
                    <Outlet context={{ searchTerm }} />
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;