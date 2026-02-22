// frontend/src/pages/DocumentUpload.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { 
  Upload, 
  User, 
  CreditCard, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Eye 
} from 'lucide-react';

function DocumentUpload() {
    const { user } = useAuth();
    const navigate = useNavigate();
    
    // File states
    const [profilePhoto, setProfilePhoto] = useState(null);
    const [aadharPhoto, setAadharPhoto] = useState(null);
    const [panPhoto, setPanPhoto] = useState(null);
    
    // Preview states - these will store Cloudinary URLs directly
    const [profilePreview, setProfilePreview] = useState('');
    const [aadharPreview, setAadharPreview] = useState('');
    const [panPreview, setPanPreview] = useState('');
    
    // Separate uploading states
    const [uploadingProfile, setUploadingProfile] = useState(false);
    const [uploadingAadhar, setUploadingAadhar] = useState(false);
    const [uploadingPan, setUploadingPan] = useState(false);
    
    // Success message states
    const [profileMessage, setProfileMessage] = useState('');
    const [aadharMessage, setAadharMessage] = useState('');
    const [panMessage, setPanMessage] = useState('');
    
    const [documents, setDocuments] = useState({
        profilePhoto: '',
        aadharPhoto: '',
        panPhoto: '',
        isAadharVerified: false,
        isPanVerified: false
    });

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/upload/my-documents');
            setDocuments(data);
            
            if (data.profilePhoto) {
                                            setProfilePreview(data.profilePhoto);
            }
            if (data.aadharPhoto) {
                setAadharPreview(data.aadharPhoto);
            }
            if (data.panPhoto) {
                setPanPreview(data.panPhoto);
            }
        } catch (error) {
            console.error('Error fetching documents:', error);
        }
    };

    const handleFileChange = (e, setFile, setPreview, setMessage) => {
        const file = e.target.files[0];
        if (file) {
            setFile(file);
            setPreview(URL.createObjectURL(file));
            setMessage('');
        }
    };

    const handleProfileUpload = async () => {
        if (!profilePhoto) {
            setProfileMessage('Upload Profile Photo first!');
            return;
        }

        const formData = new FormData();
        formData.append('photo', profilePhoto);

        setUploadingProfile(true);
        setProfileMessage('');

        try {
            const { data } = await axios.post('http://localhost:5000/api/upload/profile-photo', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setProfileMessage('Profile photo uploaded successfully!');
            
            // Clear local states
            setProfilePhoto(null);
            document.getElementById('profile-input').value = '';
            
            await fetchDocuments();
            
        } catch (error) {
            console.error('Upload error:', error);
            setProfileMessage('❌ Profile photo upload failed');
        } finally {
            setUploadingProfile(false);
        }
    };

    const handleAadharUpload = async () => {
        if (!aadharPhoto) {
            setAadharMessage('Please select Aadhar card first!');
            return;
        }

        const formData = new FormData();
        formData.append('document', aadharPhoto);

        setUploadingAadhar(true);
        setAadharMessage('');

        try {
            await axios.post('http://localhost:5000/api/upload/aadhar', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setAadharMessage('Aadhar card uploaded successfully!');
            
            // Clear local states
            setAadharPhoto(null);
            document.getElementById('aadhar-input').value = '';
            
            // Fetch updated documents
            await fetchDocuments();
            
        } catch (error) {
            console.error('Upload error:', error);
            setAadharMessage('Uploading Aadhar card failed');
        } finally {
            setUploadingAadhar(false);
        }
    };

    const handlePanUpload = async () => {
        if (!panPhoto) {
            setPanMessage('Please select PAN card first!');
            return;
        }

        const formData = new FormData();
        formData.append('document', panPhoto);

        setUploadingPan(true);
        setPanMessage('');

        try {
            await axios.post('http://localhost:5000/api/upload/pan', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setPanMessage('Pancard Uploaded Successfully!');
            
            // Clear local states
            setPanPhoto(null);
            document.getElementById('pan-input').value = '';
            
            // Fetch updated documents
            await fetchDocuments();
            
        } catch (error) {
            console.error('Upload error:', error);
            setPanMessage(' PAN card upload failed');
        } finally {
            setUploadingPan(false);
        }
    };

    // Rest of your component remains the same...
    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Upload Documents</h1>
                    <p className="text-slate-600">Upload All Documents</p>
                </div>

                {/* Three Cards in One Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    
                    {/* Profile Photo Card */}
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                        <div className="bg-linear-to-r from-blue-500 to-blue-600 px-4 py-3">
                            <div className="flex items-center gap-2">
                                <User className="h-5 w-5 text-white" />
                                <h2 className="text-lg font-semibold text-white">Profile Photo</h2>
                            </div>
                        </div>
                        
                        <div className="p-4">
                            {/* Preview - Now using Cloudinary URL directly */}
                            <div className="flex justify-center mb-3">
                                {profilePreview ? (
                                    <div className="relative group">
                                        <img 
                                            src={profilePreview} 
                                            alt="Profile" 
                                            className="w-20 h-20 rounded-full object-cover border-3 border-blue-100 shadow-md"
                                            onError={(e) => {
                                                console.error('Error loading image:', profilePreview);
                                                e.target.style.display = 'none';
                                            }}
                                        />
                                       
                                    </div>
                                ) : (
                                    <div className="w-20 h-20 rounded-full bg-slate-100 border-3 border-slate-200 flex items-center justify-center">
                                        <User className="h-8 w-8 text-slate-400" />
                                    </div>
                                )}
                            </div>

                            {/* Status Badge */}
                            {documents.profilePhoto && (
                                <div className="flex justify-center mb-3">
                                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-50">
                                        <CheckCircle className="h-3 w-3 text-green-600" />
                                        <span className="text-xs font-medium text-green-600">Uploaded</span>
                                    </div>
                                </div>
                            )}

                            {/* Upload Area */}
                            <div className="border-2 border-dashed border-slate-300 rounded-xl p-3 bg-slate-50 mb-3">
                                <input
                                    id="profile-input"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, setProfilePhoto, setProfilePreview, setProfileMessage)}
                                    className="hidden"
                                />
                                
                                <label 
                                    htmlFor="profile-input"
                                    className="cursor-pointer block text-center"
                                >
                                    <Upload className="h-5 w-5 text-slate-400 mx-auto mb-1" />
                                    <span className="text-xs text-slate-600 truncate block">
                                        {profilePhoto ? profilePhoto.name : 'Choose file'}
                                    </span>
                                </label>
                            </div>

                            {/* Upload Button */}
                            <button
                                onClick={handleProfileUpload}
                                disabled={uploadingProfile || !profilePhoto}
                                className={`w-full py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition-all ${
                                    uploadingProfile || !profilePhoto
                                        ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                                        : 'bg-linear-to-r from-blue-600 to-blue-700 text-white shadow hover:shadow-md'
                                }`}
                            >
                                {uploadingProfile ? (
                                    <>
                                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Uploading...</span>
                                    </>
                                ) : (
                                    <>
                                        <Upload className="h-3 w-3" />
                                        <span>Upload</span>
                                    </>
                                )}
                            </button>

                            {/* Message */}
                            {profileMessage && (
                                <div className={`mt-2 p-2 rounded-lg flex items-center gap-1 text-xs ${
                                    profileMessage.includes('✅') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                                }`}>
                                    {profileMessage.includes('✅') ? (
                                        <CheckCircle className="h-3 w-3 shrink-0" />
                                    ) : (
                                        <AlertCircle className="h-3 w-3 shrink-0" />
                                    )}
                                    <span className="truncate">{profileMessage}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Aadhar Card Card */}
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                        <div className="bg-linear-to-r from-purple-500 to-purple-600 px-4 py-3">
                            <div className="flex items-center gap-2">
                                <CreditCard className="h-5 w-5 text-white" />
                                <h2 className="text-lg font-semibold text-white">Aadhar Card</h2>
                            </div>
                        </div>
                        
                        <div className="p-4">
                            {/* Preview */}
                            <div className="flex justify-center mb-3">
                                {aadharPreview ? (
                                    <div className="relative group">
                                        <img 
                                            src={aadharPreview} 
                                            alt="Aadhar" 
                                            className="w-20 h-20 rounded-full object-cover border-3 border-purple-100 shadow-md"
                                        />
                                      
                                    </div>
                                ) : (
                                    <div className="w-24 h-16 bg-slate-100 rounded-lg border-2 border-slate-200 flex items-center justify-center">
                                        <CreditCard className="h-6 w-6 text-slate-400" />
                                    </div>
                                )}
                            </div>

                            {/* Status Badge */}
                            {documents.aadharPhoto && (
                                <div className="flex justify-center mb-3">
                                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${
                                        documents.isAadharVerified ? 'bg-green-50' : 'bg-yellow-50'
                                    }`}>
                                        {documents.isAadharVerified ? (
                                            <>
                                                <CheckCircle className="h-3 w-3 text-green-600" />
                                                <span className="text-xs font-medium text-green-600">Verified</span>
                                            </>
                                        ) : (
                                            <>
                                                <Clock className="h-3 w-3 text-yellow-600" />
                                                <span className="text-xs font-medium text-yellow-600">Pending</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Upload Area */}
                            <div className="border-2 border-dashed border-slate-300 rounded-xl p-3 bg-slate-50 mb-3">
                                <input
                                    id="aadhar-input"
                                    type="file"
                                    accept="image/*,application/pdf"
                                    onChange={(e) => handleFileChange(e, setAadharPhoto, setAadharPreview, setAadharMessage)}
                                    className="hidden"
                                />
                                
                                <label 
                                    htmlFor="aadhar-input"
                                    className="cursor-pointer block text-center"
                                >
                                    <Upload className="h-5 w-5 text-slate-400 mx-auto mb-1" />
                                    <span className="text-xs text-slate-600 truncate block">
                                        {aadharPhoto ? aadharPhoto.name : 'Choose file'}
                                    </span>
                                </label>
                            </div>

                            {/* Upload Button */}
                            <button
                                onClick={handleAadharUpload}
                                disabled={uploadingAadhar || !aadharPhoto}
                                className={`w-full py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition-all ${
                                    uploadingAadhar || !aadharPhoto
                                        ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                                        : 'bg-linear-to-r from-purple-600 to-purple-700 text-white shadow hover:shadow-md'
                                }`}
                            >
                                {uploadingAadhar ? (
                                    <>
                                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Uploading...</span>
                                    </>
                                ) : (
                                    <>
                                        <Upload className="h-3 w-3" />
                                        <span>Upload</span>
                                    </>
                                )}
                            </button>

                            {/* Message */}
                            {aadharMessage && (
                                <div className={`mt-2 p-2 rounded-lg flex items-center gap-1 text-xs ${
                                    aadharMessage.includes('✅') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                                }`}>
                                    {aadharMessage.includes('✅') ? (
                                        <CheckCircle className="h-3 w-3 shrink-0" />
                                    ) : (
                                        <AlertCircle className="h-3 w-3 shrink-0" />
                                    )}
                                    <span className="truncate">{aadharMessage}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* PAN Card Card */}
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                        <div className="bg-linear-to-r from-orange-500 to-orange-600 px-4 py-3">
                            <div className="flex items-center gap-2">
                                <FileText className="h-5 w-5 text-white" />
                                <h2 className="text-lg font-semibold text-white">Pan Card</h2>
                            </div>
                        </div>
                        
                        <div className="p-4">
                            {/* Preview */}
                            <div className="flex justify-center mb-3">
                                {panPreview ? (
                                    <div className="relative group">
                                        <img 
                                            src={panPreview} 
                                            alt="PAN" 
                                            className="w-20 h-20 rounded-full object-cover border-3 border-orange-100 shadow-md"
                                        />
                                     
                                    </div>
                                ) : (
                                    <div className="w-24 h-16 bg-slate-100 rounded-lg border-2 border-slate-200 flex items-center justify-center">
                                        <FileText className="h-6 w-6 text-slate-400" />
                                    </div>
                                )}
                            </div>

                            {/* Status Badge */}
                            {documents.panPhoto && (
                                <div className="flex justify-center mb-3">
                                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${
                                        documents.isPanVerified ? 'bg-green-50' : 'bg-yellow-50'
                                    }`}>
                                        {documents.isPanVerified ? (
                                            <>
                                                <CheckCircle className="h-3 w-3 text-green-600" />
                                                <span className="text-xs font-medium text-green-600">Verified</span>
                                            </>
                                        ) : (
                                            <>
                                                <Clock className="h-3 w-3 text-yellow-600" />
                                                <span className="text-xs font-medium text-yellow-600">Pending</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Upload Area */}
                            <div className="border-2 border-dashed border-slate-300 rounded-xl p-3 bg-slate-50 mb-3">
                                <input
                                    id="pan-input"
                                    type="file"
                                    accept="image/*,application/pdf"
                                    onChange={(e) => handleFileChange(e, setPanPhoto, setPanPreview, setPanMessage)}
                                    className="hidden"
                                />
                                
                                <label 
                                    htmlFor="pan-input"
                                    className="cursor-pointer block text-center"
                                >
                                    <Upload className="h-5 w-5 text-slate-400 mx-auto mb-1" />
                                    <span className="text-xs text-slate-600 truncate block">
                                        {panPhoto ? panPhoto.name : 'Choose file'}
                                    </span>
                                </label>
                            </div>

                            {/* Upload Button */}
                            <button
                                onClick={handlePanUpload}
                                disabled={uploadingPan || !panPhoto}
                                className={`w-full py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition-all ${
                                    uploadingPan || !panPhoto
                                        ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                                        : 'bg-linear-to-r from-orange-600 to-orange-700 text-white shadow hover:shadow-md'
                                }`}
                            >
                                {uploadingPan ? (
                                    <>
                                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Uploading...</span>
                                    </>
                                ) : (
                                    <>
                                        <Upload className="h-3 w-3" />
                                        <span>Upload</span>
                                    </>
                                )}
                            </button>

                            {/* Message */}
                            {panMessage && (
                                <div className={`mt-2 p-2 rounded-lg flex items-center gap-1 text-xs ${
                                    panMessage.includes('✅') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                                }`}>
                                    {panMessage.includes('✅') ? (
                                        <CheckCircle className="h-3 w-3 shrink-0" />
                                    ) : (
                                        <AlertCircle className="h-3 w-3 shrink-0" />
                                    )}
                                    <span className="truncate">{panMessage}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Back to Dashboard Button */}
                <div className="text-center">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="px-8 py-3 bg-slate-600 hover:bg-slate-700 text-white rounded-xl font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DocumentUpload;