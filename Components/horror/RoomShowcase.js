
import React from "react";
import { motion } from "framer-motion";
import { Clock, Users, Skull } from "lucide-react";

export default function RoomShowcase() {
  const smoothEase = [0.42, 0, 0.58, 1];

  return (
    <div className="max-w-5xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: smoothEase }}
        viewport={{ once: true, amount: 0.3 }}
        className="bg-black/50 border border-blood-red/30 backdrop-blur-sm rounded-lg shadow-[0_0_30px_rgba(139,0,0,0.6)] p-8 md:p-12"
      >
        <div className="text-center">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-bone-white mb-4 flicker"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            viewport={{ once: true }}
          >
            הלא נודע
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            viewport={{ once: true }}
          >
            <blockquote className="text-silver text-lg md:text-xl mb-8 leading-relaxed max-w-3xl mx-auto border-r-2 border-blood-red pr-4 italic">
              ריחות מסתוריים, קולות בלתי מוסברים, וישויות אפלות שמאיימות מבין הצללים.
              חקירה אמיתית שנמשכה שנים והגיעה עד לחוקרי העל־טבעי המפורסמים – אד ולוריין וורן.
              האם תצליחו לפצח את התעלומה מבלי לאבד את עצמכם בדרך?
              היכנסו לבית – אבל תדעו, לא בטוח שתצאו כמו שנכנסתם...
            </blockquote>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-8 max-w-3xl mx-auto">
            {[{
              icon: Clock,
              text: "60 דקות"
            }, {
              icon: Users,
              text: "2-5 קורבנות"
            }, {
              icon: Skull,
              text: "רמת קושי גבוהה",
              isSkull: true
            }].map((item, index) => (
              <motion.div 
                key={index}
                className="flex flex-col items-center gap-2 text-silver"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <item.icon className="w-8 h-8 text-blood-red" />
                <span className="text-lg">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
