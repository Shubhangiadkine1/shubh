import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, ChevronDown, LogOut, User, Settings, Home as HomeIcon, LogIn, SquareDashed, LayoutDashboard, UserRound, ShieldIcon, LockIcon } from 'lucide-react';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileDropdown, setProfileDropdown] = useState(false);
    const handleLogout = () => {
        logout();
        setProfileDropdown(false);
        navigate('/');
    };

    return (
        <header className="bg-white py-2 shadow-xl sticky top-0 z-50">
            <nav className=" px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                 <div 
  className="flex items-center cursor-pointer group"
  onClick={() => navigate('/')}
>
  <div className="relative">
    <div className="absolute inset-0 bg-blue-600 rounded-lg rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
    <div className="relative flex items-center justify-center w-10 h-10 bg-linear-to-br from-blue-600 to-blue-800 rounded-lg shadow-lg">
      <ShieldIcon className="h-6 w-6 text-white absolute" />
    </div>
  </div>
  <div className="ml-3">
    <span className="text-xl font-bold text-slate-900 block leading-5">BankSecure</span>
    <span className="text-xs text-slate-500 font-medium">Fortress of Trust</span>
  </div>
</div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-slate-700 hover:text-blue-600 transition-colors">Home</Link>
                        <Link to="/features" className="text-slate-700 hover:text-blue-600 transition-colors">Features</Link>
                        <Link to="/about" className="text-slate-700 hover:text-blue-600 transition-colors">About</Link>
                        <Link to="/contact" className="text-slate-700 hover:text-blue-600 transition-colors">Contact</Link>

                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setProfileDropdown(!profileDropdown)}
                                    className="flex items-center cursor-pointer space-x-2 pr-6 focus:outline-none bg-slate-50 border border-slate-200 rounded-4xl px-2 py-1.5 transition-colors"
                                >

                                    <img className='w-10 h-10 rounded-3xl ring-3 ring-emerald-500/20' src={user.profilePhoto || 'https://i.postimg.cc/W30yHxsg/young-bearded-man-with-striped-shirt.jpg'} alt={user.name}  />
                                    <div className="leading-tight text-left">
                                        <p className='text-sm text-emerald-500'>Welcome</p>
                                        <span className="text-sm font-medium text-slate-700">
                                            {user.name?.split(" ")[0]}
                                        </span>
                                    </div>
                                </button>

                                <div className={` absolute overflow-hidden right-0 mt-2 w-64 bg-white rounded-3xl shadow-xl border border-slate-200 z-50
                                                 transition-all duration-200 ease-out
                                           ${profileDropdown
                                            ? 'opacity-100 translate-y-0 visible'
                                            : 'opacity-0 -translate-y-2 invisible pointer-events-none'
                                        }`} >
                                    <div className="px-4 py-2 flex gap-3 border-b border-slate-200">
                                        <img className='w-10 h-10 rounded-3xl ring-3 ring-emerald-500/20' src={user.profilePhoto || 'https://i.postimg.cc/W30yHxsg/young-bearded-man-with-striped-shirt.jpg'} alt={user.name} />
                                      <div className="p-0">
                                          <p className="text-sm font-medium text-slate-900">{user.name}</p>
                                        <p className="text-xs text-slate-500">{user.email}</p>
                                      </div>
                                        
                                    </div>

                                    <button
                                        onClick={() => {
                                            setProfileDropdown(false);
                                            navigate('/profile');
                                        }}
                                        className="w-full flex items-center gap-2 px-4 py-3 text-base font-semibold text-slate-700 hover:bg-slate-100 transition-colors duration-150"
                                    >
                                        <UserRound size={16} />
                                        Profile
                                    </button>

                                    <button onClick={() => {setProfileDropdown(false); navigate('/dashboard');}}
                                        className="w-full flex items-center gap-2 px-4 py-3 text-base font-semibold text-slate-700 hover:bg-slate-100 transition-colors duration-150">
                                        <LayoutDashboard size={16} />
                                        Dashboard
                                    </button>

                                    <div className="border-t border-slate-200 "></div>

                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-2 px-4 py-3 text-base font-semibold text-red-600 hover:bg-red-50 transition-colors duration-150"
                                    >
                                        <LogOut size={16} />
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={() => navigate('/login')}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                <LogIn size={18} />
                                Login
                            </button>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t animate-slideDown">
                        <a href="#home" className="block py-2 text-slate-700 hover:text-blue-600">Home</a>
                        <a href="#features" className="block py-2 text-slate-700 hover:text-blue-600">Features</a>
                        <a href="#about" className="block py-2 text-slate-700 hover:text-blue-600">About</a>
                        <a href="#contact" className="block py-2 text-slate-700 hover:text-blue-600">Contact</a>

                        {!user && (
                            <button
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    openLoginModal();
                                }}
                                className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                <LogIn size={18} />
                                Login
                            </button>
                        )}
                    </div>
                )}
            </nav>
        </header>
    );
}

export default Header;