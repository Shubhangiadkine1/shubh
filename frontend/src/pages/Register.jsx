// frontend/src/pages/Register.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
    Mail, Lock, Eye, EyeOff, ArrowRight, Globe2, Users,
    ShieldCheck, Landmark, Clock, AlertCircle, User, 
    CreditCard, Fingerprint, FileText, CheckCircle 
} from 'lucide-react';

function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        aadharNumber: '',
        panNumber: ''
    });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [passwordStrength, setPasswordStrength] = useState(0);
    
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Check password strength
        if (name === 'password') {
            let strength = 0;
            if (value.length >= 6) strength += 25;
            if (value.match(/[a-z]+/)) strength += 25;
            if (value.match(/[A-Z]+/)) strength += 25;
            if (value.match(/[0-9]+/)) strength += 25;
            setPasswordStrength(strength);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            toast.error('Passwords do not match');
            setLoading(false);
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            toast.error('Password must be at least 6 characters');
            setLoading(false);
            return;
        }

        const result = await register({
            name: formData.name,
            email: formData.email,
            password: formData.password,
            aadharNumber: formData.aadharNumber,
            panNumber: formData.panNumber
        });
        
        if (result.success) {
            toast.success('Registration Successful! Welcome to State Bank');
            navigate('/dashboard');
        } else {
            setError(result.error);
            toast.error(result.error);
        }
        
        setLoading(false);
    };

    const getPasswordStrengthColor = () => {
        if (passwordStrength <= 25) return 'bg-red-500';
        if (passwordStrength <= 50) return 'bg-orange-500';
        if (passwordStrength <= 75) return 'bg-yellow-500';
        return 'bg-green-500';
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
                <div className="relative z-10 flex flex-col py-12 w-full px-12 ">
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

                    {/* Benefits Grid */}
                    <div className="grid grid-cols-2 gap-6 max-w-lg">
                        <div className="bg-white/70 flex gap-4 items-center backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white/60">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <ShieldCheck className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-800 mb-1">Zero Balance</h3>
                                <p className="text-sm text-slate-600">Basic savings account</p>
                            </div>
                        </div>

                        <div className="bg-white/70 flex gap-4 items-center backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white/60">
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                <CreditCard className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-800 mb-1">Free Debit Card</h3>
                                <p className="text-sm text-slate-600">With welcome kit</p>
                            </div>
                        </div>

                        <div className="bg-white/70 flex gap-4 items-center backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white/60">
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <Fingerprint className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-800 mb-1">Aadhaar Link</h3>
                                <p className="text-sm text-slate-600">Instant verification</p>
                            </div>
                        </div>

                        <div className="bg-white/70 flex gap-4 items-center backdrop-blur-sm p-5 rounded-xl shadow-sm border border-white/60">
                            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                                <FileText className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-800 mb-1">PAN Optional</h3>
                                <p className="text-sm text-slate-600">For small accounts</p>
                            </div>
                        </div>
                    </div>

                    {/* Steps */}
                    <div className="mt-12 bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-white/60">
                        <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            Registration in 3 easy steps
                        </h3>
                        <div className="flex items-center justify-between">
                            <div className="text-center">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <span className="text-blue-600 font-bold">1</span>
                                </div>
                                <p className="text-xs text-slate-600">Fill Details</p>
                            </div>
                            <div className="w-12 h-0.5 bg-slate-300"></div>
                            <div className="text-center">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <span className="text-blue-600 font-bold">2</span>
                                </div>
                                <p className="text-xs text-slate-600">Verify KYC</p>
                            </div>
                            <div className="w-12 h-0.5 bg-slate-300"></div>
                            <div className="text-center">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <span className="text-blue-600 font-bold">3</span>
                                </div>
                                <p className="text-xs text-slate-600">Activate</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Section - Registration Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-linear-to-br from-slate-50 to-white">
                <div className="w-full max-w-2xl">
                    {/* Mobile View Bank Logo */}
                    <div className="lg:hidden text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-br from-blue-600 to-indigo-600 rounded-2xl mb-4">
                            <Landmark className="w-8 h-8 text-white" strokeWidth={1.5} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800">State Bank</h2>
                        <p className="text-slate-500 text-sm">Open Your Account</p>
                    </div>

                    {/* Welcome Text */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-800 mb-2">Create Account</h2>
                        <p className="text-slate-500">Join millions of happy customers</p>
                    </div>



                    {/* Registration Form - 2 Column Grid */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Full Name */}
                            <div className="space-y-1">
                                <label className="block text-sm font-semibold text-slate-700">
                                    Full Name
                                </label>
                                <div className="relative group">
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 pl-11 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                                        placeholder="Enter your full name"
                                    />
                                    <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors" size={18} />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-1">
                                <label className="block text-sm font-semibold text-slate-700">
                                    Email Address
                                </label>
                                <div className="relative group">
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 pl-11 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                                        placeholder="Enter your email"
                                    />
                                    <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors" size={18} />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="space-y-1">
                                <label className="block text-sm font-semibold text-slate-700">
                                    Password
                                </label>
                                <div className="relative group">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                        minLength="6"
                                        className="w-full px-4 py-3 pl-11 pr-11 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                                        placeholder="Create a password"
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
                                {/* Password Strength Meter */}
                                {formData.password && (
                                    <div className="mt-2">
                                        <div className="flex gap-1 h-1">
                                            <div className={`flex-1 rounded-full ${passwordStrength >= 25 ? getPasswordStrengthColor() : 'bg-slate-200'}`} />
                                            <div className={`flex-1 rounded-full ${passwordStrength >= 50 ? getPasswordStrengthColor() : 'bg-slate-200'}`} />
                                            <div className={`flex-1 rounded-full ${passwordStrength >= 75 ? getPasswordStrengthColor() : 'bg-slate-200'}`} />
                                            <div className={`flex-1 rounded-full ${passwordStrength >= 100 ? getPasswordStrengthColor() : 'bg-slate-200'}`} />
                                        </div>
                                        <p className="text-xs text-slate-500 mt-1">
                                            Password strength: {passwordStrength <= 25 ? 'Weak' : passwordStrength <= 50 ? 'Fair' : passwordStrength <= 75 ? 'Good' : 'Strong'}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div className="space-y-1">
                                <label className="block text-sm font-semibold text-slate-700">
                                    Confirm Password
                                </label>
                                <div className="relative group">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 pl-11 pr-11 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                                        placeholder="Confirm your password"
                                    />
                                    <Lock className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors" size={18} />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-blue-500 transition-colors focus:outline-none"
                                    >
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {/* Aadhar Number (Optional) */}
                            <div className="space-y-1">
                                <label className="block text-sm font-semibold text-slate-700">
                                    Aadhar Number <span className="text-slate-400 font-normal">(Optional)</span>
                                </label>
                                <div className="relative group">
                                    <input
                                        type="text"
                                        name="aadharNumber"
                                        value={formData.aadharNumber}
                                        onChange={handleChange}
                                        placeholder="12-digit Aadhar number"
                                        pattern="[0-9]{12}"
                                        maxLength="12"
                                        className="w-full px-4 py-3 pl-11 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                                    />
                                    <Fingerprint className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors" size={18} />
                                </div>
                            </div>

                            {/* PAN Number (Optional) */}
                            <div className="space-y-1">
                                <label className="block text-sm font-semibold text-slate-700">
                                    PAN Number <span className="text-slate-400 font-normal">(Optional)</span>
                                </label>
                                <div className="relative group">
                                    <input
                                        type="text"
                                        name="panNumber"
                                        value={formData.panNumber}
                                        onChange={handleChange}
                                        placeholder="e.g. ABCDE1234F"
                                        maxLength="10"
                                        className="w-full px-4 py-3 pl-11 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all duration-300"
                                    />
                                    <FileText className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors" size={18} />
                                </div>
                            </div>
                        </div>

                        {/* Terms Checkbox - Full Width */}
                        <div className="flex items-start gap-2 mt-4">
                            <input 
                                type="checkbox" 
                                id="terms" 
                                required
                                className="mt-1 w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer" 
                            />
                            <label htmlFor="terms" className="text-sm text-slate-600">
                                I agree to the <Link to="/terms" className="text-blue-600 hover:underline">Terms & Conditions</Link> and <Link to="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>
                            </label>
                        </div>

                        {/* Register Button - Full Width */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-linear-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-blue-200 hover:shadow-xl flex items-center justify-center gap-3 group mt-6"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    <span>Creating Account...</span>
                                </>
                            ) : (
                                <>
                                    <span>Create Account</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Login Link */}
                    <div className="mt-8 text-center">
                        <p className="text-slate-600">
                            Already have an account? {' '}
                            <Link 
                                to="/login" 
                                className="text-blue-600 hover:text-blue-800 font-semibold hover:underline inline-flex items-center gap-1"
                            >
                                Login here
                                <ArrowRight size={16} />
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;