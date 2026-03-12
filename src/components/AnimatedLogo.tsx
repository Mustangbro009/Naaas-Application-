import { motion } from 'framer-motion';

export default function AnimatedLogo({ className = "h-16 md:h-20" }: { className?: string }) {
  return (
    <motion.div 
      animate={{ 
        y: [0, -8, 0],
        boxShadow: [
          "0px 4px 10px rgba(0,0,0,0.05)", 
          "0px 15px 30px rgba(15,189,102,0.4)", 
          "0px 4px 10px rgba(0,0,0,0.05)"
        ]
      }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="inline-block bg-white p-3 md:p-4 rounded-2xl border-2 border-primary/30 relative overflow-hidden"
    >
      <motion.div 
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 0.5 }}
        className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/90 to-transparent skew-x-12"
      />
      <img 
        alt="NAAAS Builders & Ventures BD Logo" 
        className={`${className} w-auto object-contain mix-blend-multiply relative z-10`}
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtGQZ__43cXaa8DWLLC-AFTNbC_RjJEyDOUpUY8i789hTRmDf3qeN5XtiVAl6dqBdtCeUMOHoowDvjTI0GxMo6sS_XZAeghNJit_Cinbb9TKQ3JViMOb9_TsuRGIoINrdscgkoSdAqBW-deajcUCqted11B3mja_xfN-5i4Av2kpCzVIDVxQGvrFnGH7x_vxVqrf6Gmtj0J4-cK9PWWcLumxazbRsvkmhDI4eiEBrXc4rxAWvBeyDhNhHh5H-DE4PYqAko943PubQx"
      />
    </motion.div>
  );
}
