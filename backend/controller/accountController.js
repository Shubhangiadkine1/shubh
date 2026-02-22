const Account = require('../models/Account');
const User = require('../models/User');
const { generateAccountNumber } = require('../utils/accountUtils');
const Transaction = require('../models/Transaction');

// Create Account
const createAccount = async (req, res) => {
    try {
        const { accountType } = req.body;
        
        if (!req.user || !req.user._id) {
            return res.status(401).json({ message: 'यूजर ओळखू न शकल्याने प्रवेश नाकारला' });
        }
        
        const userId = req.user._id;

        // चेक करा की यूजरचे या टाइपचे खाते आधीपासून आहे का?
        const existingAccount = await Account.findOne({ userId, accountType });
        if (existingAccount) {
            return res.status(400).json({ message: 'या प्रकारचे खाते तुमच्याकडे आधीपासूनच आहे' });
        }

        // युनिक अकाउंट नंबर जनरेट करा (युटिलिटी वापरून)
        const accountNumber = await generateAccountNumber();
        
        console.log('Creating account with number:', accountNumber);

        // नवीन खाते तयार करा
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
        
        // डुप्लिकेट की एरर आली तर
        if (error.code === 11000) {
            return res.status(400).json({ 
                message: 'अकाउंट नंबर जनरेट करताना समस्या आली. कृपया पुन्हा प्रयत्न करा.' 
            });
        }
        
        res.status(500).json({ message: error.message });
    }
};

// Approve Account 
const approveAccount = async (req, res) => {
    try {
        const account = await Account.findById(req.params.accountId);

        if (account) {
            account.status = 'active';
            const updatedAccount = await account.save();
            res.json({ message: 'खाते अप्रुव झाले', account: updatedAccount });
        } else {
            res.status(404).json({ message: 'खाते सापडले नाही' });
        }
    } catch (error) {
        console.error('Approve account error:', error);
        res.status(500).json({ message: error.message });
    }
};

// Get All Accounts
const getMyAccounts = async (req, res) => {
    try {
        if (!req.user || !req.user._id) {
            return res.status(401).json({ message: 'यूजर ओळखू न शकल्याने प्रवेश नाकारला' });
        }
        
        const accounts = await Account.find({ userId: req.user._id });
        res.json(accounts);
    } catch (error) {
        console.error('Get accounts error:', error);
        res.status(500).json({ message: error.message });
    }
};

// Delete Account
const deleteAccount = async (req, res) => {
    try {
        const account = await Account.findById(req.params.accountId);
        
        if (!account) {
            return res.status(404).json({ message: 'अकाउंट सापडले नाही' });
        }

        // चेक करा की अकाउंटमध्ये बॅलन्स तर नाही?
        if (account.balance > 0) {
            return res.status(400).json({ 
                message: 'या अकाउंटमध्ये पैसे आहेत. कृपया प्रथम पैसे काढा किंवा ट्रान्सफर करा.' 
            });
        }

        // अकाउंट डिलीट करण्यापूर्वी त्याचे सर्व ट्रांझॅक्शन हटवायचे का?
        // पर्याय 1: ट्रांझॅक्शन ही हटवा
        await Transaction.deleteMany({
            $or: [
                { fromAccount: account._id },
                { toAccount: account._id }
            ]
        });

        // पर्याय 2: ट्रांझॅक्शन ठेवायचे असतील तर ही लाइन कमेंट करा

        // अकाउंट डिलीट करा
        await account.deleteOne();

        res.json({ 
            message: 'अकाउंट यशस्वीरित्या डिलीट झाले',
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

// Search Account
const searchAccounts = async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q || q.length < 3) {
            return res.json([]);
        }

        console.log('Searching accounts with query:', q);

        // Search by account number or user name
        const accounts = await Account.find({
            $or: [
                { accountNumber: { $regex: q, $options: 'i' } }
            ]
        }).populate('userId', 'name email profilePhoto');

        // Also search by user name (this requires aggregation)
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

        // Combine both results and remove duplicates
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