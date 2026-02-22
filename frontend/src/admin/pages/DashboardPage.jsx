// src/admin/pages/DashboardPage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Users, CreditCard, Clock, CheckCircle, Ban, UserCheck } from 'lucide-react';

const DashboardPage = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalAccounts: 0,
        pendingApprovals: 0,
        verifiedDocs: 0,
        activeAccounts: 0,
        closedAccounts: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [usersRes, accountsRes, pendingRes] = await Promise.all([
                axios.get('http://localhost:5000/api/admin/users'),
                axios.get('http://localhost:5000/api/admin/all-accounts'),
                axios.get('http://localhost:5000/api/admin/pending-accounts')
            ]);

            const users = usersRes.data;
            const accounts = accountsRes.data;
            const pending = pendingRes.data;

            setStats({
                totalUsers: users.length,
                totalAccounts: accounts.length,
                pendingApprovals: pending.length,
                verifiedDocs: users.filter(u => u.isAadharVerified && u.isPanVerified).length,
                activeAccounts: accounts.filter(a => a.status === 'active').length,
                closedAccounts: accounts.filter(a => a.status === 'closed').length
            });
            setLoading(false);
        } catch (error) {
            toast.error('Failed to fetch stats');
            setLoading(false);
        }
    };

    const StatCard = ({ title, value, icon, color }) => {
        const colors = {
            blue: 'bg-blue-50 text-blue-600',
            green: 'bg-green-50 text-green-600',
            orange: 'bg-orange-50 text-orange-600',
            purple: 'bg-purple-50 text-purple-600',
            red: 'bg-red-50 text-red-600'
        };

        return (
            <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-600 mb-1">{title}</p>
                        <p className="text-2xl font-bold text-slate-900">{value}</p>
                    </div>
                    <div className={`w-12 h-12 ${colors[color]} rounded-lg flex items-center justify-center`}>
                        {icon}
                    </div>
                </div>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Total Users"
                    value={stats.totalUsers}
                    icon={<Users size={20} />}
                    color="blue"
                />
                <StatCard
                    title="Total Accounts"
                    value={stats.totalAccounts}
                    icon={<CreditCard size={20} />}
                    color="green"
                />
                <StatCard
                    title="Pending Approvals"
                    value={stats.pendingApprovals}
                    icon={<Clock size={20} />}
                    color="orange"
                />
                <StatCard
                    title="Verified Documents"
                    value={stats.verifiedDocs}
                    icon={<CheckCircle size={20} />}
                    color="purple"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <StatCard
                    title="Active Accounts"
                    value={stats.activeAccounts}
                    icon={<UserCheck size={20} />}
                    color="green"
                />
                <StatCard
                    title="Closed Accounts"
                    value={stats.closedAccounts}
                    icon={<Ban size={20} />}
                    color="red"
                />
            </div>
        </div>
    );
};

export default DashboardPage;