import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Skull, Clock, Users, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import BloodAnimation from "../components/horror/BloodAnimation";
import RoomShowcase from "../components/horror/RoomShowcase";
import PricingTable from "../components/horror/PricingTable";
import AtmosphericBackground from "../components/horror/AtmosphericBackground";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const heroY = useTransform(scrollY, [0, 500], [0, -150]);
  const contentY = useTransform(scrollY, [0, 500], [500, 0]);
  const contentOpacity = useTransform(scrollY, [300, 500], [0, 1]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const smoothEase = [0.42, 0, 0.58, 1];

  return (
    <div className="min-h-[200vh] bg-black text-bone-white overflow-x-hidden relative">
      <AtmosphericBackground />
      <BloodAnimation />
      
      {/* Hero Section */}
      <div className="h-screen sticky top-0">
        <motion.div 
          className="relative h-full flex items-center justify-center px-4"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          <div className="text-center z-20 max-w-4xl mx-auto">
            <motion.div
              className="relative inline-block mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
            >
              <h1 className="text-6xl md:text-8xl font-bold text-bone-white glitch" data-text="NO WAY OUT">
                NO WAY OUT
              </h1>
            </motion.div>
            
            <motion.p 
              className="text-xl md:text-2xl text-silver mb-8 font-light tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1, ease: smoothEase }}
            >
              חדרי בריחה אימה • Horror Escape Rooms
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Main Content Flow */}
      <motion.div 
        className="relative z-10 space-y-24 md:space-y-32 -mt-screen pb-24"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <RoomShowcase />
        
        <div className="px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: smoothEase }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <h2 className="text-4xl md:text-5xl flicker">
                Pricing
              </h2>
              <div className="w-24 h-1 bg-blood-red mx-auto mt-4" />
            </motion.div>
            <PricingTable />
          </div>
        </div>

        <div className="px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: smoothEase }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <h2 className="text-4xl md:text-5xl flicker">
                Contact
              </h2>
              <div className="w-24 h-1 bg-blood-red mx-auto mt-4" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Details Card */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: smoothEase, delay: 0.1 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <Card className="bg-black/50 border border-blood-red/30 backdrop-blur-sm h-full shadow-[0_0_20px_rgba(139,0,0,0.5)]">
                  <CardContent className="p-8">
                    <h3 className="text-2xl text-bone-white mb-6 text-center">פרטי קשר</h3>
                    <div className="space-y-6">
                      <div className="flex items-center gap-4 text-silver hover:text-bone-white transition-colors">
                        <Phone className="w-6 h-6 text-blood-red" />
                        <span className="text-lg">054-223-4624</span>
                      </div>
                      <div className="flex items-center gap-4 text-silver hover:text-bone-white transition-colors">
                        <Mail className="w-6 h-6 text-blood-red" />
                        <span className="text-lg">liranhaim2008@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-4 text-silver hover:text-bone-white transition-colors">
                        <MapPin className="w-6 h-6 text-blood-red" />
                        <span className="text-lg">אחד העם 14, אשקלון</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Opening Hours Card */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: smoothEase, delay: 0.2 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <Card className="bg-black/50 border border-blood-red/30 backdrop-blur-sm h-full shadow-[0_0_20px_rgba(139,0,0,0.5)]">
                  <CardContent className="p-8">
                    <h3 className="text-2xl text-bone-white mb-6 text-center">שעות פעילות</h3>
                    <div className="space-y-4 text-lg text-silver">
                      <div className="flex justify-between border-b border-blood-red/20 pb-2">
                        <span>ראשון - חמישי</span>
                        <span>14:00 - 00:00</span>
                      </div>
                      <div className="flex justify-between border-b border-blood-red/20 pb-2">
                        <span>שבת</span>
                        <span>17:00 - 01:00</span>
                      </div>
                       <div className="flex justify-between text-gray-600">
                        <span>שישי</span>
                        <span>סגור</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Button size="lg" className="bg-blood-red hover:bg-crimson text-white border-2 border-blood-red hover:border-crimson transition-all duration-300 px-12 py-6 text-xl font-semibold shadow-lg hover:shadow-[0_0_30px_rgba(220,20,60,0.8)]">
                הזמן עכשיו
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-blood-red/20 relative z-10 mt-12">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Skull className="w-6 h-6 text-blood-red" />
            <h4 className="text-bone-white font-semibold text-lg">NO WAY OUT</h4>
            <Skull className="w-6 h-6 text-blood-red" />
          </div>
          <p className="text-silver text-sm">
            © 2024 NO WAY OUT. All rights reserved. • כל הזכויות שמורות
          </p>
        </div>
      </footer>
    </div>
  );
}