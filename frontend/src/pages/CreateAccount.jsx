// frontend/src/pages/CreateAccount.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
    PiggyBank, Building2, ArrowLeft, Clock, 
    ShieldCheck, CheckCircle, AlertCircle, Loader2,
    Wallet, BadgeInfo, Sparkles
} from 'lucide-react';

function CreateAccount() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [accountType, setAccountType] = useState('savings');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    if (!user) {
        navigate('/login');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const token = user?.token || JSON.parse(localStorage.getItem('userInfo'))?.token;
            
            if (!token) {
                setError('Session expired. Please login again.');
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
                return;
            }

            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            const { data } = await axios.post('http://localhost:5000/api/accounts', {
                accountType
            });

            setSuccess('Your account has been successfully created! It will be active after admin approval.');
            
            setTimeout(() => {
                navigate('/dashboard');
            }, 3000);

        } catch (error) {
            console.error('Error creating account:', error);
            
            if (error.response?.status === 401) {
                setError('Your session has expired. Please login again.');
                setTimeout(() => {
                    localStorage.removeItem('userInfo');
                    navigate('/login');
                }, 2000);
            } else {
                setError(error.response?.data?.message || 'An error occurred while creating your account');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
            {/* Back Button */}
            <button
                onClick={() => navigate('/dashboard')}
                className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-md transition-all text-gray-600 hover:text-gray-900 border border-gray-200"
            >
                <ArrowLeft size={18} />
                <span>Back to Dashboard</span>
            </button>

            <div className="max-w-3xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-lg mb-4">
                        <Wallet size={40} className="text-white" />
                    </div>
                    <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                        Open New Account
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Choose the account type that best suits your needs
                    </p>
                </div>

                {/* Main Card */}
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                    {/* Decorative Header */}
                    <div className="bg-linear-to-r from-blue-600 to-indigo-600 px-8 py-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                                <Sparkles size={20} />
                                Account Details
                            </h2>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 bg-white/20 rounded-full text-white text-sm">
                                    Step 1 of 1
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-8">
                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-xl flex items-start gap-3">
                                <AlertCircle className="text-red-500 shrink-0" size={20} />
                                <p className="text-red-700">{error}</p>
                            </div>
                        )}

                        {success && (
                            <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-xl flex items-start gap-3">
                                <CheckCircle className="text-green-500 shrink-0" size={20} />
                                <div>
                                    <p className="text-green-700 font-medium">{success}</p>
                                    <p className="text-green-600 text-sm mt-1">Redirecting to dashboard...</p>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Account Type Selection */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-4">
                                    Select Account Type
                                </label>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Savings Account Option */}
                                    <label
                                        className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                                            accountType === 'savings'
                                                ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-100'
                                                : 'border-gray-200 hover:border-blue-200 hover:bg-gray-50'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="accountType"
                                            value="savings"
                                            checked={accountType === 'savings'}
                                            onChange={(e) => setAccountType(e.target.value)}
                                            className="sr-only"
                                        />
                                        <div className="flex items-start gap-4">
                                            <div className={`p-3 rounded-xl ${
                                                accountType === 'savings'
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-gray-100 text-gray-600'
                                            }`}>
                                                <PiggyBank size={24} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-gray-800 mb-1">Savings Account</h3>
                                                <p className="text-sm text-gray-600 mb-3">
                                                    Perfect for daily transactions and saving money
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                                                        Interest: 4% p.a.
                                                    </span>
                                                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                                                        Min Balance: ₹1,000
                                                    </span>
                                                </div>
                                            </div>
                                            {accountType === 'savings' && (
                                                <div className="absolute top-4 right-4">
                                                    <CheckCircle size={20} className="text-blue-600" />
                                                </div>
                                            )}
                                        </div>
                                    </label>

                                    {/* Current Account Option */}
                                    <label
                                        className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                                            accountType === 'current'
                                                ? 'border-indigo-500 bg-indigo-50 shadow-lg shadow-indigo-100'
                                                : 'border-gray-200 hover:border-indigo-200 hover:bg-gray-50'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="accountType"
                                            value="current"
                                            checked={accountType === 'current'}
                                            onChange={(e) => setAccountType(e.target.value)}
                                            className="sr-only"
                                        />
                                        <div className="flex items-start gap-4">
                                            <div className={`p-3 rounded-xl ${
                                                accountType === 'current'
                                                    ? 'bg-indigo-600 text-white'
                                                    : 'bg-gray-100 text-gray-600'
                                            }`}>
                                                <Building2 size={24} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-gray-800 mb-1">Current Account</h3>
                                                <p className="text-sm text-gray-600 mb-3">
                                                    Ideal for businesses and high-volume transactions
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                                                        Unlimited Transactions
                                                    </span>
                                                    <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs">
                                                        Overdraft Available
                                                    </span>
                                                </div>
                                            </div>
                                            {accountType === 'current' && (
                                                <div className="absolute top-4 right-4">
                                                    <CheckCircle size={20} className="text-indigo-600" />
                                                </div>
                                            )}
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* Important Information */}
                            <div className="bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
                                        <BadgeInfo size={18} className="text-white" />
                                    </div>
                                    <h3 className="font-semibold text-gray-800">Important Information</h3>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex items-start gap-3">
                                        <Clock size={16} className="text-blue-600 mt-1 shrink-0" />
                                        <p className="text-sm text-gray-600">
                                            Account will be sent for admin approval
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Clock size={16} className="text-blue-600 mt-1 shrink-0" />
                                        <p className="text-sm text-gray-600">
                                            Approval takes 24-48 hours
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <ShieldCheck size={16} className="text-blue-600 mt-1 shrink-0" />
                                        <p className="text-sm text-gray-600">
                                            One account per type per customer
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <ShieldCheck size={16} className="text-blue-600 mt-1 shrink-0" />
                                        <p className="text-sm text-gray-600">
                                            Full banking access after approval
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 size={20} className="animate-spin" />
                                            Creating Account...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle size={20} />
                                            Create Account
                                        </>
                                    )}
                                </button>
                                
                                <button
                                    type="button"
                                    onClick={() => navigate('/dashboard')}
                                    className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Additional Info Card */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-500">
                        By creating an account, you agree to our{' '}
                        <button className="text-blue-600 hover:underline font-medium">
                            Terms & Conditions
                        </button>
                        {' '}and{' '}
                        <button className="text-blue-600 hover:underline font-medium">
                            Privacy Policy
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default CreateAccount;