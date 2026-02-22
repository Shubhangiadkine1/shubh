const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    fromAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account',
        required: function() { return this.type !== 'deposit'; }
    },
    toAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account',
        required: function() { return this.type !== 'withdrawal'; } 
    },
    fromAccountNumber: {
        type: String 
    },
    toAccountNumber: {
        type: String 
    },
    amount: {
        type: Number,
        required: [true, 'Amount is required for the transaction'],
        min: [1, 'Minimum amount is 1 rupee']
    },
    type: {
        type: String,
        enum: ['deposit', 'withdrawal', 'transfer'],
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'completed'
    },
    description: {
        type: String,
        default: ''
    },
    reference: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});


module.exports = mongoose.model('Transaction', TransactionSchema);