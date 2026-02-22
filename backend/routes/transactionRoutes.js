const express = require('express');
const {
    depositMoney,
    withdrawMoney,
    sendMoney,
    getMyTransactions,
    getAccountTransactions
} = require('../controller/transactionController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect); 

router.post('/deposit', depositMoney);
router.post('/withdraw', withdrawMoney);
router.post('/send', sendMoney);
router.get('/my-transactions', getMyTransactions);
router.get('/account/:accountId', getAccountTransactions);

module.exports = router;