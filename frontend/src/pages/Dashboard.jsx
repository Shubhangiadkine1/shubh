// frontend/src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

import axios from 'axios';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';
import { Check, CheckCircleIcon, ClockIcon, Hourglass, X, AlertTriangle, Clock, FileText, User, CheckCircle, CreditCard, XCircle } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth()
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [documents, setDocuments] = useState(null);

    useEffect(() => {
        fetchAccounts();
        fetchDocuments();
    }, []);

    const fetchAccounts = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/accounts/my-accounts');
            setAccounts(data);
            setLoading(false);
        } catch (error) {
            setError('Failed to load accounts. Please try again later.');
            setLoading(false);
        }
    };

    const fetchDocuments = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/upload/my-documents');
            setDocuments(data);
        } catch (error) {
            console.error('Error fetching documents:', error);
        }
    };

    const calculateUploadedCount = () => {
        if (!documents) return 0;
        return (documents.aadharPhoto ? 1 : 0) +
            (documents.panPhoto ? 1 : 0) +
            (documents.profilePhoto ? 1 : 0);
    };

    if (loading) return <Loader />;

    const getStatusConfig = () => {
        if (user?.isApprovedByAdmin === true) {
            return {
                icon: CheckCircleIcon,
                text: 'Verified',
                color: 'text-green-600',
                bgColor: 'bg-green-50',
                borderColor: 'border-green-200',
                iconColor: 'text-green-500'
            };
        } else {
            return {
                icon: ClockIcon,
                text: 'Pending',
                color: 'text-yellow-600',
                bgColor: 'bg-yellow-50',
                borderColor: 'border-yellow-200',
                iconColor: 'text-yellow-500'
            };
        }
    };

    const status = getStatusConfig();
    const StatusIcon = status.icon;


    return (
        <div className='py-10 px-4 sm:px-6 lg:px-8'>
            {/* Header Section */}
            <div className="bg-white rounded-2xl p-8 mb-8  border border-slate-200  ">
                <div className="flex flex-col md:flex-row justify-between items-start s gap-6">
                    {/* User Info Section */}
                    <div className="space-y-3">
                        <div className="space-y-1">
                            <h1 className="text-3xl font-light text-slate-500">Welcome back,</h1>
                            <h1 className="text-4xl font-bold bg-linear-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                                {user?.name}!
                            </h1>
                        </div>

                        <p className="text-slate-500 flex items-center gap-2">
                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            {user?.email}
                        </p>

                        {/* Status Badge */}
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${status.bgColor} border ${status.borderColor}`}>
                            <StatusIcon className={`h-4 w-4 ${status.iconColor}`} />
                            <span className={`text-sm font-semibold ${status.color}`}>{status.text}</span>
                        </div>
                    </div>

                    {calculateUploadedCount() === 3 ? (
                        <div className="group relative w-full md:w-auto">
                            <div className="flex items-center gap-4 px-6 py-4 bg-linear-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
                                {/* Success Icon */}
                                <div className="relative">
                                    <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-20"></div>
                                    <div className="relative w-10 h-10 bg-linear-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                                        <Check className="h-6 w-6 text-white" />
                                    </div>
                                </div>

                                {/* Success Message */}
                                <div>
                                    <p className="text-lg font-bold text-green-800">All Documents Uploaded</p>
                                    <p className="text-sm text-green-600 flex items-center gap-1">
                                        <span className="font-medium">3/3</span> documents uploaded successfully
                                    </p>
                                </div>

                                {/* View Documents Link */}
                                <Link to="/documents" className="ml-4">
                                    <button className="px-4 py-2 bg-linear-to-r from-green-400 to-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors border border-green-300 shadow-sm">
                                        View Documents →
                                    </button>
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <Link to="/documents" className="w-full md:w-auto">
                            <button className="group relative w-full md:w-auto px-6 py-4 bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-xl font-medium text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-3">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                <span>Upload Documents</span>

                                {/* Document Counter */}
                                {documents && (
                                    <span className="absolute -top-2 -right-2 md:relative md:top-0 md:right-0 ml-2 px-2.5 py-1 bg-white text-blue-600 rounded-lg text-sm font-bold shadow-md">
                                        {calculateUploadedCount()}/3
                                    </span>
                                )}

                                <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                            </button>
                        </Link>
                    )}
                </div>
                {calculateUploadedCount() < 3 && documents && (
                    <div className="mt-6 pt-6 border-t border-slate-100">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-600">Document Upload Progress</span>
                            <span className="text-sm font-bold text-blue-600">
                                {calculateUploadedCount()}/3 Complete
                            </span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-linear-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-500"
                                style={{ width: `${(calculateUploadedCount() / 3) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                )}
            </div>

            {/* Document Status Cards */}
            {user && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    <div className={`p-5 rounded-3xl border  bg-white ${documents?.profilePhoto ? ' border-green-400 ring-2 ring-green-500/20' : 'border-red-400 ring-2 ring-red-500/20'}   `}>
                        <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center  ${documents?.profilePhoto ? 'ring-3 ring-green-500/40' : 'ring-3 ring-red-500/40'
                                }`}>
                                <img src={documents?.profilePhoto || '/default-profile.png'} alt="Profile" className="w-full h-full rounded-full" />
                            </div>
                            <div className="">
                                <h4 className="font-semibold text-slate-700">Profile Photo</h4>
                                <p className={`text-sm  mt-1 ${documents?.profilePhoto ? 'bg-green-100 text-green-600 border border-green-200 px-2 py-0.5 rounded-3xl ' : 'bg-red-100 text-red-600 border border-red-200 px-2 py-0.5 rounded-3xl '
                                    }`}>
                                    {documents?.profilePhoto ? (
                                        <span className="flex items-center gap-1">
                                            <span><Check className='w-4 h-4' /></span> Uploaded
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1">
                                            <span><X /></span> Not Uploaded
                                        </span>
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Aadhar Card Status */}
                    <div className={`p-5 rounded-3xl border bg-white  ${documents?.aadharPhoto
                        ? ' border-green-400 ring-2 ring-green-500/20' : 'border-red-400 ring-2 ring-red-500/20'
                        }`}>
                        <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center  ${documents?.profilePhoto ? 'ring-3 ring-green-500/40' : 'ring-3 ring-red-500/40'
                                }`}>
                                <img src={documents?.aadharPhoto || '/default-profile.png'} alt="Profile" className="w-full h-full rounded-full" />
                            </div>
                            <div className="">
                                <h4 className="font-semibold text-slate-700">Aadhar Card</h4>
                                <p className={`text-sm font-medium mt-1 ${documents?.aadharPhoto
                                    ? documents?.isAadharVerified ? 'bg-green-100 text-green-600 border border-green-200 px-2 py-0.5 rounded-3xl' : 'bg-yellow-100 text-yellow-600 border border-yellow-200 px-2 py-0.5 rounded-3xl'
                                    : 'bg-red-100 text-red-600 border border-red-200 px-2 py-0.5 rounded-3xl'
                                    }`}>
                                    {!documents?.aadharPhoto ? (
                                        <span className="flex items-center gap-1">
                                            <span><X className='w-4 h-4' /></span> Not Uploaded
                                        </span>
                                    ) : documents?.isAadharVerified ? (
                                        <span className="flex items-center gap-1">
                                            <span><Check className='w-4 h-4' /></span> Verified
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1">
                                            <span><Hourglass className='w-4 h-4' /></span> Pending Verification
                                        </span>
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* PAN Card Status */}
                    <div className={`p-5 rounded-3xl border bg-white ${documents?.panPhoto
                        ? 'border-green-400 ring-2 ring-green-500/20' : 'border-red-400 ring-2 ring-red-500/20'
                        }`}>
                        <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center  ${documents?.profilePhoto ? 'ring-3 ring-green-500/40' : 'ring-3 ring-red-500/40'
                                }`}>
                                <img src={documents?.panPhoto || '/default-profile.png'} alt="Profile" className="w-full h-full rounded-full" />
                            </div>
                            <div className="">
                                <h4 className="font-semibold text-slate-800">PAN Card</h4>
                                <p className={`text-sm font-medium mt-1 ${documents?.panPhoto
                                    ? documents?.isPanVerified ? 'bg-green-100 text-green-600 border border-green-200 px-2 py-0.5 rounded-3xl' : 'bg-yellow-100 text-yellow-600 border border-yellow-200 px-2 py-0.5 rounded-3xl'
                                    : 'bg-red-100 text-red-600 border border-red-200 px-2 py-0.5 rounded-3xl'
                                    }`}>
                                    {!documents?.panPhoto ? (
                                        <span className="flex items-center gap-1">
                                            <span><X className='w-4 h-4' /></span> Not Uploaded
                                        </span>
                                    ) : documents?.isPanVerified ? (
                                        <span className="flex items-center gap-1">
                                            <span><Check className='w-4 h-4' /></span> Verified
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1">
                                            <span><Hourglass className='w-4 h-4' /></span> Pending Verification
                                        </span>
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* User Approval Warning */}

            {!user?.isApprovedByAdmin && (
                <div className="mb-8 animate-slideIn">
                    <div className="bg-linear-to-rrom-amber-50 to-orange-50/50 rounded-2xl border border-amber-200 shadow-lg overflow-hidden p-6">

                        {/* Header Section */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                            {/* Icon */}
                            <div className="relative shrink-0">
                                <div className="absolute inset-0 bg-amber-400 rounded-full blur-lg opacity-20 animate-pulse"></div>
                                <div className="relative w-14 h-14 bg-linear-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                                    <AlertTriangle className="h-7 w-7 text-white" />
                                </div>
                            </div>

                            {/* Title and Status */}
                            <div className="flex-1 w-full">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div>
                                        <h3 className="text-xl font-bold text-amber-900 flex items-center gap-2">
                                            Approval Pending
                                        </h3>
                                        <p className="text-amber-700 mt-1">
                                            Your account is currently pending admin approval.
                                        </p>
                                    </div>

                                    {/* Status Badge */}
                                    <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-amber-200 self-start sm:self-center">
                                        <Clock className="h-4 w-4 text-amber-600" />
                                        <span className="text-sm font-medium text-amber-700">Under Review</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Document Status Section */}
                        <div className="mt-4 p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-amber-100">
                            <p className="text-sm font-medium text-amber-800 mb-4 flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                Document Verification Status
                            </p>

                            {/* Document Stats - Stacked on mobile, grid on desktop */}
                            <div className="flex flex-col md:grid md:grid-cols-3 gap-3">
                                {/* Profile Photo */}
                                <div className={`flex items-center justify-between p-3 rounded-lg ${documents?.profilePhoto
                                    ? 'bg-green-50/80 border border-green-200'
                                    : 'bg-red-50/80 border border-red-200'
                                    }`}>
                                    <div className="flex items-center gap-2">
                                        <User className={`h-4 w-4 ${documents?.profilePhoto ? 'text-green-600' : 'text-red-600'
                                            }`} />
                                        <span className="text-sm font-medium text-slate-700">Profile Photo</span>
                                    </div>
                                    {documents?.profilePhoto ? (
                                        <div className="flex items-center gap-1">
                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                            <span className="text-xs font-semibold text-green-700">Uploaded</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-1">
                                            <XCircle className="h-4 w-4 text-red-600" />
                                            <span className="text-xs font-semibold text-red-700">Missing</span>
                                        </div>
                                    )}
                                </div>

                                {/* Aadhar Card */}
                                <div className={`flex items-center justify-between p-3 rounded-lg ${documents?.aadharPhoto
                                    ? documents?.isAadharVerified
                                        ? 'bg-green-50/80 border border-green-200'
                                        : 'bg-yellow-50/80 border border-yellow-200'
                                    : 'bg-red-50/80 border border-red-200'
                                    }`}>
                                    <div className="flex items-center gap-2">
                                        <CreditCard className={`h-4 w-4 ${!documents?.aadharPhoto ? 'text-red-600' :
                                            documents?.isAadharVerified ? 'text-green-600' : 'text-yellow-600'
                                            }`} />
                                        <span className="text-sm font-medium text-slate-700">Aadhar Card</span>
                                    </div>
                                    {!documents?.aadharPhoto ? (
                                        <div className="flex items-center gap-1">
                                            <XCircle className="h-4 w-4 text-red-600" />
                                            <span className="text-xs font-semibold text-red-700">Missing</span>
                                        </div>
                                    ) : documents?.isAadharVerified ? (
                                        <div className="flex items-center gap-1">
                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                            <span className="text-xs font-semibold text-green-700">Verified</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-1">
                                            <Clock className="h-4 w-4 text-yellow-600" />
                                            <span className="text-xs font-semibold text-yellow-700">Pending</span>
                                        </div>
                                    )}
                                </div>

                                {/* PAN Card */}
                                <div className={`flex items-center justify-between p-3 rounded-lg ${documents?.panPhoto
                                    ? documents?.isPanVerified
                                        ? 'bg-green-50/80 border border-green-200'
                                        : 'bg-yellow-50/80 border border-yellow-200'
                                    : 'bg-red-50/80 border border-red-200'
                                    }`}>
                                    <div className="flex items-center gap-2">
                                        <FileText className={`h-4 w-4 ${!documents?.panPhoto ? 'text-red-600' :
                                            documents?.isPanVerified ? 'text-green-600' : 'text-yellow-600'
                                            }`} />
                                        <span className="text-sm font-medium text-slate-700">PAN Card</span>
                                    </div>
                                    {!documents?.panPhoto ? (
                                        <div className="flex items-center gap-1">
                                            <XCircle className="h-4 w-4 text-red-600" />
                                            <span className="text-xs font-semibold text-red-700">Missing</span>
                                        </div>
                                    ) : documents?.isPanVerified ? (
                                        <div className="flex items-center gap-1">
                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                            <span className="text-xs font-semibold text-green-700">Verified</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-1">
                                            <Clock className="h-4 w-4 text-yellow-600" />
                                            <span className="text-xs font-semibold text-yellow-700">Pending</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Summary Message */}
                            <div className="mt-4 pt-3 border-t border-amber-200">
                                <p className="text-xs text-amber-600 flex items-center gap-1">
                                    <span className="font-medium">Note:</span>
                                    All documents must be uploaded and verified for admin approval.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Accounts Section */}
           {/* Accounts Section */}
<div className="mt-8">
  {/* Header */}
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
    <div>
      <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
        <span className="bg-blue-100 p-2 rounded-lg">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </span>
        Your Accounts
      </h2>
      <p className="text-sm text-slate-500 mt-1">Manage and track all your bank accounts</p>
    </div>
    
    <Link to="/create-account">
      <button className="group relative px-6 py-3 bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        <span>Open New Account</span>
        <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </button>
    </Link>
  </div>

  {error && (
    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
      <p className="text-red-700 flex items-center gap-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {error}
      </p>
    </div>
  )}

  {accounts.length === 0 ? (
    <div className="text-center py-16 px-4 bg-linear-to-brrom-slate-50 to-slate-100/50 rounded-2xl border-2 border-dashed border-slate-300">
      <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-slate-700 mb-2">No Accounts Yet</h3>
      <p className="text-slate-500 mb-6">You haven't opened any accounts yet. Get started by opening your first account!</p>
      <Link to="/create-account">
        <button className="px-6 py-3 bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Open Your First Account
        </button>
      </Link>
    </div>
  ) : (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {accounts.map(account => (
        <div 
          key={account._id} 
          className="group bg-white rounded-2xl border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
        >
          {/* Card Header with Gradient */}
          <div className={`h-2 w-full ${
            account.status === 'active' ? 'bg-linear-to-rrom-green-400 to-green-500' :
            account.status === 'pending' ? 'bg-linear-to-r from-yellow-400 to-yellow-500' :
            'bg-linear-to-r from-red-400 to-red-500'
          }`}></div>
          
          <div className="p-6">
            {/* Account Type and Status */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">
                  {account.accountType === 'savings' ? '🏦' : '💼'}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-800">
                    {account.accountType === 'savings' ? 'Savings Account' : 'Current Account'}
                  </h3>
                  <p className="text-xs text-slate-500">#{account.accountNumber?.slice(-8)}</p>
                </div>
              </div>
              
              <span className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 ${
                account.status === 'active' ? 'bg-green-100 text-green-700' :
                account.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {account.status === 'active' && (
                  <>
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                    Active
                  </>
                )}
                {account.status === 'pending' && (
                  <>
                    <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full"></span>
                    Pending
                  </>
                )}
                {account.status === 'suspended' && (
                  <>
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                    Suspended
                  </>
                )}
              </span>
            </div>

            {/* Account Details */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-sm text-slate-600">Account Number</span>
                <span className="text-sm font-mono font-medium text-slate-800">{account.accountNumber}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-sm text-slate-600">Balance</span>
                <span className="text-xl font-bold text-slate-900">
                  ₹{account.balance?.toLocaleString() || 0}
                </span>
              </div>
              
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-slate-600">Opened On</span>
                <span className="text-sm text-slate-800">
                  {new Date(account.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>

            {/* Action Buttons - Only show for active accounts */}
            {account.status === 'active' && (
              <div className="grid grid-cols-2 gap-3">
                <Link to={`/account/${account._id}`}>
                  <button className="w-full px-4 py-2.5 bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl text-sm font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    Transactions
                  </button>
                </Link>
                
                <Link to={`/send-money/${account._id}`}>
                  <button className="w-full px-4 py-2.5 bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl text-sm font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    Send Money
                  </button>
                </Link>
              </div>
            )}

            {/* Pending Account Message */}
            {account.status === 'pending' && (
              <div className="p-3 bg-yellow-50 rounded-xl border border-yellow-200">
                <p className="text-xs text-yellow-700 flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Your account is being reviewed. This usually takes 24-48 hours.</span>
                </p>
              </div>
            )}

            {/* Suspended Account Message */}
            {account.status === 'suspended' && (
              <div className="p-3 bg-red-50 rounded-xl border border-red-200">
                <p className="text-xs text-red-700 flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>This account has been suspended. Please contact support.</span>
                </p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )}
</div>
        </div>
    );
}

export default Dashboard;