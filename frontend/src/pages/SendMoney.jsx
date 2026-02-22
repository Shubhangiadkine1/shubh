// frontend/src/pages/SendMoney.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
    ArrowLeft, 
    Send, 
    User, 
    CreditCard, 
    Clock, 
    Star,
    History,
    X,
    CheckCircle,
    AlertCircle,
    Search,
    Loader,
    ChevronRight,
    Users,
    Building,
    Wallet,
    TrendingUp,
    TrendingDown,
    Calendar,
    RefreshCw,
    Plus,
    ChevronDown,
    ChevronUp,
    Copy,
    Check
} from 'lucide-react';

function SendMoney() {
    const { accountId } = useParams();
    const navigate = useNavigate();
    
    // Form states
    const [toAccountNumber, setToAccountNumber] = useState('');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [searchLoading, setSearchLoading] = useState(false);
    
    // Data states
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [savedBeneficiaries, setSavedBeneficiaries] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);
    const [accountBalance, setAccountBalance] = useState(0);
    const [fromAccount, setFromAccount] = useState(null);
    
    // UI states
    const [showRecent, setShowRecent] = useState(true);
    const [showSaved, setShowSaved] = useState(true);
    const [step, setStep] = useState(1); // 1: enter, 2: confirm
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        fetchAccountDetails();
        fetchRecentTransactions();
        loadSavedBeneficiaries();
    }, [accountId]);

    // Real-time account search
    useEffect(() => {
        const searchTimeout = setTimeout(() => {
            if (toAccountNumber.length >= 4) {
                searchAccounts(toAccountNumber);
            } else {
                setSearchResults([]);
                setShowSearchResults(false);
            }
        }, 500);

        return () => clearTimeout(searchTimeout);
    }, [toAccountNumber]);

    const fetchAccountDetails = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/accounts/my-accounts');
            const account = data.find(acc => acc._id === accountId);
            setFromAccount(account);
            setAccountBalance(account?.balance || 0);
        } catch (error) {
            toast.error('Failed to load account details');
        }
    };

    const fetchRecentTransactions = async () => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/transactions/account/${accountId}`);
            
            // Get unique receivers from transfer transactions
            if (data?.transactions) {
                const receivers = data.transactions
                    .filter(t => t.type === 'transfer' && t.toAccount?._id !== accountId)
                    .map(t => ({
                        accountNumber: t.toAccountNumber,
                        accountId: t.toAccount?._id,
                        name: t.receiver?.name || t.toAccount?.userId?.name || 'Unknown',
                        accountType: t.toAccount?.accountType,
                        date: t.createdAt,
                        amount: t.amount,
                        profilePhoto: t.receiver?.profilePhoto || t.toAccount?.userId?.profilePhoto
                    }))
                    .reduce((unique, item) => {
                        const exists = unique.some(u => u.accountNumber === item.accountNumber);
                        if (!exists) {
                            return [...unique, item];
                        }
                        return unique;
                    }, [])
                    .slice(0, 5);
                
                setRecentTransactions(receivers);
            }
        } catch (error) {
            console.error('Error fetching recent:', error);
        }
    };

    const loadSavedBeneficiaries = () => {
        try {
            const saved = localStorage.getItem(`beneficiaries_${accountId}`);
            if (saved) {
                setSavedBeneficiaries(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading saved:', error);
        }
    };
const searchAccounts = async (query) => {
    if (query.length < 3) {
        setSearchResults([]);
        setShowSearchResults(false);
        return;
    }

    setSearchLoading(true);
    try {
        const { data } = await axios.get(`http://localhost:5000/api/accounts/search?q=${query}`);
        
        // Filter out own account
        const filtered = data.filter(acc => acc._id !== accountId);
        setSearchResults(filtered);
        setShowSearchResults(filtered.length > 0);
    } catch (error) {
        console.error('Error searching accounts:', error);
        if (error.response?.status === 404) {
            // तात्पुरता उपाय - जोपर्यंत backend तयार होत नाही
            console.log('Search API not available yet');
            setSearchResults([]);
        } else {
            toast.error('Failed to search accounts');
        }
        setSearchResults([]);
        setShowSearchResults(false);
    } finally {
        setSearchLoading(false);
    }
};
    const saveBeneficiary = (account) => {
        const newBeneficiary = {
            accountNumber: account.accountNumber,
            accountId: account._id,
            name: account.userId?.name || account.name || 'Unknown',
            accountType: account.accountType,
            lastUsed: new Date().toISOString(),
            profilePhoto: account.userId?.profilePhoto
        };
        
        const updated = [newBeneficiary, ...savedBeneficiaries.filter(b => b.accountNumber !== account.accountNumber)].slice(0, 10);
        setSavedBeneficiaries(updated);
        localStorage.setItem(`beneficiaries_${accountId}`, JSON.stringify(updated));
        toast.success('Beneficiary saved successfully');
    };

    const handleSelectAccount = (account) => {
        setToAccountNumber(account.accountNumber);
        setSelectedBeneficiary({
            accountNumber: account.accountNumber,
            name: account.userId?.name || account.name,
            accountType: account.accountType
        });
        setShowSearchResults(false);
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        toast.info('Account number copied');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (step === 1) {
            // Validation
            if (!toAccountNumber) {
                toast.error('Please enter account number');
                return;
            }
            if (!amount || Number(amount) <= 0) {
                toast.error('Please enter valid amount');
                return;
            }
            if (Number(amount) > accountBalance) {
                toast.error('Insufficient balance');
                return;
            }
            setStep(2);
            return;
        }

        // Step 2: Send money
        setLoading(true);
        try {
            const { data } = await axios.post('http://localhost:5000/api/transactions/send', {
                fromAccountId: accountId,
                toAccountNumber,
                amount: Number(amount),
                description: description || 'Fund Transfer'
            });
            
            toast.success('Money sent successfully!');
            
            // Save to beneficiaries if not exists
            if (selectedBeneficiary && !savedBeneficiaries.find(b => b.accountNumber === selectedBeneficiary.accountNumber)) {
                saveBeneficiary(selectedBeneficiary);
            }
            
            setTimeout(() => {
                navigate('/dashboard');
            }, 2000);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Transaction failed');
            setStep(1);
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

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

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

            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-4 group"
                    >
                        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        <span>Back</span>
                    </button>
                    
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Send Money</h1>
                            <p className="text-slate-600 text-sm mt-1">Transfer funds to another account</p>
                        </div>
                        
                        {/* Step indicator */}
                        <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                step === 1 ? 'bg-blue-600 text-white' : 'bg-green-600 text-white'
                            }`}>
                                {step === 1 ? '1' : '✓'}
                            </div>
                            <div className="w-12 h-0.5 bg-slate-300"></div>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                step === 2 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'
                            }`}>
                                2
                            </div>
                        </div>
                    </div>
                </div>

                {/* Account Balance Card */}
                <div className="bg-linear-to-r from-blue-600 to-indigo-600 rounded-xl p-4 mb-6 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Wallet className="h-5 w-5 text-blue-200" />
                            <div>
                                <p className="text-blue-100 text-sm">Available Balance</p>
                                <p className="text-xl font-bold">{formatCurrency(accountBalance)}</p>
                            </div>
                        </div>
                        {fromAccount && (
                            <div className="bg-white/20 px-3 py-1 rounded-lg text-sm">
                                #{fromAccount.accountNumber?.slice(-8)}
                            </div>
                        )}
                    </div>
                </div>

                {/* Step 1: Enter Details */}
                {step === 1 && (
                    <div className="space-y-6">
                        {/* Main Form */}
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Account Number Input with Search */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        To Account Number <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={toAccountNumber}
                                            onChange={(e) => setToAccountNumber(e.target.value)}
                                            required
                                            placeholder="Enter account number"
                                            className="w-full px-3 py-2 pl-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                            autoComplete="off"
                                        />
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        
                                        {searchLoading && (
                                            <Loader className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-blue-600 animate-spin" />
                                        )}
                                        
                                        {toAccountNumber && !searchLoading && (
                                            <button
                                                type="button"
                                                onClick={() => copyToClipboard(toAccountNumber)}
                                                className="absolute right-3 top-1/2 transform -translate-y-1/2"
                                            >
                                                {copied ? (
                                                    <Check className="h-4 w-4 text-green-600" />
                                                ) : (
                                                    <Copy className="h-4 w-4 text-slate-400 hover:text-slate-600" />
                                                )}
                                            </button>
                                        )}
                                    </div>

                                    {/* Search Results Dropdown */}
                                    {showSearchResults && searchResults.length > 0 && (
                                        <div className="absolute z-10 mt-1 w-full max-w-md bg-white border border-slate-200 rounded-lg shadow-lg animate-dropdown">
                                            {searchResults.map((account) => (
                                                <button
                                                    key={account._id}
                                                    type="button"
                                                    onClick={() => handleSelectAccount(account)}
                                                    className="w-full px-4 py-3 text-left hover:bg-blue-50 first:rounded-t-lg last:rounded-b-lg flex items-center gap-3 border-b last:border-b-0"
                                                >
                                                    <div className="w-8 h-8 bg-linear-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                                        {account.userId?.name?.charAt(0) || '?'}
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="font-medium text-slate-900">
                                                            {account.userId?.name || 'Unknown'}
                                                        </p>
                                                        <p className="text-xs text-slate-500 font-mono">
                                                            {account.accountNumber}
                                                        </p>
                                                        <p className="text-xs text-slate-400 capitalize mt-0.5">
                                                            {account.accountType} Account
                                                        </p>
                                                    </div>
                                                    <ChevronRight className="h-4 w-4 text-slate-400" />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Selected Beneficiary Info */}
                                {selectedBeneficiary && (
                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                                {selectedBeneficiary.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">{selectedBeneficiary.name}</p>
                                                <p className="text-xs text-slate-500">{selectedBeneficiary.accountType} Account</p>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => saveBeneficiary(selectedBeneficiary)}
                                            className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
                                        >
                                            <Plus className="h-3 w-3" />
                                            Save
                                        </button>
                                    </div>
                                )}

                                {/* Amount Input */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Amount <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 font-medium">₹</span>
                                        <input
                                            type="number"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            required
                                            min="1"
                                            max={accountBalance}
                                            step="0.01"
                                            placeholder="0.00"
                                            className="w-full px-3 py-2 pl-8 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>
                                    {amount && Number(amount) > accountBalance && (
                                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                                            <AlertCircle className="h-3 w-3" />
                                            Insufficient balance
                                        </p>
                                    )}
                                </div>

                                {/* Quick Amount Buttons */}
                                <div>
                                    <label className="block text-sm text-slate-600 mb-2">Quick Amount</label>
                                    <div className="flex flex-wrap gap-2">
                                        {[500, 1000, 2000, 5000].map((amt) => (
                                            <button
                                                key={amt}
                                                type="button"
                                                onClick={() => setAmount(amt.toString())}
                                                className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm hover:border-blue-500 hover:text-blue-600 transition-colors"
                                            >
                                                ₹{amt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Description (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="What's this for?"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    />
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-2 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => navigate('/dashboard')}
                                        className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    
                                    <button
                                        type="submit"
                                        disabled={!toAccountNumber || !amount || Number(amount) > accountBalance}
                                        className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        Continue
                                        <ChevronRight className="h-4 w-4" />
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Recent Transactions */}
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                            <button
                                onClick={() => setShowRecent(!showRecent)}
                                className="w-full px-6 py-4 flex items-center justify-between border-b border-slate-200"
                            >
                                <div className="flex items-center gap-2">
                                    <History className="h-4 w-4 text-slate-500" />
                                    <span className="font-medium text-slate-900">Recent Transactions</span>
                                </div>
                                {showRecent ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            </button>
                            
                            {showRecent && (
                                <div className="p-4 space-y-2">
                                    {recentTransactions.length > 0 ? (
                                        recentTransactions.map((txn, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => handleSelectAccount(txn)}
                                                className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                                                        <User className="h-4 w-4 text-slate-600" />
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="font-medium text-slate-900">{txn.name}</p>
                                                        <p className="text-xs text-slate-500 font-mono">{txn.accountNumber}</p>
                                                        <p className="text-xs text-slate-400 mt-0.5">
                                                            {formatDate(txn.date)} • ₹{txn.amount}
                                                        </p>
                                                    </div>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-slate-400" />
                                            </button>
                                        ))
                                    ) : (
                                        <p className="text-center text-slate-500 py-4 text-sm">No recent transactions</p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Saved Beneficiaries */}
                        {savedBeneficiaries.length > 0 && (
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                                <button
                                    onClick={() => setShowSaved(!showSaved)}
                                    className="w-full px-6 py-4 flex items-center justify-between border-b border-slate-200"
                                >
                                    <div className="flex items-center gap-2">
                                        <Star className="h-4 w-4 text-yellow-500" />
                                        <span className="font-medium text-slate-900">Saved Beneficiaries</span>
                                    </div>
                                    {showSaved ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                </button>
                                
                                {showSaved && (
                                    <div className="p-4 space-y-2">
                                        {savedBeneficiaries.map((beneficiary, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => handleSelectAccount(beneficiary)}
                                                className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 bg-linear-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                                        {beneficiary.name?.charAt(0)}
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="font-medium text-slate-900">{beneficiary.name}</p>
                                                        <p className="text-xs text-slate-500 font-mono">{beneficiary.accountNumber}</p>
                                                        <p className="text-xs text-slate-400 capitalize mt-0.5">{beneficiary.accountType}</p>
                                                    </div>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-slate-400" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* Step 2: Confirmation */}
                {step === 2 && (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 animate-slideUp">
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">Confirm Transfer</h2>
                        
                        <div className="space-y-4 mb-6">
                            {/* From */}
                            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                    {fromAccount?.userId?.name?.charAt(0) || 'Y'}
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-slate-500">From</p>
                                    <p className="font-medium text-slate-900">{fromAccount?.userId?.name || 'Your Account'}</p>
                                    <p className="text-xs text-slate-500 font-mono">{fromAccount?.accountNumber}</p>
                                </div>
                            </div>

                            {/* Arrow */}
                            <div className="flex justify-center">
                                <ChevronDown className="h-5 w-5 text-slate-400" />
                            </div>

                            {/* To */}
                            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                    {selectedBeneficiary?.name?.charAt(0) || '?'}
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-slate-500">To</p>
                                    <p className="font-medium text-slate-900">{selectedBeneficiary?.name || 'Unknown'}</p>
                                    <p className="text-xs text-slate-500 font-mono">{toAccountNumber}</p>
                                </div>
                            </div>

                            {/* Amount */}
                            <div className="p-4 bg-linear-to-r from-blue-600 to-indigo-600 rounded-lg text-white">
                                <p className="text-blue-100 text-sm mb-1">Amount</p>
                                <p className="text-3xl font-bold">{formatCurrency(amount)}</p>
                                {description && (
                                    <p className="text-blue-100 text-sm mt-2">Note: {description}</p>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => setStep(1)}
                                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                                disabled={loading}
                            >
                                Back
                            </button>
                            
                            <button
                                onClick={handleSubmit}
                                disabled={loading}
                                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50 transition-colors"
                            >
                                {loading ? (
                                    <>
                                        <Loader className="h-4 w-4 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <Send className="h-4 w-4" />
                                        Confirm & Send
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* CSS Animations */}
            <style>{`
                @keyframes dropdown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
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
                
                .animate-dropdown {
                    animation: dropdown 0.2s ease-out;
                }
                
                .animate-slideUp {
                    animation: slideUp 0.3s ease-out;
                }
            `}</style>
        </div>
    );
}

export default SendMoney;