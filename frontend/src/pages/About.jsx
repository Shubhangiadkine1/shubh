import React, { useState } from 'react';

const About = () => {
  const [showDetails, setShowDetails] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [showMessage, setShowMessage] = useState(false);

  const features = [
    { icon: '🏦', title: '50,000+ Branches', desc: 'Largest banking network in India' },
    { icon: '👥', title: '500M+ Customers', desc: 'Trusted by millions of Indians' },
    { icon: '💳', title: '60,000+ ATMs', desc: 'Cash availability 24/7' },
    { icon: '📱', title: 'Digital Banking', desc: 'Bank anytime, anywhere' },
  ];

  const teamMembers = [
    { name: 'Dinesh Khara', role: 'Chairman', experience: '35 years' },
    { name: 'C.S. Setty', role: 'Managing Director', experience: '30 years' },
    { name: 'Ashwini Kumar', role: 'MD - Retail', experience: '28 years' },
  ];

  const services = [
    'Savings Account', 'Home Loans', 'Credit Cards', 'Mobile Banking',
    'Fixed Deposits', 'Insurance', 'NRI Services', 'Business Loans'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About SBI Bank</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            India's largest and most trusted bank, serving customers since 1955 with innovation and excellence
          </p>
          
          {/* CTA Button */}
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="mt-8 bg-yellow-500 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition transform hover:scale-105"
          >
            {showDetails ? 'Show Less' : 'Learn More About Us'}
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="max-w-6xl mx-auto px-4 -mt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-lg text-center hover:shadow-xl transition">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold text-blue-600">₹50L+ Cr</div>
            <div className="text-sm text-gray-600">Assets Under Management</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-lg text-center hover:shadow-xl transition">
            <div className="text-3xl mb-2">👥</div>
            <div className="text-2xl font-bold text-blue-600">500M+</div>
            <div className="text-sm text-gray-600">Happy Customers</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-lg text-center hover:shadow-xl transition">
            <div className="text-3xl mb-2">🏛️</div>
            <div className="text-2xl font-bold text-blue-600">50,000+</div>
            <div className="text-sm text-gray-600">Branches</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-lg text-center hover:shadow-xl transition">
            <div className="text-3xl mb-2">🌟</div>
            <div className="text-2xl font-bold text-blue-600">1955</div>
            <div className="text-sm text-gray-600">Since Established</div>
          </div>
        </div>
      </div>

      {/* Expanded Details */}
      {showDetails && (
        <div className="max-w-6xl mx-auto px-4 py-12 animate-fade-in">
          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-blue-800 mb-3 flex items-center">
                <span className="mr-2">🎯</span> Our Mission
              </h2>
              <p className="text-gray-700">
                To provide superior banking services with integrity and transparency, 
                making financial growth accessible to every Indian.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-purple-800 mb-3 flex items-center">
                <span className="mr-2">👁️</span> Our Vision
              </h2>
              <p className="text-gray-700">
                To be the most trusted and innovative bank, empowering India's economic 
                growth through digital transformation.
              </p>
            </div>
          </div>

          {/* Values */}
          <h2 className="text-3xl font-bold text-center mb-8">Our Core Values</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {['Trust', 'Innovation', 'Security', 'Excellence'].map((value, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow text-center hover:shadow-lg transition">
                <div className="text-3xl mb-2">
                  {index === 0 && '🤝'}
                  {index === 1 && '💡'}
                  {index === 2 && '🛡️'}
                  {index === 3 && '⭐'}
                </div>
                <h3 className="font-bold text-gray-800">{value}</h3>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Features Carousel */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Why Choose SBI</h2>
        <div className="relative">
          <div className="flex items-center justify-center space-x-4">
            <button 
              onClick={() => setActiveFeature((activeFeature - 1 + features.length) % features.length)}
              className="bg-blue-600 text-white w-10 h-10 rounded-full hover:bg-blue-700"
            >
              ←
            </button>
            
            <div className="bg-white p-8 rounded-xl shadow-xl text-center w-64 md:w-80">
              <div className="text-6xl mb-4 animate-bounce">{features[activeFeature].icon}</div>
              <h3 className="text-2xl font-bold text-blue-800 mb-2">{features[activeFeature].title}</h3>
              <p className="text-gray-600">{features[activeFeature].desc}</p>
            </div>

            <button 
              onClick={() => setActiveFeature((activeFeature + 1) % features.length)}
              className="bg-blue-600 text-white w-10 h-10 rounded-full hover:bg-blue-700"
            >
              →
            </button>
          </div>
          <div className="flex justify-center mt-4 space-x-2">
            {features.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveFeature(index)}
                className={`w-2 h-2 rounded-full ${
                  index === activeFeature ? 'bg-blue-600 w-4' : 'bg-gray-300'
                } transition-all`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="bg-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Our Leadership</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-gray-50 p-6 rounded-xl shadow-lg hover:shadow-xl transition text-center"
                onMouseEnter={() => setShowMessage(true)}
                onMouseLeave={() => setShowMessage(false)}
              >
                <div className="w-24 h-24 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl">
                  👤
                </div>
                <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                <p className="text-blue-600 font-semibold">{member.role}</p>
                <p className="text-sm text-gray-500 mt-2">Experience: {member.experience}</p>
                {showMessage && (
                  <p className="text-green-600 text-sm mt-2 animate-pulse">
                    ✓ Leading with excellence
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={() => alert(`Learn more about ${service}`)}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition text-center hover:bg-blue-50 group"
            >
              <span className="text-gray-800 group-hover:text-blue-600 font-medium">
                {service}
              </span>
              <span className="block text-blue-600 text-sm mt-1 opacity-0 group-hover:opacity-100 transition">
                Learn more →
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className="bg-blue-600 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Our Journey</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {['1955', '1980', '2000', '2010', '2020', '2024'].map((year, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-500 p-3 rounded-lg hover:bg-blue-400 transition cursor-pointer">
                  <div className="text-2xl font-bold">{year}</div>
                  <div className="text-xs mt-1">
                    {index === 0 && 'Founded'}
                    {index === 1 && 'Expanded'}
                    {index === 2 && 'Digital'}
                    {index === 3 && '10k Branches'}
                    {index === 4 && 'Mobile App'}
                    {index === 5 && '500M Users'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonial */}
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="text-5xl mb-4">"</div>
          <p className="text-xl text-gray-700 italic mb-4">
            SBI has been my banking partner for over 30 years. Their trust and service excellence 
            is unmatched in the banking sector.
          </p>
          <div className="font-bold text-blue-600">- Rajesh Sharma</div>
          <div className="text-sm text-gray-500">Customer since 1990</div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-xl text-center">
          <h3 className="text-2xl font-bold mb-3">Ready to start your banking journey?</h3>
          <p className="mb-6">Join millions of happy customers who trust SBI</p>
          <button className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition transform hover:scale-105">
            Open an Account Today
          </button>
        </div>
      </div>

      {/* Style for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default About;