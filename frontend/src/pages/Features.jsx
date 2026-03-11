import { motion } from "framer-motion";

function Features() {
  const features = [
    {
      title: "Secure Transactions",
      description: "End-to-end encryption for all your financial transactions, ensuring maximum security",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: "🔒"
    },
    {
      title: "Fast Money Transfer",
      description: "Instant transfers to any bank account, anytime, anywhere with zero delays",
      image: "https://images.unsplash.com/photo-1580519541036-c7a1a50e8b5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: "⚡"
    },
    {
      title: "Account Management",
      description: "Complete control over your accounts with intuitive dashboard and insights",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: "📊"
    },
    {
      title: "Real-time History",
      description: "Track every transaction in real-time with detailed history and analytics",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      icon: "📱"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="py-20 px-4"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold mb-6">Bank Features</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our banking system provides secure transactions, fast money transfer,
            account management and real-time transaction history.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row"
            >
              <img 
                src={feature.image} 
                alt={feature.title}
                className="w-full md:w-48 h-48 object-cover"
              />
              <div className="p-6 flex-1">
                <div className="flex items-center mb-3">
                  <span className="text-3xl mr-3">{feature.icon}</span>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default Features;