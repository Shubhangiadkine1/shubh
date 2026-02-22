// src/admin/pages/DocumentsPage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { 
    Search, RefreshCw, FileText, Eye, CheckCircle, 
    XCircle, Clock, User, Mail, Shield, 
    Filter, ChevronLeft, ChevronRight,
    BadgeCheck, IdCard, Fingerprint, ChevronDown,
    Phone, Calendar, MapPin, Camera, Copy, Printer,
    Download, AlertCircle
} from 'lucide-react';

const DocumentsPage = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedUserId, setSelectedUserId] = useState('');
    const [showPreview, setShowPreview] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);
    const [previewType, setPreviewType] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {
        filterUsers();
    }, [searchTerm, users, filterStatus]);

    useEffect(() => {
        if (selectedUserId) {
            const user = users.find(u => u._id === selectedUserId);
            setSelectedUser(user || null);
        } else {
            setSelectedUser(null);
        }
    }, [selectedUserId, users]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get('http://localhost:5000/api/admin/users');
            const usersWithDocs = data.filter(u => u.aadharPhoto || u.panPhoto || u.profilePhoto);
            setUsers(usersWithDocs);
            setFilteredUsers(usersWithDocs);
        } catch (error) {
            toast.error('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const filterUsers = () => {
        let filtered = users;

        if (searchTerm) {
            filtered = filtered.filter(user =>
                user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.aadharNumber?.includes(searchTerm) ||
                user.panNumber?.includes(searchTerm) ||
                user.phone?.includes(searchTerm)
            );
        }

        if (filterStatus !== 'all') {
            filtered = filtered.filter(user => {
                if (filterStatus === 'pending') {
                    return (user.aadharPhoto && !user.isAadharVerified) || 
                           (user.panPhoto && !user.isPanVerified);
                } else if (filterStatus === 'verified') {
                    return (user.aadharPhoto && user.isAadharVerified) || 
                           (user.panPhoto && user.isPanVerified);
                }
                return true;
            });
        }

        setFilteredUsers(filtered);
        setCurrentPage(1);
    };

    const handleVerifyDocs = async (userId, type) => {
        try {
            const verifyData = {
                verifyAadhar: type === 'aadhar',
                verifyPan: type === 'pan'
            };
            await axios.put(`http://localhost:5000/api/admin/users/${userId}/verify-docs`, verifyData);

            setUsers(users.map(user => {
                if (user._id === userId) {
                    if (type === 'aadhar') user.isAadharVerified = true;
                    if (type === 'pan') user.isPanVerified = true;
                }
                return user;
            }));

            // Update selected user if it's the same
            if (selectedUser?._id === userId) {
                setSelectedUser(prev => ({
                    ...prev,
                    isAadharVerified: type === 'aadhar' ? true : prev.isAadharVerified,
                    isPanVerified: type === 'pan' ? true : prev.isPanVerified
                }));
            }

            toast.success(
                <div className="flex items-center gap-2">
                    <CheckCircle size={20} className="text-green-500" />
                    <span>{type === 'aadhar' ? 'Aadhar' : 'PAN'} verified successfully</span>
                </div>
            );
        } catch (error) {
            toast.error(
                <div className="flex items-center gap-2">
                    <XCircle size={20} className="text-red-500" />
                    <span>Failed to verify documents</span>
                </div>
            );
        }
    };

    const handleViewDocument = (imageUrl, type) => {
        setPreviewImage(imageUrl);
        setPreviewType(type);
        setShowPreview(true);
    };

    const handleCopyToClipboard = (text, label) => {
        navigator.clipboard.writeText(text);
        toast.info(`${label} copied to clipboard`);
    };

    // Pagination
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const StatusBadge = ({ verified, type }) => {
        return verified ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                <BadgeCheck size={12} />
                Verified
            </span>
        ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                <Clock size={12} />
                Pending
            </span>
        );
    };

    const DocumentViewCard = ({ title, type, photo, number, verified, onVerify, onView }) => (
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-blue-300 transition-all">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        type === 'aadhar' ? 'bg-linear-to-br from-orange-500 to-red-500' : 'bg-linear-to-br from-yellow-500 to-amber-500'
                    }`}>
                        {type === 'aadhar' ? <IdCard size={16} className="text-white" /> : <Fingerprint size={16} className="text-white" />}
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800">{title}</h4>
                        {number && (
                            <p className="text-xs text-gray-500 font-mono">{number}</p>
                        )}
                    </div>
                </div>
                <StatusBadge verified={verified} type={type} />
            </div>
            
            {photo ? (
                <div className="space-y-3">
                    <div 
                        onClick={() => onView(photo, type)}
                        className="relative group cursor-pointer rounded-lg overflow-hidden border-2 border-gray-200 hover:border-blue-400 transition-all"
                    >
                        <img 
                            src={photo} 
                            alt={title} 
                            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Eye size={24} className="text-white" />
                        </div>
                    </div>
                    
                    <div className="flex gap-2">
                        <button
                            onClick={() => onView(photo, type)}
                            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-all"
                        >
                            <Eye size={14} />
                            Preview
                        </button>
                        {!verified && (
                            <button
                                onClick={() => onVerify(type)}
                                className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-all"
                            >
                                <CheckCircle size={14} />
                                Verify
                            </button>
                        )}
                    </div>
                </div>
            ) : (
                <div className="h-32 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400">
                    <Camera size={24} className="mb-1" />
                    <p className="text-xs">No document uploaded</p>
                </div>
            )}
        </div>
    );

    const InfoRow = ({ icon: Icon, label, value, onCopy }) => (
        <div className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600">
                <Icon size={16} />
            </div>
            <div className="flex-1">
                <p className="text-xs text-gray-500">{label}</p>
                <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-800">{value || 'Not provided'}</p>
                    {value && onCopy && (
                        <button
                            onClick={() => onCopy(value, label)}
                            className="text-gray-400 hover:text-blue-600 transition-colors"
                        >
                            <Copy size={14} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <FileText size={24} className="text-blue-600 animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Document Verification
                    </h1>
                    <p className="text-gray-500 mt-1">Verify and manage user documents</p>
                </div>
                
                <div className="flex items-center gap-3">
                    {/* Filter Dropdown */}
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                        <option value="all">All Documents</option>
                        <option value="pending">Pending Verification</option>
                        <option value="verified">Verified</option>
                    </select>

                    {/* Refresh Button */}
                    <button 
                        onClick={fetchUsers}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        disabled={loading}
                    >
                        <RefreshCw size={20} className={`text-gray-600 ${loading ? 'animate-spin' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Search and Customer Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Search Bar */}
                <div className="md:col-span-2 relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search by name, email, phone, Aadhar or PAN..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
                    />
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm('')}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                            <XCircle size={18} />
                        </button>
                    )}
                </div>

                {/* Customer Dropdown */}
                <div className="relative">
                    <select
                        value={selectedUserId}
                        onChange={(e) => setSelectedUserId(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm appearance-none cursor-pointer"
                    >
                        <option value="">Select a customer</option>
                        {filteredUsers.map(user => (
                            <option key={user._id} value={user._id}>
                                {user.name} - {user.email}
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-linear-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
                    <FileText size={24} className="mb-2 opacity-80" />
                    <p className="text-2xl font-bold">{users.length}</p>
                    <p className="text-sm opacity-90">Total Users with Docs</p>
                </div>
                <div className="bg-linear-to-br from-yellow-500 to-amber-500 rounded-xl p-4 text-white">
                    <Clock size={24} className="mb-2 opacity-80" />
                    <p className="text-2xl font-bold">
                        {users.filter(u => (u.aadharPhoto && !u.isAadharVerified) || (u.panPhoto && !u.isPanVerified)).length}
                    </p>
                    <p className="text-sm opacity-90">Pending Verification</p>
                </div>
                <div className="bg-linear-to-br from-green-500 to-emerald-500 rounded-xl p-4 text-white">
                    <CheckCircle size={24} className="mb-2 opacity-80" />
                    <p className="text-2xl font-bold">
                        {users.filter(u => (u.aadharPhoto && u.isAadharVerified) || (u.panPhoto && u.isPanVerified)).length}
                    </p>
                    <p className="text-sm opacity-90">Verified Documents</p>
                </div>
                <div className="bg-linear-to-br from-purple-500 to-pink-500 rounded-xl p-4 text-white">
                    <User size={24} className="mb-2 opacity-80" />
                    <p className="text-2xl font-bold">{filteredUsers.length}</p>
                    <p className="text-sm opacity-90">Filtered Results</p>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">User</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Contact</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Aadhar Status</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">PAN Status</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {paginatedUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        <AlertCircle size={48} className="mx-auto mb-3 text-gray-300" />
                                        <p className="text-lg">No users found</p>
                                        <p className="text-sm">Try adjusting your search or filters</p>
                                    </td>
                                </tr>
                            ) : (
                                paginatedUsers.map(user => (
                                    <tr 
                                        key={user._id} 
                                        className={`hover:bg-blue-50 transition-colors cursor-pointer ${
                                            selectedUserId === user._id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                                        }`}
                                        onClick={() => setSelectedUserId(user._id)}
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                {user.profilePhoto ? (
                                                    <img 
                                                        src={user.profilePhoto} 
                                                        alt={user.name}
                                                        className="w-10 h-10 rounded-lg object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-lg bg-linear-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
                                                        {user.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="font-medium text-gray-800">{user.name}</p>
                                                    <p className="text-xs text-gray-500">ID: {user._id.slice(-6)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm text-gray-600">{user.email}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.aadharPhoto ? (
                                                <StatusBadge verified={user.isAadharVerified} type="aadhar" />
                                            ) : (
                                                <span className="text-xs text-gray-400">Not uploaded</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.panPhoto ? (
                                                <StatusBadge verified={user.isPanVerified} type="pan" />
                                            ) : (
                                                <span className="text-xs text-gray-400">Not uploaded</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                {user.aadharPhoto && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleViewDocument(user.aadharPhoto, 'aadhar');
                                                        }}
                                                        className="px-2 py-2 text-rose-500 rounded-xl border border-rose-200  bg-rose-100 transition-colors"
                                                        title="View Aadhar"
                                                    >
                                                      <Eye/>
                                                    </button>
                                                )}
                                                {user.panPhoto && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleViewDocument(user.panPhoto, 'pan');
                                                        }}
                                                        className="px-2 py-2 text-purple-500 rounded-xl border border-purple-200  bg-purple-100 transition-colors"
                                                        title="View PAN"
                                                    >
                                                       <Eye />
                                                    </button>
                                                )}
                                                {user.aadharPhoto && !user.isAadharVerified && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleVerifyDocs(user._id, 'aadhar');
                                                        }}
                                                        className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                                                        title="Verify Aadhar"
                                                    >
                                                        <BadgeCheck size={18} />
                                                    </button>
                                                )}
                                                {user.panPhoto && !user.isPanVerified && (
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleVerifyDocs(user._id, 'pan');
                                                        }}
                                                        className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                                                        title="Verify PAN"
                                                    >
                                                        <Fingerprint size={18} />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <p className="text-sm text-gray-500">
                            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} results
                        </p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="p-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <span className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                                {currentPage} / {totalPages}
                            </span>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="p-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Selected User Details */}
            {selectedUser && (
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                    <div className="bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-4 flex justify-between items-center">
                        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                            <User size={20} />
                            Customer Details - {selectedUser.name}
                        </h2>
                        <button
                            onClick={() => setSelectedUserId('')}
                            className="text-white hover:text-gray-200"
                        >
                            <XCircle size={20} />
                        </button>
                    </div>
                    
                    <div className="p-6">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Personal Information */}
                            <div className="lg:col-span-1 space-y-4">
                                <div className="bg-gray-50 rounded-xl p-4">
                                    <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                        <User size={16} />
                                        Personal Information
                                    </h3>
                                    <div className="space-y-2">
                                        <InfoRow 
                                            icon={User} 
                                            label="Full Name" 
                                            value={selectedUser.name}
                                            onCopy={handleCopyToClipboard}
                                        />
                                        <InfoRow 
                                            icon={Mail} 
                                            label="Email" 
                                            value={selectedUser.email}
                                            onCopy={handleCopyToClipboard}
                                        />
                                        <InfoRow 
                                            icon={Phone} 
                                            label="Phone" 
                                            value={selectedUser.phone}
                                            onCopy={handleCopyToClipboard}
                                        />
                                        <InfoRow 
                                            icon={Calendar} 
                                            label="Joined" 
                                            value={selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleDateString() : 'N/A'}
                                        />
                                        <InfoRow 
                                            icon={MapPin} 
                                            label="Address" 
                                            value={selectedUser.address}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Documents */}
                            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Aadhar Card */}
                                {selectedUser.aadharPhoto && (
                                    <DocumentViewCard
                                        title="Aadhar Card"
                                        type="aadhar"
                                        photo={selectedUser.aadharPhoto}
                                        number={selectedUser.aadharNumber}
                                        verified={selectedUser.isAadharVerified}
                                        onVerify={() => handleVerifyDocs(selectedUser._id, 'aadhar')}
                                        onView={handleViewDocument}
                                    />
                                )}

                                {/* PAN Card */}
                                {selectedUser.panPhoto && (
                                    <DocumentViewCard
                                        title="PAN Card"
                                        type="pan"
                                        photo={selectedUser.panPhoto}
                                        number={selectedUser.panNumber}
                                        verified={selectedUser.isPanVerified}
                                        onVerify={() => handleVerifyDocs(selectedUser._id, 'pan')}
                                        onView={handleViewDocument}
                                    />
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-gray-200">
                            <button
                                onClick={() => window.print()}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
                            >
                                <Printer size={16} />
                                Print Details
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Image Preview Modal */}
            {showPreview && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="relative max-w-4xl w-full">
                        <div className="absolute -top-12 left-0 text-white flex items-center gap-2">
                            <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">
                                {previewType === 'aadhar' ? 'Aadhar Card' : 'PAN Card'}
                            </span>
                        </div>
                        <button
                            onClick={() => setShowPreview(false)}
                            className="absolute -top-12 right-0 text-white hover:text-gray-300 flex items-center gap-2"
                        >
                            <XCircle size={24} />
                            Close
                        </button>
                        <img 
                            src={previewImage} 
                            alt="Document Preview" 
                            className="w-full rounded-lg shadow-2xl"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default DocumentsPage;