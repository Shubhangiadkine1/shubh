// frontend/src/components/TransactionCard.jsx
import { Calendar, User, ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';

const TransactionCard = ({ transaction, accountId, onClick }) => {
    const getIcon = () => {
        switch(transaction.type) {
            case 'deposit': return <ArrowDownLeft className="w-5 h-5 text-green-600" />;
            case 'withdrawal': return <ArrowUpRight className="w-5 h-5 text-red-600" />;
            case 'transfer': return <RefreshCw className="w-5 h-5 text-blue-600" />;
            default: return null;
        }
    };

    const getBgColor = () => {
        switch(transaction.type) {
            case 'deposit': return 'bg-green-50 hover:bg-green-100';
            case 'withdrawal': return 'bg-red-50 hover:bg-red-100';
            case 'transfer': return 'bg-blue-50 hover:bg-blue-100';
            default: return 'bg-slate-50 hover:bg-slate-100';
        }
    };

    const getAmountColor = () => {
        switch(transaction.type) {
            case 'deposit': return 'text-green-600';
            case 'withdrawal': return 'text-red-600';
            case 'transfer': return transaction.fromAccount?._id === accountId ? 'text-red-600' : 'text-green-600';
            default: return 'text-slate-600';
        }
    };

    const getAmountSign = () => {
        if (transaction.type === 'deposit') return '+';
        if (transaction.type === 'withdrawal') return '-';
        return transaction.fromAccount?._id === accountId ? '-' : '+';
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    return (
        <div
            onClick={onClick}
            className={`${getBgColor()} border border-slate-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300 cursor-pointer group animate-fadeIn`}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                        transaction.type === 'deposit' ? 'bg-green-200' :
                        transaction.type === 'withdrawal' ? 'bg-red-200' : 'bg-blue-200'
                    }`}>
                        {getIcon()}
                    </div>
                    
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-slate-900 capitalize">
                                {transaction.type}
                            </h4>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${
                                transaction.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                                {transaction.status}
                            </span>
                        </div>
                        
                        <p className="text-sm text-slate-500 flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            {formatDate(transaction.createdAt)}
                        </p>

                        {transaction.type === 'transfer' && (
                            <div className="flex items-center gap-3 mt-1">
                                {transaction.fromAccount && (
                                    <div className="flex items-center gap-1 text-xs text-slate-500">
                                        <User className="w-3 h-3" />
                                        <span>From: {transaction.fromAccount.userId?.name?.split(' ')[0] || 'Unknown'}</span>
                                    </div>
                                )}
                                {transaction.toAccount && (
                                    <div className="flex items-center gap-1 text-xs text-slate-500">
                                        <User className="w-3 h-3" />
                                        <span>To: {transaction.toAccount.userId?.name?.split(' ')[0] || 'Unknown'}</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="text-right">
                    <p className={`text-xl font-bold ${getAmountColor()}`}>
                        {getAmountSign()}{formatCurrency(transaction.amount)}
                    </p>
                    {transaction.balance && (
                        <p className="text-xs text-slate-400">
                            Bal: {formatCurrency(transaction.balance)}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TransactionCard;