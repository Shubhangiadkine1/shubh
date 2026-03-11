import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
    
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
          <p className="text-blue-100">We're here to help you 24/7</p>
        </div>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
          ✓ Message sent successfully!
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Phone Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📞</span>
            </div>
            <h3 className="font-bold text-gray-800 mb-2">24/7 Helpline</h3>
            <p className="text-blue-600 font-semibold text-xl">1800-123-4567</p>
            <p className="text-gray-500 text-sm mt-2">Toll Free</p>
          </div>

          {/* Email Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📧</span>
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Email Us</h3>
            <p className="text-blue-600 font-semibold">sbi@gmail.com</p>
            <p className="text-gray-500 text-sm mt-2">24hrs Response</p>
          </div>

          {/* Branch Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🏦</span>
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Nearest Branch</h3>
            <p className="text-blue-600 font-semibold">Find Branch</p>
            <p className="text-gray-500 text-sm mt-2">2000+ Branches</p>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-600 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="9876543210"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-blue-600 rounded-lg shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-8">Get in Touch</h2>
            
            <div className="space-y-8">
              {/* Email Info */}
              <div className="flex items-start space-x-4">
                <span className="text-3xl">📧</span>
                <div>
                  <h3 className="font-bold mb-2">Email Support</h3>
                  <p className="text-blue-100">sbi@gmail.com</p>
                  <p className="text-blue-100">support@sbibank.com</p>
                </div>
              </div>

              {/* Phone Info */}
              <div className="flex items-start space-x-4">
                <span className="text-3xl">📱</span>
                <div>
                  <h3 className="font-bold mb-2">Phone Numbers</h3>
                  <p className="text-blue-100">Toll Free: 1800-123-4567</p>
                  <p className="text-blue-100">Mobile: +91 98765-43210</p>
                  <p className="text-blue-100">Lost Card: 1800-123-4568</p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start space-x-4">
                <span className="text-3xl">⏰</span>
                <div>
                  <h3 className="font-bold mb-2">Working Hours</h3>
                  <p className="text-blue-100">Monday - Friday: 9 AM - 6 PM</p>
                  <p className="text-blue-100">Saturday: 9 AM - 2 PM</p>
                  <p className="text-blue-100">Sunday: Closed</p>
                </div>
              </div>

              {/* Emergency */}
              <div className="bg-yellow-500 p-4 rounded-lg">
                <p className="font-bold text-yellow-900">🚨 For Emergency</p>
                <p className="text-yellow-900 text-xl font-bold mt-1">1800-425-9999</p>
                <p className="text-yellow-900 text-sm">24x7 - Card Blocking & Support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-4">
          <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <span className="text-4xl mb-2 block">📍</span>
              <p className="text-gray-600">SBI Head Office</p>
              <p className="text-sm text-gray-500">Madame Cama Road, Mumbai - 400021</p>
              <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                Get Directions
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button className="bg-white px-6 py-3 rounded-lg shadow hover:shadow-md transition flex items-center space-x-2">
            <span>📞</span>
            <span>Request Callback</span>
          </button>
          <button className="bg-white px-6 py-3 rounded-lg shadow hover:shadow-md transition flex items-center space-x-2">
            <span>💬</span>
            <span>Live Chat</span>
          </button>
          <button className="bg-white px-6 py-3 rounded-lg shadow hover:shadow-md transition flex items-center space-x-2">
            <span>📱</span>
            <span>Download App</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;