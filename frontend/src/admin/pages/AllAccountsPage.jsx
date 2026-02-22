// src/admin/pages/AllAccountsPage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Search, RefreshCw, Ban, Trash2, CreditCard } from 'lucide-react';

const AllAccountsPage = () => {
    const [accounts, setAccounts] = useState([]);
    const [filteredAccounts, setFilteredAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
    const [showCancelConfirm, setShowCancelConfirm] = useState(null);

    useEffect(() => {
        fetchAccounts();
    }, []);

    useEffect(() => {
        filterAccounts();
    }, [searchTerm, accounts]);

    const fetchAccounts = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/admin/all-accounts');
            setAccounts(data);
            setFilteredAccounts(data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to fetch accounts');
            setLoading(false);
        }
    };

    const filterAccounts = () => {
        const filtered = accounts.filter(acc =>
            acc.accountNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            acc.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            acc.userId?.email?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredAccounts(filtered);
    };

    // DELETE ACCOUNT LOGIC - ONLY HERE!
    const handleDeleteAccount = async (accountId) => {
        try {
            await axios.delete(`http://localhost:5000/api/admin/accounts/${accountId}`);
            toast.success('Account deleted successfully');
            fetchAccounts();
            setShowDeleteConfirm(null);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete account');
            setShowDeleteConfirm(null);
        }
    };

    // CANCEL ACCOUNT LOGIC - ONLY HERE!
    const handleCancelAccount = async (account) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/users/${account.userId?._id}/accounts/${account._id}/cancel`);
            toast.success('Account cancelled successfully');
            fetchAccounts();
            setShowCancelConfirm(null);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to cancel account');
            setShowCancelConfirm(null);
        }
    };

    const Badge = ({ status, text }) => {
        const styles = {
            active: 'bg-green-100 text-green-800',
            pending: 'bg-yellow-100 text-yellow-800',
            closed: 'bg-slate-100 text-slate-600',
            suspended: 'bg-red-100 text-red-800'
        };

        return (
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || styles.pending}`}>
                {text}
            </span>
        );
    };

    const ActionButton = ({ icon, onClick, color, tooltip }) => {
        const colors = {
            red: 'hover:bg-red-50 text-red-600',
            orange: 'hover:bg-orange-50 text-orange-600'
        };

        return (
            <button
                onClick={onClick}
                className={`p-2 rounded-lg transition-colors ${colors[color]}`}
                title={tooltip}
            >
                {icon}
            </button>
        );
    };

    const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message, details }) => {
        if (!isOpen) return null;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-xl p-6 max-w-md w-full">
                    <h3 className="text-xl font-semibold mb-4">{title}</h3>
                    <p className="text-slate-600 mb-4">{message}</p>
                    <div className="bg-slate-50 p-4 rounded-lg mb-4">
                        {details.map((detail, i) => (
                            <p key={i} className="text-sm text-slate-600">
                                {detail.label}: <span className="font-medium">{detail.value}</span>
                            </p>
                        ))}
                    </div>
                    <div className="flex gap-3">
                        <button onClick={onConfirm} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg">
                            Confirm
                        </button>
                        <button onClick={onClose} className="flex-1 px-4 py-2 bg-slate-100 rounded-lg">
                            Cancel
                        </button>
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
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-900">All Accounts</h1>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search accounts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-64"
                        />
                    </div>
                    <button onClick={fetchAccounts} className="p-2 hover:bg-slate-100 rounded-lg">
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
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Balance</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {filteredAccounts.map(account => (
                                <tr key={account._id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4">
                                        <p className="font-medium">{account.userId?.name || 'N/A'}</p>
                                        <p className="text-sm text-slate-500">{account.userId?.email || 'N/A'}</p>
                                    </td>
                                    <td className="px-6 py-4 font-mono">{account.accountNumber}</td>
                                    <td className="px-6 py-4 capitalize">{account.accountType}</td>
                                    <td className="px-6 py-4 font-medium">₹{account.balance?.toLocaleString() || 0}</td>
                                    <td className="px-6 py-4">
                                        <Badge
                                            status={account.status}
                                            text={account.status === 'active' ? 'Active' : 
                                                  account.status === 'pending' ? 'Pending' : 
                                                  account.status === 'closed' ? 'Closed' : 'Suspended'}
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            {/* Cancel Button - for active accounts with zero balance */}
                                            {account.status === 'active' && account.balance === 0 && (
                                                <ActionButton
                                                    icon={<Ban size={16} />}
                                                    onClick={() => setShowCancelConfirm(account)}
                                                    color="orange"
                                                    tooltip="Cancel Account"
                                                />
                                            )}
                                            
                                            {/* DELETE BUTTON - for accounts with zero balance */}
                                            {account.balance === 0 && (
                                                <ActionButton
                                                    icon={<Trash2 size={16} />}
                                                    onClick={() => setShowDeleteConfirm(account)}
                                                    color="red"
                                                    tooltip="Delete Account"
                                                />
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredAccounts.length === 0 && (
                        <div className="text-center py-12">
                            <CreditCard size={48} className="mx-auto text-slate-400 mb-4" />
                            <p className="text-slate-500">No accounts found</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            <ConfirmationModal
                isOpen={!!showDeleteConfirm}
                onClose={() => setShowDeleteConfirm(null)}
                onConfirm={() => handleDeleteAccount(showDeleteConfirm._id)}
                title="Delete Account"
                message="Are you sure you want to delete this account? This action cannot be undone!"
                details={[
                    { label: 'Account Number', value: showDeleteConfirm?.accountNumber },
                    { label: 'User', value: showDeleteConfirm?.userId?.name },
                    { label: 'Balance', value: `₹${showDeleteConfirm?.balance}` }
                ]}
            />

            {/* Cancel Confirmation Modal */}
            <ConfirmationModal
                isOpen={!!showCancelConfirm}
                onClose={() => setShowCancelConfirm(null)}
                onConfirm={() => handleCancelAccount(showCancelConfirm)}
                title="Cancel Account"
                message="Are you sure you want to cancel this account? The account will be closed but data preserved."
                details={[
                    { label: 'Account Number', value: showCancelConfirm?.accountNumber },
                    { label: 'User', value: showCancelConfirm?.userId?.name },
                    { label: 'Balance', value: `₹${showCancelConfirm?.balance}` }
                ]}
            />
        </div>
    );
};

export default AllAccountsPage;