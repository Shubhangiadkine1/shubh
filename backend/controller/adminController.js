const User = require('../models/User');
const Account = require('../models/Account');
const Transaction = require('../models/Transaction');

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const approveUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        
        if (!user) {
            return res.status(404).json({ message: 'User Not Found' });
        }

        user.isApprovedByAdmin = true;
        await user.save();

        res.json({ message: 'User Approved Successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getPendingAccounts = async (req, res) => {
    try {
        const accounts = await Account.find({ status: 'pending' }).populate('userId', 'name email');
        res.json(accounts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const verifyDocuments = async (req, res) => {
    try {
        const { verifyAadhar, verifyPan } = req.body;
        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({ message: 'User Not Found' });
        }

        if (verifyAadhar) user.isAadharVerified = true;
        if (verifyPan) user.isPanVerified = true;

        await user.save();
        res.json({ 
            message: 'Documents Verified Successfully',
            isAadharVerified: user.isAadharVerified,
            isPanVerified: user.isPanVerified
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({})
            .populate('fromAccount', 'accountNumber')
            .populate('toAccount', 'accountNumber')
            .sort({ createdAt: -1 })
            .limit(100); 
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Find all user accounts
        const accounts = await Account.find({ userId: user._id });
        
        // Check if any account has balance
        const accountsWithBalance = accounts.filter(acc => acc.balance > 0);
        if (accountsWithBalance.length > 0) {
            return res.status(400).json({ 
                message: 'This user has accounts with balance. Please withdraw or transfer funds first.' 
            });
        }

        // Delete all transactions for each account
        for (const account of accounts) {
            await Transaction.deleteMany({
                $or: [
                    { fromAccount: account._id },
                    { toAccount: account._id }
                ]
            });
        }

        // Delete all accounts
        await Account.deleteMany({ userId: user._id });

        // Delete user documents from Cloudinary if needed
        // Cloudinary delete code here

        // Delete user
        await User.findByIdAndDelete(user._id);

        res.json({ message: 'User and all accounts deleted successfully' });

    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ message: error.message });
    }
};
const cancelAccount = async (req, res) => {
    try {
        const account = await Account.findById(req.params.accountId);
        
        if (!account) {
            return res.status(404).json({ message: 'अकाउंट सापडले नाही' });
        }

        // बॅलन्स चेक करा
        if (account.balance > 0) {
            return res.status(400).json({ 
                message: 'या अकाउंटमध्ये पैसे आहेत. कृपया प्रथम पैसे काढा किंवा ट्रान्सफर करा.' 
            });
        }

        // अकाउंट स्टेटस 'closed' करा (डिलीट न करता)
        account.status = 'closed';
        await account.save();

        res.json({ 
            message: 'अकाउंट यशस्वीरित्या बंद केले',
            account: {
                accountNumber: account.accountNumber,
                status: account.status
            }
        });

    } catch (error) {
        console.error('Cancel account error:', error);
        res.status(500).json({ message: error.message });
    }
};

const getAllAccounts = async (req, res) => {
    try {
        const accounts = await Account.find({})
            .populate('userId', 'name email profilePhoto')
            .sort({ createdAt: -1 });
        
        // Add account statistics
        const accountsWithStats = accounts.map(acc => {
            const accObj = acc.toObject();
            
            // Calculate if account has any transactions (optional)
            return {
                ...accObj,
                accountType: acc.accountType,
                status: acc.status,
                balance: acc.balance,
                user: acc.userId
            };
        });

        res.json(accountsWithStats);
    } catch (error) {
        console.error('Get all accounts error:', error);
        res.status(500).json({ message: error.message });
    }
};



module.exports = {
    getAllUsers,
    approveUser,
    getPendingAccounts,
    verifyDocuments,
    getAllTransactions,
    deleteUser,
    cancelAccount,
    getAllAccounts
};