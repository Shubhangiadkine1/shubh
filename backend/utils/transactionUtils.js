const Transaction = require('../models/Transaction');

function generateReference() {
    return 'TXN' + Date.now() + Math.floor(Math.random() * 10000);
}

async function createTransaction(transactionData) {
    if (!transactionData.reference) {
        transactionData.reference = generateReference();
    }
    const transaction = await Transaction.create(transactionData);
    return transaction;
}

module.exports = {
    generateReference,
    createTransaction
};