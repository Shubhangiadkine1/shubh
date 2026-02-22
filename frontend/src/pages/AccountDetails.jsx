// frontend/src/pages/AccountDetails.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
    ArrowLeft, 
    Wallet, 
    CreditCard, 
    Calendar, 
    ArrowUpRight, 
    ArrowDownLeft,
    RefreshCw,
    Download,
    Filter,
    Eye,
    EyeOff,
    User,
    Clock,
    FileText,
    Info,
    TrendingUp,
    TrendingDown,
    ChevronDown
} from 'lucide-react';

// Import reusable components
import CustomDropdown from '../components/UI/CustomDropdown';
import AnimatedModal from '../components/UI/AnimatedModal';
import TransactionCard from '../components/UI/TransactionCard';
import StatCard from '../components/UI/StatCard';
import ActionButton from '../components/UI/ActionButton';

function AccountDetails() {
    const { accountId } = useParams();
    const navigate = useNavigate();
    
    const [account, setAccount] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [filteredTransactions, setFilteredTransactions] = useState([]);
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [showTransactionModal, setShowTransactionModal] = useState(false);
    const [amount, setAmount] = useState('');
    const [action, setAction] = useState('deposit');
    const [loading, setLoading] = useState(false);
    const [showBalance, setShowBalance] = useState(true);
    const [filterType, setFilterType] = useState('all');
    const [dateRange, setDateRange] = useState('all');
    const [accountSummary, setAccountSummary] = useState({
        totalCredits: 0,
        totalDebits: 0,
        totalTransactions: 0
    });

    // Dropdown options
    const filterTypeOptions = [
        { value: 'all', label: 'All Transactions' },
        { value: 'deposit', label: 'Deposits' },
        { value: 'withdrawal', label: 'Withdrawals' },
        { value: 'transfer', label: 'Transfers' }
    ];

    const dateRangeOptions = [
        { value: 'all', label: 'All Time' },
        { value: 'today', label: 'Today' },
        { value: 'week', label: 'Last 7 Days' },
        { value: 'month', label: 'Last 30 Days' }
    ];

    useEffect(() => {
        fetchAccountDetails();
        fetchTransactions();
    }, [accountId]);

    useEffect(() => {
        if (transactions?.length) {
            filterTransactions();
            calculateSummary();
        }
    }, [transactions, filterType, dateRange]);

    const fetchAccountDetails = async () => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/accounts/my-accounts`);
            const selectedAccount = data.find(acc => acc._id === accountId);
            setAccount(selectedAccount);
        } catch (error) {
            toast.error('Failed to load account details');
        }
    };

    const fetchTransactions = async () => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/transactions/account/${accountId}`);
            if (data?.transactions) {
                setTransactions(data.transactions);
                setFilteredTransactions(data.transactions);
                if (data.summary) setAccountSummary(data.summary);
            }
        } catch (error) {
            toast.error('Failed to load transactions');
        }
    };

    const calculateSummary = () => {
        if (!filteredTransactions?.length) return;

        const credits = filteredTransactions
            .filter(t => t.type === 'deposit' || (t.type === 'transfer' && t.toAccount?._id === accountId))
            .reduce((sum, t) => sum + (t.amount || 0), 0);
        
        const debits = filteredTransactions
            .filter(t => t.type === 'withdrawal' || (t.type === 'transfer' && t.fromAccount?._id === accountId))
            .reduce((sum, t) => sum + (t.amount || 0), 0);

        setAccountSummary({
            totalCredits: credits,
            totalDebits: debits,
            totalTransactions: filteredTransactions.length
        });
    };

    const filterTransactions = () => {
        if (!transactions?.length) return;

        let filtered = [...transactions];

        if (filterType !== 'all') {
            filtered = filtered.filter(t => t.type === filterType);
        }

        const now = new Date();
        if (dateRange === 'today') {
            filtered = filtered.filter(t => 
                new Date(t.createdAt).toDateString() === now.toDateString()
            );
        } else if (dateRange === 'week') {
            const weekAgo = new Date(now.setDate(now.getDate() - 7));
            filtered = filtered.filter(t => new Date(t.createdAt) >= weekAgo);
        } else if (dateRange === 'month') {
            const monthAgo = new Date(now.setMonth(now.getMonth() - 1));
            filtered = filtered.filter(t => new Date(t.createdAt) >= monthAgo);
        }

        setFilteredTransactions(filtered);
    };

    const handleTransaction = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const endpoint = action === 'deposit' ? 'deposit' : 'withdraw';
            const { data } = await axios.post(`http://localhost:5000/api/transactions/${endpoint}`, {
                accountId,
                amount: Number(amount)
            });

            setAccount(prev => ({ ...prev, balance: data.newBalance }));
            await fetchTransactions();
            setAmount('');
            toast.success(`${action === 'deposit' ? 'Deposit' : 'Withdrawal'} of ₹${amount} successful!`);
            
        } catch (error) {
            toast.error(error.response?.data?.message || 'Transaction failed');
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2
        }).format(amount || 0);
    };

    if (!account) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-600 animate-pulse">Loading account details...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
            <ToastContainer 
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-all group mb-4"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Dashboard</span>
                    </button>
                </div>

                {/* Account Overview */}
                <div className="bg-linear-to-rrom-blue-600 via-indigo-600 to-purple-600 rounded-2xl shadow-xl mb-6 overflow-hidden animate-fadeIn">
                    <div className="p-6 text-white">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <p className="text-blue-100 text-sm">Account Type</p>
                                <h2 className="text-2xl font-bold">
                                    {account.accountType === 'savings' ? 'Savings Account' : 'Current Account'}
                                </h2>
                            </div>
                            <div className="bg-white/20 px-4 py-2 rounded-xl text-sm font-mono backdrop-blur-sm">
                                #{account.accountNumber}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <StatCard
                                title="Available Balance"
                                value={showBalance ? formatCurrency(account.balance) : '••••••'}
                                icon={<Wallet className="w-5 h-5" />}
                                color="blue"
                            />
                            <StatCard
                                title="Status"
                                value={account.status}
                                icon={<CreditCard className="w-5 h-5" />}
                                color={account.status === 'active' ? 'green' : 'orange'}
                            />
                            <StatCard
                                title="Total Credits"
                                value={formatCurrency(accountSummary.totalCredits)}
                                icon={<TrendingUp className="w-5 h-5" />}
                                color="green"
                            />
                            <StatCard
                                title="Total Debits"
                                value={formatCurrency(accountSummary.totalDebits)}
                                icon={<TrendingDown className="w-5 h-5" />}
                                color="red"
                            />
                        </div>
                    </div>
                </div>

                {/* Quick Transaction */}
                {account.status === 'active' && (
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 mb-6 overflow-hidden animate-slideUp">
                        <div className="bg-linear-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
                            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                                <Wallet className="w-5 h-5 text-blue-600" />
                                Quick Transaction
                            </h3>
                        </div>

                        <div className="p-6">
                            <form onSubmit={handleTransaction} className="space-y-4">
                                <div className="flex gap-4">
                                    <label className="flex-1 flex items-center gap-2 p-3 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-green-400 has-checked:border-green-500 has-checked:bg-green-50">
                                        <input
                                            type="radio"
                                            value="deposit"
                                            checked={action === 'deposit'}
                                            onChange={() => setAction('deposit')}
                                            className="w-4 h-4 text-green-600"
                                        />
                                        <ArrowDownLeft className="w-4 h-4 text-green-600" />
                                        <span className="font-medium">Deposit</span>
                                    </label>
                                    
                                    <label className="flex-1 flex items-center gap-2 p-3 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-red-400 has-checked:border-red-500 has-checked:bg-red-50">
                                        <input
                                            type="radio"
                                            value="withdraw"
                                            checked={action === 'withdraw'}
                                            onChange={() => setAction('withdraw')}
                                            className="w-4 h-4 text-red-600"
                                        />
                                        <ArrowUpRight className="w-4 h-4 text-red-600" />
                                        <span className="font-medium">Withdraw</span>
                                    </label>
                                </div>

                                <div className="flex gap-3">
                                    <input
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        placeholder="Enter amount"
                                        min="1"
                                        required
                                        className="flex-1 px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200"
                                    />
                                    
                                    <ActionButton
                                        type="submit"
                                        disabled={loading}
                                        variant="primary"
                                        className="min-w-35"
                                    >
                                        {loading ? (
                                            <div className="flex items-center gap-2">
                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                <span>Processing</span>
                                            </div>
                                        ) : (
                                            action === 'deposit' ? 'Deposit' : 'Withdraw'
                                        )}
                                    </ActionButton>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Transactions History */}
                <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
                    <div className="bg-linear-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                                <RefreshCw className="w-5 h-5 text-blue-600" />
                                Transaction History ({filteredTransactions?.length || 0})
                            </h3>

                            <div className="flex flex-wrap gap-3">
                                <CustomDropdown
                                    options={filterTypeOptions}
                                    value={filterType}
                                    onChange={setFilterType}
                                    placeholder="Filter by type"
                                    icon={Filter}
                                    className="w-40"
                                />

                                <CustomDropdown
                                    options={dateRangeOptions}
                                    value={dateRange}
                                    onChange={setDateRange}
                                    placeholder="Date range"
                                    icon={Calendar}
                                    className="w-40"
                                />

                                <ActionButton
                                    variant="outline"
                                    className="px-4 py-2"
                                >
                                    <Download className="w-4 h-4" />
                                    Export
                                </ActionButton>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        {!filteredTransactions?.length ? (
                            <div className="text-center py-12 animate-fadeIn">
                                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <RefreshCw className="w-10 h-10 text-slate-400" />
                                </div>
                                <p className="text-slate-500 text-lg">No transactions found</p>
                                <p className="text-sm text-slate-400 mt-1">Your transactions will appear here</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {filteredTransactions.map((txn, index) => (
                                    <TransactionCard
                                        key={txn._id || index}
                                        transaction={txn}
                                        accountId={accountId}
                                        onClick={() => {
                                            setSelectedTransaction(txn);
                                            setShowTransactionModal(true);
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Transaction Details Modal */}
            <AnimatedModal
                isOpen={showTransactionModal}
                onClose={() => setShowTransactionModal(false)}
                title="Transaction Details"
                size="lg"
            >
                {selectedTransaction && (
                    <div className="space-y-6">
                        {/* Transaction Status */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                                    selectedTransaction.type === 'deposit' ? 'bg-green-100' :
                                    selectedTransaction.type === 'withdrawal' ? 'bg-red-100' : 'bg-blue-100'
                                }`}>
                                    {selectedTransaction.type === 'deposit' && <ArrowDownLeft className="w-6 h-6 text-green-600" />}
                                    {selectedTransaction.type === 'withdrawal' && <ArrowUpRight className="w-6 h-6 text-red-600" />}
                                    {selectedTransaction.type === 'transfer' && <RefreshCw className="w-6 h-6 text-blue-600" />}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 capitalize">
                                        {selectedTransaction.type}
                                    </h3>
                                    <p className="text-sm text-slate-500">
                                        ID: #{selectedTransaction._id?.slice(-8)}
                                    </p>
                                </div>
                            </div>
                            <span className={`px-4 py-2 rounded-xl text-sm font-medium ${
                                selectedTransaction.status === 'completed' 
                                    ? 'bg-green-100 text-green-700' 
                                    : 'bg-yellow-100 text-yellow-700'
                            }`}>
                                {selectedTransaction.status}
                            </span>
                        </div>

                        {/* Amount */}
                        <div className="bg-linear-to-r from-slate-50 to-slate-100 rounded-xl p-6">
                            <p className="text-sm text-slate-600 mb-2">Amount</p>
                            <p className={`text-4xl font-bold ${
                                selectedTransaction.type === 'deposit' ? 'text-green-600' :
                                selectedTransaction.type === 'withdrawal' ? 'text-red-600' :
                                selectedTransaction.fromAccount?._id === accountId ? 'text-red-600' : 'text-green-600'
                            }`}>
                                {selectedTransaction.type === 'deposit' ? '+' : 
                                 selectedTransaction.type === 'withdrawal' ? '-' :
                                 selectedTransaction.fromAccount?._id === accountId ? '-' : '+'}
                                {formatCurrency(selectedTransaction.amount)}
                            </p>
                        </div>

                        {/* Date & Time */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 rounded-xl p-4">
                                <p className="text-sm text-slate-600 mb-2 flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    Date
                                </p>
                                <p className="font-semibold">
                                    {new Date(selectedTransaction.createdAt).toLocaleDateString('en-IN', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric'
                                    })}
                                </p>
                            </div>
                            <div className="bg-slate-50 rounded-xl p-4">
                                <p className="text-sm text-slate-600 mb-2 flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    Time
                                </p>
                                <p className="font-semibold">
                                    {new Date(selectedTransaction.createdAt).toLocaleTimeString('en-IN', {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        second: '2-digit'
                                    })}
                                </p>
                            </div>
                        </div>

                        {/* Party Details */}
                        {selectedTransaction.fromAccount && (
                            <div className="border rounded-xl p-4">
                                <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                                    <ArrowUpRight className="w-4 h-4 text-red-600" />
                                    Sender Details
                                </h4>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-12 h-12 bg-linear-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                                        {selectedTransaction.fromAccount.userId?.name?.charAt(0) || 'U'}
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900">
                                            {selectedTransaction.fromAccount.userId?.name || 'Unknown'}
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            {selectedTransaction.fromAccount.userId?.email || 'No email'}
                                        </p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <p className="text-slate-500">Account Number</p>
                                        <p className="font-mono font-medium">{selectedTransaction.fromAccount.accountNumber}</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500">Account Type</p>
                                        <p className="font-medium capitalize">{selectedTransaction.fromAccount.accountType}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {selectedTransaction.toAccount && (
                            <div className="border rounded-xl p-4">
                                <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                                    <ArrowDownLeft className="w-4 h-4 text-green-600" />
                                    Receiver Details
                                </h4>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-12 h-12 bg-linear-to-r from-green-600 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                                        {selectedTransaction.toAccount.userId?.name?.charAt(0) || 'U'}
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900">
                                            {selectedTransaction.toAccount.userId?.name || 'Unknown'}
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            {selectedTransaction.toAccount.userId?.email || 'No email'}
                                        </p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <p className="text-slate-500">Account Number</p>
                                        <p className="font-mono font-medium">{selectedTransaction.toAccount.accountNumber}</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500">Account Type</p>
                                        <p className="font-medium capitalize">{selectedTransaction.toAccount.accountType}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Description & Reference */}
                        {selectedTransaction.description && (
                            <div className="border rounded-xl p-4">
                                <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-slate-600" />
                                    Description
                                </h4>
                                <p className="text-slate-700">{selectedTransaction.description}</p>
                            </div>
                        )}

                        {selectedTransaction.reference && (
                            <div className="bg-slate-50 rounded-xl p-4">
                                <p className="text-sm text-slate-600 mb-1">Reference Number</p>
                                <p className="font-mono font-medium text-slate-900">{selectedTransaction.reference}</p>
                            </div>
                        )}

                        <ActionButton
                            onClick={() => setShowTransactionModal(false)}
                            variant="primary"
                            className="w-full"
                        >
                            Close
                        </ActionButton>
                    </div>
                )}
            </AnimatedModal>

            {/* CSS Animations */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes slideUp {
                    from { 
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to { 
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes dropdown {
                    from {
                        opacity: 0;
                        transform: scaleY(0.8);
                        transform-origin: top;
                    }
                    to {
                        opacity: 1;
                        transform: scaleY(1);
                        transform-origin: top;
                    }
                }
                
                @keyframes modalSlideUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                
                @keyframes scale {
                    0% { transform: scale(0); }
                    50% { transform: scale(1.2); }
                    100% { transform: scale(1); }
                }
                
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
                
                .animate-slideUp {
                    animation: slideUp 0.4s ease-out;
                }
                
                .animate-dropdown {
                    animation: dropdown 0.2s ease-out;
                }
                
                .animate-modalSlideUp {
                    animation: modalSlideUp 0.3s ease-out;
                }
                
                .animate-scale {
                    animation: scale 0.2s ease-out;
                }
            `}</style>
        </div>
    );
}

export default AccountDetails;