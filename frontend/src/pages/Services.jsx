import { motion } from "framer-motion";

function Services() {
  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="p-20 text-center"
    >
      <h1 className="text-4xl font-bold mb-6">
        Banking Services
      </h1>

      <p className="text-gray-600 max-w-xl mx-auto">
        We provide ATM services, online banking,
        fund transfer, loan management and secure
        account operations.
      </p>
    </motion.div>
  );
}

export default Services;