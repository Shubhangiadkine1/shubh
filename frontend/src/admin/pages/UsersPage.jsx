// src/admin/pages/UsersPage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Eye, CheckCircle, Trash2, Search, RefreshCw } from 'lucide-react';

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {
        filterUsers();
    }, [searchTerm, users]);

    const fetchUsers = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/admin/users');
            setUsers(data);
            setFilteredUsers(data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to fetch users');
            setLoading(false);
        }
    };

    const filterUsers = () => {
        const filtered = users.filter(user =>
            user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredUsers(filtered);
    };

    const handleApproveUser = async (userId) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/users/${userId}/approve`);
            setUsers(users.map(user =>
                user._id === userId ? { ...user, isApprovedByAdmin: true } : user
            ));
            toast.success('User approved successfully');
        } catch (error) {
            toast.error('Failed to approve user');
        }
    };

    const handleDeleteUser = async (userId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        
        try {
            await axios.delete(`http://localhost:5000/api/admin/users/${userId}`);
            setUsers(users.filter(u => u._id !== userId));
            toast.success('User deleted successfully');
        } catch (error) {
            toast.error('Failed to delete user');
        }
    };

    const Badge = ({ status, text }) => {
        const styles = {
            verified: 'bg-green-100 text-green-800',
            pending: 'bg-yellow-100 text-yellow-800',
            missing: 'bg-slate-100 text-slate-800',
            approved: 'bg-green-100 text-green-800'
        };

        return (
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status] || styles.missing}`}>
                {text}
            </span>
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-900">Users Management</h1>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 w-64"
                        />
                    </div>
                    <button onClick={fetchUsers} className="p-2 hover:bg-slate-100 rounded-lg">
                        <RefreshCw size={18} className="text-slate-600" />
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">User</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Contact</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Aadhar</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">PAN</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {filteredUsers.map(user => (
                                <tr key={user._id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            {user.profilePhoto ? (
                                                <img src={user.profilePhoto} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                                            ) : (
                                                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                                                    {user.name?.charAt(0).toUpperCase()}
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-medium text-slate-900">{user.name}</p>
                                                <p className="text-sm text-slate-500">ID: {user._id.slice(-6)}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{user.email}</td>
                                    <td className="px-6 py-4">
                                        <Badge
                                            status={user.isAadharVerified ? 'verified' : user.aadharNumber ? 'pending' : 'missing'}
                                            text={user.isAadharVerified ? 'Verified' : user.aadharNumber ? 'Pending' : 'Not Added'}
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge
                                            status={user.isPanVerified ? 'verified' : user.panNumber ? 'pending' : 'missing'}
                                            text={user.isPanVerified ? 'Verified' : user.panNumber ? 'Pending' : 'Not Added'}
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge
                                            status={user.isApprovedByAdmin ? 'approved' : 'pending'}
                                            text={user.isApprovedByAdmin ? 'Approved' : 'Pending'}
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg" title="View Documents">
                                                <Eye size={16} />
                                            </button>
                                            {!user.isApprovedByAdmin && (
                                                <button 
                                                    onClick={() => handleApproveUser(user._id)}
                                                    className="p-2 hover:bg-green-50 text-green-600 rounded-lg"
                                                    title="Approve User"
                                                >
                                                    <CheckCircle size={16} />
                                                </button>
                                            )}
                                            <button 
                                                onClick={() => handleDeleteUser(user._id)}
                                                className="p-2 hover:bg-red-50 text-red-600 rounded-lg"
                                                title="Delete User"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredUsers.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-slate-500">No users found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UsersPage;