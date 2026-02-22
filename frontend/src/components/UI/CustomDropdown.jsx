import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Check } from 'lucide-react';

const CustomDropdown = ({ 
    options, 
    value, 
    onChange, 
    placeholder = 'Select',
    className = '',
    icon: Icon
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedOption = options.find(opt => opt.value === value);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center justify-between w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 ${className}`}
            >
                <div className="flex items-center gap-2">
                    {Icon && <Icon className="w-4 h-4 text-slate-500" />}
                    <span className={selectedOption ? 'text-slate-900' : 'text-slate-500'}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-slate-200 rounded-xl shadow-lg animate-dropdown">
                    {options.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => {
                                onChange(option.value);
                                setIsOpen(false);
                            }}
                            className="w-full px-4 py-2.5 text-left hover:bg-blue-50 first:rounded-t-xl last:rounded-b-xl transition-colors duration-150 flex items-center justify-between group"
                        >
                            <span className="text-slate-700 group-hover:text-blue-700">{option.label}</span>
                            {value === option.value && (
                                <Check className="w-4 h-4 text-blue-600 animate-scale" />
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CustomDropdown;