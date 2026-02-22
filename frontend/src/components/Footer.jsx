// frontend/src/components/Footer.jsx
import { 
    Home as HomeIcon,
    Phone,
    Mail,
    MapPin,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Github
} from 'lucide-react';

function Footer() {
    return (
        <footer className="bg-slate-900 text-white py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <HomeIcon className="h-6 w-6 text-blue-400" />
                            <span className="text-lg font-bold">BankSecure</span>
                        </div>
                        <p className="text-slate-400 text-sm">
                            Your trusted partner for all banking needs. Secure, reliable, and innovative.
                        </p>
                        <div className="flex gap-4 mt-4">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Github size={20} />
                            </a>
                        </div>
                    </div>
                    
                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-slate-400">
                            <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                            <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    
                    {/* Services */}
                    <div>
                        <h3 className="font-semibold mb-4">Services</h3>
                        <ul className="space-y-2 text-slate-400">
                            <li>Savings Accounts</li>
                            <li>Current Accounts</li>
                            <li>Money Transfer</li>
                            <li>Online Banking</li>
                            <li>Mobile Banking</li>
                        </ul>
                    </div>
                    
                    {/* Contact Info */}
                    <div>
                        <h3 className="font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-2 text-slate-400">
                            <li className="flex items-center gap-2">
                                <Phone size={16} />
                                +91 1234567890
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail size={16} />
                                support@banksecure.com
                            </li>
                            <li className="flex items-center gap-2">
                                <MapPin size={16} />
                                Mumbai, India
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
                    <p>&copy; {new Date().getFullYear()} BankSecure. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;