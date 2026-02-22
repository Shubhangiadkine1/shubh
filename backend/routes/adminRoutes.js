const express = require('express');
const {
    getAllUsers,
    approveUser,
    getPendingAccounts,
    verifyDocuments,
    getAllTransactions,
    cancelAccount,
    deleteUser,
    getAllAccounts
} = require('../controller/adminController');
const { protect, admin } = require('../middleware/authMiddleware');
const { deleteAccount }  = require ('../controller/accountController');
const router = express.Router();

router.use(protect, admin);

router.get('/users', getAllUsers);
router.put('/users/:userId/approve', approveUser);
router.put('/users/:userId/verify-docs', verifyDocuments);
router.delete('/users/:userId', deleteUser);                  
router.get('/all-accounts', getAllAccounts); 
router.get('/pending-accounts', getPendingAccounts);
router.get('/transactions', getAllTransactions);
router.delete('/accounts/:accountId', deleteAccount);
router.put('/users/:userId/accounts/:accountId/cancel', cancelAccount);

module.exports = router;