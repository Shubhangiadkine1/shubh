// src/admin/pages/PendingPage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { CheckCircle, Search, RefreshCw } from 'lucide-react';

const PendingPage = () => {
    const [pendingAccounts, setPendingAccounts] = useState([]);
    const [filteredAccounts, setFilteredAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchPendingAccounts();
    }, []);

    useEffect(() => {
        filterAccounts();
    }, [searchTerm, pendingAccounts]);

    const fetchPendingAccounts = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/admin/pending-accounts');
            console.log('Fetched pending accounts:', data);
            setPendingAccounts(data);
            setFilteredAccounts(data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to fetch pending accounts');
            setLoading(false);
        }
    };

    const filterAccounts = () => {
        const filtered = pendingAccounts.filter(acc =>
            acc.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            acc.accountNumber?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredAccounts(filtered);
    };

    const handleApproveAccount = async (accountId) => {
        try {
            await axios.put(`http://localhost:5000/api/accounts/${accountId}/approve`);
            setPendingAccounts(pendingAccounts.filter(acc => acc._id !== accountId));
            toast.success('Account approved successfully');
        } catch (error) {
            toast.error('Failed to approve account');
        }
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
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-900">Pending Approvals</h1>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-64"
                        />
                    </div>
                    <button onClick={fetchPendingAccounts} className="p-2 hover:bg-slate-100 rounded-lg">
                        <RefreshCw size={18} className="text-slate-600" />
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">User</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Account Number</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {filteredAccounts.map(account => (
                                <tr key={account._id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-medium">{account.userId?.name}</td>
                                    <td className="px-6 py-4 font-mono">{account.accountNumber}</td>
                                    <td className="px-6 py-4 capitalize">{account.accountType}</td>
                                    <td className="px-6 py-4">{new Date(account.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => handleApproveAccount(account._id)}
                                            className="p-2 hover:bg-green-50 text-green-600 rounded-lg"
                                            title="Approve Account"
                                        >
                                            <CheckCircle size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredAccounts.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-slate-500">No pending accounts found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PendingPage;