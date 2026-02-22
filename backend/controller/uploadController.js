const User = require('../models/User');


const uploadProfilePhoto = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Select Your Photo' });
        }

        const user = await User.findById(req.user._id);
        user.profilePhoto = req.file.path; 
        await user.save();

        res.json({
            message: 'Profile Photo Uploaded Successfully',
            photoUrl: req.file.path
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ message: error.message });
    }
};


const uploadAadhar = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Upload Your Aadhar Card' });
        }

        const user = await User.findById(req.user._id);
        user.aadharPhoto = req.file.path;
        user.isAadharVerified = false;
        await user.save();

        res.json({
            message: 'Aadhar Uploaded Successfully',
            documentUrl: req.file.path,
            isVerified: false
        });
    } catch (error) {
        console.error('Aadhar upload error:', error);
        res.status(500).json({ message: error.message });
    }
};

const uploadPan = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Uploaded Your Pancard' });
        }

        const user = await User.findById(req.user._id);
        user.panPhoto = req.file.path;
        user.isPanVerified = false; 
        await user.save();

        res.json({
            message: 'Pancard Uploaded Successfully',
            documentUrl: req.file.path,
            isVerified: false
        });
    } catch (error) {
        console.error('PAN upload error:', error);
        res.status(500).json({ message: error.message });
    }
};


const getMyDocuments = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('profilePhoto aadharPhoto panPhoto isAadharVerified isPanVerified');
        
        res.json({
            profilePhoto: user.profilePhoto || null,
            aadharPhoto: user.aadharPhoto || null,
            panPhoto: user.panPhoto || null,
            isAadharVerified: user.isAadharVerified,
            isPanVerified: user.isPanVerified
        });
    } catch (error) {
        console.error('Get documents error:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    uploadProfilePhoto,
    uploadAadhar,
    uploadPan,
    getMyDocuments
};