const Account = require('../models/Account');
const User = require('../models/User');
const { generateAccountNumber } = require('../utils/accountUtils');
const Transaction = require('../models/Transaction');

// Create Account
const createAccount = async (req, res) => {
    try {
        const { accountType } = req.body;
        
        if (!req.user || !req.user._id) {
            return res.status(401).json({ message: 'Access denied because the user could not be identified.' });
        }
        
        const userId = req.user._id;

        const existingAccount = await Account.findOne({ userId, accountType });
        if (existingAccount) {
            return res.status(400).json({ message: 'You already have this type of account.' });
        }

        const accountNumber = await generateAccountNumber();
        
        console.log('Creating account with number:', accountNumber);

        const account = new Account({
            userId,
            accountType,
            accountNumber,
            balance: 0,
            status: 'pending'
        });

        const savedAccount = await account.save();
        console.log('Account saved successfully');

        res.status(201).json(savedAccount);
        
    } catch (error) {
        console.error('Create account error:', error);
        
        if (error.code === 11000) {
            return res.status(400).json({ 
                message: 'There was a problem generating the account number. Please try again.' 
            });
        }
        
        res.status(500).json({ message: error.message });
    }
};

const approveAccount = async (req, res) => {
    try {
        const account = await Account.findById(req.params.accountId);

        if (account) {
            account.status = 'active';
            const updatedAccount = await account.save();
            res.json({ message: 'Account approved', account: updatedAccount });
        } else {
            res.status(404).json({ message: 'Account not f' });
        }
    } catch (error) {
        console.error('Approve account error:', error);
        res.status(500).json({ message: error.message });
    }
};

const getMyAccounts = async (req, res) => {
    try {
        if (!req.user || !req.user._id) {
            return res.status(401).json({ message: '' });
        }
        
        const accounts = await Account.find({ userId: req.user._id });
        res.json(accounts);
    } catch (error) {
        console.error('Get accounts error:', error);
        res.status(500).json({ message: error.message });
    }
};

const deleteAccount = async (req, res) => {
    try {
        const account = await Account.findById(req.params.accountId);
        
        if (!account) {
            return res.status(404).json({ message: ' Account not fount' });
        }

        if (account.balance > 0) {
            return res.status(400).json({ 
                message: ' ' 
            });
        }

        
        await Transaction.deleteMany({
            $or: [
                { fromAccount: account._id },
                { toAccount: account._id }
            ]
        });

        await account.deleteOne();

        res.json({ 
            message: 'Account Successfully created',
            deletedAccount: {
                accountNumber: account.accountNumber,
                accountType: account.accountType
            }
        });

    } catch (error) {
        console.error('Delete account error:', error);
        res.status(500).json({ message: error.message });
    }
};

const searchAccounts = async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q || q.length < 3) {
            return res.json([]);
        }

        console.log('Searching accounts with query:', q);

        const accounts = await Account.find({
            $or: [
                { accountNumber: { $regex: q, $options: 'i' } }
            ]
        }).populate('userId', 'name email profilePhoto');

        const userSearchAccounts = await Account.aggregate([
            {
                $lookup: {
                    from: 'users',
                    localField: 'userId',
                    foreignField: '_id',
                    as: 'user'
                }
            },
            {
                $unwind: '$user'
            },
            {
                $match: {
                    'user.name': { $regex: q, $options: 'i' }
                }
            },
            {
                $project: {
                    accountNumber: 1,
                    accountType: 1,
                    balance: 1,
                    status: 1,
                    userId: '$user._id',
                    'user.name': 1,
                    'user.email': 1,
                    'user.profilePhoto': 1
                }
            }
        ]);

        const allAccounts = [...accounts, ...userSearchAccounts];
        const uniqueAccounts = Array.from(
            new Map(allAccounts.map(item => [item._id.toString(), item])).values()
        );

        console.log(`Found ${uniqueAccounts.length} accounts`);
        res.json(uniqueAccounts);

    } catch (error) {
        console.error('Search accounts error:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createAccount, approveAccount, getMyAccounts,deleteAccount,searchAccounts };