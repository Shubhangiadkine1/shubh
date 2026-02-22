const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { uploadProfilePhoto, uploadAadhar, uploadPan, getMyDocuments } = require('../controller/uploadController');
const { uploadProfilePhoto: profileUpload, uploadDocument } = require('../config/cloudinary');

router.use(protect);


router.post('/profile-photo', profileUpload.single('photo'), uploadProfilePhoto);
router.post('/aadhar', uploadDocument.single('document'), uploadAadhar);
router.post('/pan', uploadDocument.single('document'), uploadPan);
router.get('/my-documents', getMyDocuments);

module.exports = router;