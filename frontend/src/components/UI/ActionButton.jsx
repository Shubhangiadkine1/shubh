// frontend/src/components/ActionButton.jsx
const ActionButton = ({ icon, onClick, children, variant = 'primary', className = '' }) => {
    const variants = {
        primary: 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl',
        success: 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white',
        danger: 'bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white',
        outline: 'border-2 border-slate-300 hover:border-blue-600 hover:text-blue-600 text-slate-700'
    };

    return (
        <button
            onClick={onClick}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 ${variants[variant]} ${className}`}
        >
            {icon}
            {children}
        </button>
    );
};

export default ActionButton;