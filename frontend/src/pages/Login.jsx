// frontend/src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Building2, ShieldCheck, Landmark, Clock, AlertCircle, CreditCard, Smartphone, Globe2, Users } from 'lucide-react';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const result = await login(email, password);
        
        if (result.success) {
            toast.success('Login Successful! Welcome back');
            navigate('/dashboard');
        } else {
            setError(result.error);
            toast.error(result.error);
        }
        
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Section - Bank Info */}
            <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
                {/* Very Light linear Orbs */}
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-20 left-20 w-64 h-64 bg-linear-to-r from-blue-200/30 to-indigo-200/30 rounded-full blur-3xl" />
                    <div className="absolute bottom-20 right-20 w-80 h-80 bg-linear-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-linear-to-r from-cyan-200/20 to-teal-200/20 rounded-full blur-3xl" />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col  w-full p-12">
                    {/* Bank Logo */}
                    <div className="mb-12 flex items-center gap-4">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-blue-600 to-indigo-600 rounded-3xl shadow-xl shadow-blue-200">
                            <Landmark className="w-10 h-10 text-white" strokeWidth={1.5} />
                        </div>
                       <div>
                         <h1 className="text-4xl font-bold text-slate-800 mb-2">State Bank</h1>
                        <p className="text-slate-600 text-lg">Service is our identity</p>
                       </div>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-2 gap-6 max-w-lg">
                        <div className="bg-white/70 flex gap-4 items-center  backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white/60">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center ">
                                <ShieldCheck className="w-5 h-5 text-blue-600" />
                            </div>
                        <div>
                             <h3 className="font-semibold text-slate-800 mb-1">Secure Banking</h3>
                            <p className="text-sm text-slate-600">256-bit Encryption</p>
                        </div>
                        </div>

                        <div className="bg-white/70 flex gap-4 items-center backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white/60">
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center ">
                                <Smartphone className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-800 mb-1">Mobile Banking</h3>
                            <p className="text-sm text-slate-600">Anytime, anywhere</p>
                            </div>
                        </div>
                          <div className="bg-white/70 flex gap-4 items-center backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white/60">
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                                <CreditCard className="w-5 h-5 text-green-600" />
                            </div>
                            <h3 className="font-semibold text-slate-800 mb-1">Debit/Credit Cards</h3>
                            <p className="text-sm text-slate-600">Instant issuance</p>
                        </div>

                        <div className="bg-white/70 flex items-center gap-4 backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white/60">
                            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                                <Users className="w-5 h-5 text-amber-600" />
                            </div>
                            <h3 className="font-semibold text-slate-800 mb-1">100M+ Customers</h3>
                            <p className="text-sm text-slate-600">Symbol of trust</p>
                        </div>
                    </div>
                    {/* Footer Stats */}
                    <div className="mt-12 flex items-center gap-8 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                            <Globe2 className="w-4 h-4 text-blue-500" />
                            <span>50k+ Branches</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-purple-500" />
                            <span>10M+ Users</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-green-500" />
                            <span>24x7 Support</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Section - Login Form */}
            <div className="w-full lg:w-1/2 flex  justify-center p-8 bg-linear-to-br from-slate-50 to-white">
                <div className="w-full max-w-md">
                    {/* Mobile View Bank Logo (visible only on mobile) */}
                    <div className="lg:hidden text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-br from-blue-600 to-indigo-600 rounded-2xl mb-4">
                            <Landmark className="w-8 h-8 text-white" strokeWidth={1.5} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800">State Bank</h2>
                        <p className="text-slate-500 text-sm">Secure Online Banking</p>
                    </div>

                    {/* Welcome Text */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-800 mb-2">Welcome Back!</h2>
                        <p className="text-slate-500">Please login to your account</p>
                    </div>

                    {/* Security Badge */}
                    <div className="flex items-center gap-2 mb-6 flex-wrap">
                        <div className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Secure Login
                        </div>
                        <div className="px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-semibold flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            24x7 Access
                        </div>
                    </div>

                 

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email Field */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">
                                Email Address
                            </label>
                            <div className="relative group">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 pl-11 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                                    placeholder="Enter your email"
                                />
                                <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors" size={18} />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">
                                Password
                            </label>
                            <div className="relative group">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 pl-11 pr-11 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                                    placeholder="Enter your password"
                                />
                                <Lock className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors" size={18} />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-blue-500 transition-colors focus:outline-none"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>


                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-linear-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-blue-200 hover:shadow-xl flex items-center justify-center gap-3 group"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    <span>Logging in...</span>
                                </>
                            ) : (
                                <>
                                    <span>Login</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Register Link */}
                    <div className="mt-8 text-center">
                        <p className="text-slate-600">
                            New customer? {' '}
                            <Link 
                                to="/register" 
                                className="text-blue-600 hover:text-blue-800 font-semibold hover:underline inline-flex items-center gap-1"
                            >
                                Create account
                                <ArrowRight size={16} />
                            </Link>
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="mt-6 pt-6 border-t border-slate-100">
                        <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
                            <Link to="/help" className="hover:text-blue-600 transition-colors">Help</Link>
                            <span>•</span>
                            <Link to="/privacy" className="hover:text-blue-600 transition-colors">Privacy</Link>
                            <span>•</span>
                            <Link to="/terms" className="hover:text-blue-600 transition-colors">Terms</Link>
                        </div>
                    </div>
                </div>
            </div>

       
        </div>
    );
}

export default Login;