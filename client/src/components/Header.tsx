import logoPath from "@assets/Main Logo.jpg";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative bg-white/95 backdrop-blur-xl border-b border-gray-100/50 shadow-lg shadow-gray-100/20 sticky top-0 z-50"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-primary/3" />
      
      <div className="relative container mx-auto px-6 py-4">
        <div className="flex justify-center items-center">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="cursor-pointer"
            onClick={() => window.location.href = '/'}
          >
            <img 
              src={logoPath} 
              alt="Foreign Jaoo" 
              className="h-16 w-auto object-contain drop-shadow-sm filter brightness-110" 
            />
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
