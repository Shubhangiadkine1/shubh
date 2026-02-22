// backend/src/utils/accountUtils.js
const Account = require('../models/Account');


async function generateAccountNumber() {
    const prefix = 'BANK'; 
    let accountNumber;
    let isUnique = false;
    let attempts = 0;
    
    while (!isUnique && attempts < 10) {
        
        const timestamp = Date.now().toString().slice(-8); 
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0'); 
        
        accountNumber = `${prefix}${timestamp}${random}`;
        
        const existingAccount = await Account.findOne({ accountNumber });
        if (!existingAccount) {
            isUnique = true;
        }
        
        attempts++;
        
        // थोडा वेळ थांबा (timestamp बदलण्यासाठी)
        if (!isUnique && attempts < 10) {
            await new Promise(resolve => setTimeout(resolve, 10));
        }
    }
    
    if (!isUnique) {
        accountNumber = `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
    }
    
    return accountNumber;
}


function formatAccountNumber(accountNumber) {
    if (accountNumber.startsWith('BANK')) {
        const number = accountNumber.substring(4);
        if (number.length >= 8) {
            return `BANK-${number.substring(0, 4)}-${number.substring(4, 8)}`;
        }
    }
    return accountNumber;
}

function isValidAccountNumber(accountNumber) {
    if (!accountNumber || !accountNumber.startsWith('BANK')) {
        return false;
    }
    
    const number = accountNumber.substring(4);
    return number.length >= 8 && !isNaN(number);
}

module.exports = {
    generateAccountNumber,
    formatAccountNumber,
    isValidAccountNumber
};