import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '+8801410761298';
  const message = 'Hello Naaas Holding, I am interested in investing.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3"
    >
      <span className="bg-white text-navy font-bold px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
        Chat With Us
      </span>
      <motion.div
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="w-14 h-14 bg-gold rounded-full flex items-center justify-center shadow-2xl hover:bg-gold-dark transition-colors"
      >
        <MessageCircle className="text-white w-7 h-7" />
      </motion.div>
    </a>
  );
}
