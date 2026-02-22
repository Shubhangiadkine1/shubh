
const { v2: cloudinary } = require("cloudinary");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
});

const profileStorage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'bank-profiles',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
        transformation: [{ width: 300, height: 300, crop: 'limit' }],
    },
});


const documentStorage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'bank-documents',
        allowed_formats: ['jpg', 'png', 'jpeg', 'pdf', 'webp'],
        transformation: [{ width: 1000, height: 1000, crop: 'limit' }],
        resource_type: 'auto', 
    },
});


const uploadProfilePhoto = multer({ 
    storage: profileStorage,
    limits: { fileSize: 2 * 1024 * 1024 }
});

const uploadDocument = multer({ 
    storage: documentStorage,
    limits: { fileSize: 5 * 1024 * 1024 } 
});

module.exports = { 
    cloudinary, 
    uploadProfilePhoto, 
    uploadDocument 
};