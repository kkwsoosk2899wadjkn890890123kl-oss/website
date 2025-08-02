
import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Skull } from "lucide-react";
import { Button } from "@/components/ui/button";

const pricingData = [
  { players: 2, price: 150 },
  { players: 3, price: 140 },
  { players: 4, price: 130 },
  { players: 5, price: 110 },
];

export default function PricingTable() {
  const smoothEase = [0.42, 0, 0.58, 1];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {pricingData.map((tier, index) => (
        <motion.div
          key={tier.players}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1, ease: smoothEase }}
          viewport={{ once: true, amount: 0.5 }}
          whileHover={{ scale: 1.05, y: -10 }}
        >
          <Card className="bg-black/50 border border-blood-red/30 backdrop-blur-sm h-full group transition-all duration-300 hover:border-blood-red hover:shadow-[0_0_25px_rgba(139,0,0,0.7)]">
            <CardContent className="p-8 text-center flex flex-col h-full">
              <div className="mb-6">
                <h3 className="text-2xl text-bone-white mb-3">{tier.players} קורבנות</h3>
                <motion.div 
                  className="flex justify-center gap-2"
                >
                  {Array.from({ length: tier.players }).map((_, i) => (
                    <Skull 
                      key={i} 
                      className="w-6 h-6 text-blood-red transition-colors duration-300 group-hover:text-crimson" 
                    />
                  ))}
                </motion.div>
              </div>

              <div className="my-auto">
                <p className="text-5xl font-bold text-bone-white mb-2 flicker group-hover:text-crimson transition-colors duration-300">
                  ₪{tier.price}
                </p>
                <p className="text-silver text-sm">לקורבן</p>
              </div>

              <Button 
                className="w-full bg-transparent border-2 border-blood-red text-blood-red hover:bg-blood-red hover:text-white transition-all duration-300 mt-8"
              >
                הזמן עכשיו
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
