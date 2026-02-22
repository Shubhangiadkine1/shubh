const Transaction = require('../models/Transaction');
const Account = require('../models/Account');
const { createTransaction } = require('../utils/transactionUtils');

const depositMoney = async (req, res) => {
    try {
        const { accountId, amount, description } = req.body;

        const account = await Account.findById(accountId);
        if (!account) {
            return res.status(404).json({ message: 'Account not found' });
        }

        if (account.status !== 'active') {
            return res.status(400).json({ message: 'This account is not active. Please contact admin.' });
        }

        account.balance += Number(amount);
        await account.save();

        const transaction = await createTransaction({
            toAccount: accountId,
            toAccountNumber: account.accountNumber,
            amount: Number(amount),
            type: 'deposit',
            description: description || 'Cash Deposit',
            status: 'completed'
        });

        res.status(201).json({
            message: 'Money deposit successful',
            transaction,
            newBalance: account.balance
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const withdrawMoney = async (req, res) => {
    try {
        const { accountId, amount, description } = req.body;

        const account = await Account.findById(accountId);
        if (!account) {
            return res.status(404).json({ message: 'Account not found' });
        }

        if (account.status !== 'active') {
            return res.status(400).json({ message: 'This account is not active.' });
        }

        if (account.balance < amount) {
            return res.status(400).json({ message: 'Insufficient balance in the account' });
        }

        account.balance -= Number(amount);
        await account.save();

        const reference = 'WITHDRAW' + Date.now() + Math.floor(Math.random() * 10000);

        const transaction = await Transaction.create({
            fromAccount: accountId,
            fromAccountNumber: account.accountNumber,
            amount: Number(amount),
            type: 'withdrawal',
            description: description || 'Cash Withdrawal',
            status: 'completed',
            reference: reference  
        });

        res.status(201).json({
            message: 'Money withdrawn successfully',
            transaction,
            newBalance: account.balance
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const sendMoney = async (req, res) => {
    try {
        const { fromAccountId, toAccountNumber, amount, description } = req.body;

        const fromAccount = await Account.findById(fromAccountId);
        if (!fromAccount) {
            return res.status(404).json({ message: 'Account not found' });
        }

        if (fromAccount.status !== 'active') {
            return res.status(400).json({ message: 'This account is not active.' });
        }

        if (fromAccount.balance < amount) {
            return res.status(400).json({ message: 'Insufficient balance in the account' });
        }

        // Find beneficiary account
        const toAccount = await Account.findOne({ accountNumber: toAccountNumber });
        if (!toAccount) {
            return res.status(404).json({ message: 'Beneficiary account not found. Please check the account number.' });
        }

        if (toAccount.status !== 'active') {
            return res.status(400).json({ message: 'Beneficiary account is not active.' });
        }

        fromAccount.balance -= Number(amount);
        await fromAccount.save();

        toAccount.balance += Number(amount);
        await toAccount.save();

        // ✅ Add reference for transfer
        const reference = 'TRF' + Date.now() + Math.floor(Math.random() * 10000);

        const transaction = await Transaction.create({
            fromAccount: fromAccountId,
            toAccount: toAccount._id,
            fromAccountNumber: fromAccount.accountNumber,
            toAccountNumber: toAccount.accountNumber,
            amount: Number(amount),
            type: 'transfer',
            description: description || 'Fund Transfer',
            status: 'completed',
            reference: reference  // ✅ Add reference here
        });

        res.status(201).json({
            message: 'Money sent successfully',
            transaction,
            newBalance: fromAccount.balance
        });

    } catch (error) {
        console.error('Send money error:', error);
        res.status(500).json({ message: error.message });
    }
};

const getMyTransactions = async (req, res) => {
    try {
        const userAccounts = await Account.find({ userId: req.user._id });
        const accountIds = userAccounts.map(acc => acc._id);

        const transactions = await Transaction.find({
            $or: [
                { fromAccount: { $in: accountIds } },
                { toAccount: { $in: accountIds } }
            ]
        })
        .populate({
            path: 'fromAccount',
            populate: { 
                path: 'userId', 
                select: 'name email profilePhoto' 
            }
        })
        .populate({
            path: 'toAccount',
            populate: { 
                path: 'userId', 
                select: 'name email profilePhoto' 
            }
        })
        .sort({ createdAt: -1 });

        // Add transaction context for each transaction
        const enhancedTransactions = transactions.map(txn => {
            const txnObj = txn.toObject();
            
            // Check if current user is sender or receiver
            const isFromUser = accountIds.some(id => 
                txn.fromAccount && txn.fromAccount._id && 
                id.toString() === txn.fromAccount._id.toString()
            );
            
            const isToUser = accountIds.some(id => 
                txn.toAccount && txn.toAccount._id && 
                id.toString() === txn.toAccount._id.toString()
            );

            txnObj.currentUserRole = isFromUser ? 'sender' : (isToUser ? 'receiver' : 'other');
            
            // Add other party details
            if (txnObj.currentUserRole === 'sender') {
                txnObj.otherParty = txnObj.toAccount;
                txnObj.transactionType = 'sent';
            } else if (txnObj.currentUserRole === 'receiver') {
                txnObj.otherParty = txnObj.fromAccount;
                txnObj.transactionType = 'received';
            }

            // Add human-readable status
            txnObj.statusText = txnObj.status === 'completed' ? 'Success' : 
                                txnObj.status === 'pending' ? 'Pending' : 'Failed';
            
            // Add amount with sign
            txnObj.amountWithSign = (txnObj.currentUserRole === 'sender' ? '-' : '+') + 
                                   '₹' + txnObj.amount.toLocaleString();

            return txnObj;
        });

        res.json(enhancedTransactions);
    } catch (error) {
        console.error('Get my transactions error:', error);
        res.status(500).json({ message: error.message });
    }
};

const getAccountTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({
            $or: [
                { fromAccount: req.params.accountId },
                { toAccount: req.params.accountId }
            ]
        })
        .populate({
            path: 'fromAccount',
            populate: { 
                path: 'userId', 
                select: 'name email profilePhoto aadharNumber panNumber' 
            }
        })
        .populate({
            path: 'toAccount',
            populate: { 
                path: 'userId', 
                select: 'name email profilePhoto aadharNumber panNumber' 
            }
        })
        .sort({ createdAt: -1 });

        // Get current account details
        const currentAccount = await Account.findById(req.params.accountId)
            .populate('userId', 'name email profilePhoto');

        // Enhance transactions with detailed information
        const enhancedTransactions = transactions.map(txn => {
            const txnObj = txn.toObject();
            
            // Determine if current account is sender or receiver
            const isSender = txn.fromAccount && 
                txn.fromAccount._id.toString() === req.params.accountId;
            
            const isReceiver = txn.toAccount && 
                txn.toAccount._id.toString() === req.params.accountId;

            txnObj.direction = isSender ? 'outgoing' : (isReceiver ? 'incoming' : 'other');
            
            // Add sender details
            if (txnObj.fromAccount && txnObj.fromAccount.userId) {
                txnObj.sender = {
                    accountNumber: txnObj.fromAccount.accountNumber,
                    accountType: txnObj.fromAccount.accountType,
                    name: txnObj.fromAccount.userId.name,
                    email: txnObj.fromAccount.userId.email,
                    profilePhoto: txnObj.fromAccount.userId.profilePhoto,
                    aadharNumber: txnObj.fromAccount.userId.aadharNumber,
                    panNumber: txnObj.fromAccount.userId.panNumber
                };
            }

            // Add receiver details
            if (txnObj.toAccount && txnObj.toAccount.userId) {
                txnObj.receiver = {
                    accountNumber: txnObj.toAccount.accountNumber,
                    accountType: txnObj.toAccount.accountType,
                    name: txnObj.toAccount.userId.name,
                    email: txnObj.toAccount.userId.email,
                    profilePhoto: txnObj.toAccount.userId.profilePhoto,
                    aadharNumber: txnObj.toAccount.userId.aadharNumber,
                    panNumber: txnObj.toAccount.userId.panNumber
                };
            }

            // Add current account info
            txnObj.currentAccount = {
                accountNumber: currentAccount?.accountNumber,
                accountType: currentAccount?.accountType,
                name: currentAccount?.userId?.name,
                email: currentAccount?.userId?.email
            };

            // Transaction type specific details
            if (txnObj.type === 'deposit') {
                txnObj.fromInfo = 'Cash Deposit';
                txnObj.toInfo = txnObj.receiver?.name || 'Self';
            } else if (txnObj.type === 'withdrawal') {
                txnObj.fromInfo = txnObj.sender?.name || 'Self';
                txnObj.toInfo = 'Cash Withdrawal';
            } else if (txnObj.type === 'transfer') {
                txnObj.fromInfo = txnObj.sender?.name || 'Unknown';
                txnObj.toInfo = txnObj.receiver?.name || 'Unknown';
            }

            // Add formatted amount
            txnObj.formattedAmount = '₹' + txnObj.amount.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

            // Add formatted date
            txnObj.formattedDate = new Date(txnObj.createdAt).toLocaleString('en-IN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            });

            return txnObj;
        });

        res.json({
            account: {
                accountNumber: currentAccount?.accountNumber,
                accountType: currentAccount?.accountType,
                balance: currentAccount?.balance,
                owner: {
                    name: currentAccount?.userId?.name,
                    email: currentAccount?.userId?.email,
                    profilePhoto: currentAccount?.userId?.profilePhoto
                }
            },
            transactions: enhancedTransactions,
            summary: {
                totalTransactions: enhancedTransactions.length,
                totalCredits: enhancedTransactions
                    .filter(t => t.direction === 'incoming')
                    .reduce((sum, t) => sum + t.amount, 0),
                totalDebits: enhancedTransactions
                    .filter(t => t.direction === 'outgoing')
                    .reduce((sum, t) => sum + t.amount, 0)
            }
        });

    } catch (error) {
        console.error('Get account transactions error:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    depositMoney,
    withdrawMoney,
    sendMoney,
    getMyTransactions,
    getAccountTransactions
};