import React from "react";
import { motion } from "framer-motion";

export default function BloodAnimation() {
  return (
    <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-5">
      {/* Blood drips */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 bg-gradient-to-b from-blood-red to-crimson rounded-full"
          style={{
            left: `${10 + i * 20}%`,
            height: "0px",
          }}
          initial={{ height: 0 }}
          animate={{ 
            height: ["0px", "100px", "0px"],
            opacity: [0, 0.8, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Subtle red glow overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-blood-red/5 via-transparent to-transparent"
        animate={{
          opacity: [0.3, 0.1, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}