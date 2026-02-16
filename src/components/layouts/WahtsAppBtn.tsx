"use client";

import { motion } from "framer-motion";
import { getWhatsAppLink } from "@/lib/utils";
import { ImWhatsapp } from "react-icons/im";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

export function WhatsAppButton({
  phoneNumber = "201283059141",
  message = "Hello! I would like to know more about O Gym.",
}: WhatsAppButtonProps) {
  return (
    <motion.a
      href={getWhatsAppLink(phoneNumber, message)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.3 }}
      aria-label="Chat on WhatsApp"
    >
      <ImWhatsapp className="w-8 h-8" />
    </motion.a>
  );
}
