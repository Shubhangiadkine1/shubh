const express = require('express');
const { createAccount, approveAccount, getMyAccounts,searchAccounts } = require('../controller/accountController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').post(protect, createAccount); 
router.get('/search', searchAccounts); 
router.route('/my-accounts').get(protect, getMyAccounts); 
router.route('/:accountId/approve').put(protect, admin, approveAccount); 

module.exports = router;