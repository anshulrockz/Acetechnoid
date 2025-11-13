"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ClientsSection() {
    // Dummy client list — replace with your logos
    const initialClients = [
        "/clients/client-1.png",
        "/clients/client-2.png",
        "/clients/client-3.png",
        "/clients/client-4.png",
        "/clients/client-5.png",
        "/clients/client-6.png",
        "/clients/client-7.png",
        "/clients/client-8.png",
        "/clients/client-9.png",
        "/clients/client-10.png",
        "/clients/client-11.png",
        "/clients/client-12.png",
    ];

    const [clients, setClients] = useState(initialClients);

    // Auto shuffle logos every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setClients((prev) => [...prev].sort(() => Math.random() - 0.5));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative z-30 bg-white py-24">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">

                {/* Section Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-[14px] md:text-[18px] tracking-[0.2em] text-[#111] font-medium mb-14 text-center"
                >
                    OUR CLIENTS
                </motion.h2>

                {/* Logos Container */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="
            flex flex-wrap justify-center 
            gap-8 md:gap-12 lg:gap-14
          "
                >
                    {clients.map((logo, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.15 }}
                            transition={{ type: "spring", stiffness: 200, damping: 12 }}
                            className="
                w-[120px] h-[60px]
                flex items-center justify-center 
                opacity-70 hover:opacity-100 
                transition-all
              "
                        >
                            <img
                                src={logo}
                                alt="client logo"
                                className="max-h-full object-contain"
                            />
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </div>
    );
}
