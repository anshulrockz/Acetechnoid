"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import HoverButton from "../components/HoverButton";
import Footer from "../components/Footer";
export default function AboutPage() {
    const [isOpen, setIsOpen] = useState(false);
    const ringControls = useAnimation();
    useEffect(() => {
        ringControls.set({ opacity: 0, strokeDashoffset: 1 });
    }, [ringControls]);
    return (
        <div className="relative min-h-screen bg-black text-white overflow-hidden">
            {/* HERO FIXED SECTION */}
            <div className="fixed top-0 left-0 w-full h-screen inset-0 z-10 flex flex-col items-center">
                {/* NAVBAR */}
                <nav className="absolute top-6 left-0 w-full px-8 flex items-center justify-between z-50">
                    {/* Logo */}
                    <Link href="/" className="flex items-center h-16">
                        <div className="relative h-full w-70">
                            <Image
                                src="/images/Acetechnoid-logo.png"
                                alt="Acetechnoid Logo"
                                fill
                                // sizes="7rem"
                                className="object-contain"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Right side */}
                    <div className="flex items-center gap-6">
                        <span className="cursor-pointer text-sm">LOGIN</span>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white md:hidden"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                        {/* Hamburger */}
                        <motion.div
                            className="relative w-9 h-9 cursor-pointer group"
                            onHoverStart={async () => {
                                await ringControls.stop();
                                ringControls.set({ opacity: 1, strokeDashoffset: 1 });
                                await ringControls.start({
                                    strokeDashoffset: 0,
                                    transition: { duration: 0.8, ease: "easeInOut" },
                                });
                            }}
                            onHoverEnd={async () => {
                                await ringControls.stop();
                                await ringControls.start({
                                    opacity: 0,
                                    transition: { duration: 0.2, ease: "easeOut" },
                                });
                                ringControls.set({ strokeDashoffset: 1 });
                            }}
                        >
                            <svg
                                className="absolute inset-0 w-full h-full rotate-[-90deg]"
                                viewBox="0 0 36 36"
                            >
                                <motion.circle
                                    cx="18"
                                    cy="18"
                                    r="17"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    pathLength="1"
                                    strokeDasharray="1"
                                    initial={{ opacity: 0, strokeDashoffset: 1 }}
                                    animate={ringControls}
                                />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="flex flex-col gap-[3px] items-center justify-center">
                                    <span className="block h-[2px] w-[18px] bg-white/75"></span>
                                    <span className="block h-[2px] w-[18px] bg-white/60"></span>
                                    <span className="block h-[2px] w-[18px] bg-white/75"></span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </nav>

                <div className="flex flex-col items-center justify-center h-full text-center px-6">
                    <p className="text-[12px] md:text-[14px] font-medium tracking-[0.18em] mb-4">WE ARE</p>
                    <h1
                        className="text-[32px] md:text-[43px] leading-[42px] font-semibold font-[trumpgothicpro,sans-serif] uppercase"
                        style={{ fontFamily: '"monopo","trumpgothicpro",sans-serif' }}
                    >
                        COMMUNITY-BASED
                        <br />
                        SOFTWARE COMPANY
                    </h1>
                </div>
                <AnimatePresence>
                    <motion.div
                        key="next-project-indicator"
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 40, opacity: 0 }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        className="fixed bottom-6 left-6 z-50 flex flex-col items-center text-white select-none"
                    >
                        <span className="tracking-[0.25em] text-xs font-semibold uppercase rotate-180 [writing-mode:vertical-rl]">
                            SCROLL
                        </span>
                        <motion.span
                            animate={{ y: [0, 6, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="text-lg mb-2"
                        >
                            ↓
                        </motion.span>
                    </motion.div>
                </AnimatePresence>

            </div>

            {/* NEXT CONTENT SECTIONS */}
            <div className="relative z-30 bg-transparent text-white min-h-screen flex items-center justify-center pointer-events-none">
                {/* Next Section Content */}
            </div>
            <div className="relative z-30 bg-white min-h-screen">
                <div className="max-w-4xl mx-auto px-6 pt-20 md:pt-28 lg:pt-32">
                    {/* What We Offer */}
                    <div className="mb-20">
                        <p className="text-[15px] leading-[30px] font-normal tracking-[0.14em] mb-8 text-[#999] relative -left-[3px]">
                            ABOUT ACETECHNOID
                        </p>
                        <h2 className="text-[46px] leading-[62px] font-['Roobert','futura-pt',sans-serif] text-[#222] mb-14 relative -left-[3px]">
                            A community-based software Company.
                        </h2>
                        <p className="mb-[5px] text-gray-700 text-base md:text-[22px] md:leading-[46px]">
                            Acetechnoid was founded in 2018 by two bass players with a
                            mission to produce opportunities for talented individuals in
                            their creative community. By recognizing and respecting each
                            player’s unique talent, they fostered collaborations by bringing
                            different Company together to create something essentially new.
                            <br />
                            <br />
                            Acetechnoid is an independent Company born in Meerut, UP and growing
                            up in India. At Acetechnoid we value strength in diversity, bringing
                            together people with different perspectives and an innate habit of
                            seeing things differently.

                        </p>
                    </div>
                    <div className="flex flex-col md:flex-row w-full gap-4 justify-around items-center">
                        <div className="w-full md:w-7/20">
                            <HoverButton text="OUR SERVICES" />
                        </div>
                        <div className="w-full md:w-7/20">
                            <HoverButton text="OUR VISION" />
                        </div>
                    </div>

                    <div className="py-16">
                        <p className="
                            text-gray-700 
                            text-base leading-[26px] 
                            md:text-[15px] md:leading-[24px] md:font-medium 
                            md:mb-[5px] md:tracking-[0.14em]
                        "
                        >
                            MEERUT HQ
                        </p>
                        <p className="text-gray-700 text-base md:text-[22px] md:leading-[30px]">
                            Acetechnoid inc.
                            <br />
                            Jagriti Vihar
                            <br />
                            Sector 6
                            <br />
                            Meerut, Uttar Pradesh, 250004, India
                        </p>
                        <a
                            href="https://www.google.com/maps/place/Acetechnoid/@28.9448767,77.7311496,17z/data=!3m1!4b1!4m6!3m5!1s0x390c7b9a4f726cdb:0xa42a05e9243c4b8c!8m2!3d28.944872!4d77.7337245!16s%2Fg%2F11thjw2sld!5m1!1e4?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D"
                            className="inline-block relative text-gray-700 text-base md:text-[11px] md:font-normal md:leading-[24px] md:tracking-[0.18em] md:pb-[1px] md:text-[#333] group
             after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[#333] my-4"
                            target="_blank"
                            rel="noopener"
                        >
                            {"VIEW ON MAP".split("").map((char, index) => (
                                <span
                                    key={index}
                                    className="inline-block transition-transform duration-1000 flip-text"
                                    style={{ transitionDelay: `${index * 20}ms` }}
                                >
                                    {char === " " ? "\u00A0" : char}
                                </span>
                            ))}
                        </a>
                        <p className="text-gray-700 text-base md:text-[22px] md:leading-[46px] py-8">
                            contact@acetechnoid.com
                            <br />

                            +91 97200 44889
                        </p>
                    </div>
                </div>
            </div>
            <div className="relative z-30 bg-[#101010] min-h-screen flex flex-col items-center justify-center">
                <div className="flex flex-col items-center justify-center text-white px-6">
                {/* Heading */}
                <h2
                    className="
                        text-[15px] leading-[24px] font-medium tracking-[0.2em] text-white
                        mb-[100px] text-center
                    "
                >
                    ABOUT ACETECHNOID
                </h2>

                {/* Info Section */}
                <div className="flex flex-col md:flex-row justify-center gap-10 md:gap-20 text-center">
                    {/* Member */}
                    <div className="flex flex-col items-center space-y-2">
                        <p className="text-[12px] leading-[16px] tracking-[0.2em] pl-[6px] text-[#707070] font-normal">
                            MEMBER
                        </p>
                        <p className="text-[50px] leading-[82px] tracking-[0em] font-normal">
                            04
                        </p>
                    </div>

                    {/* Offices */}
                    <div className="flex flex-col items-center space-y-2">
                        <p className="text-[12px] leading-[16px] tracking-[0.2em] pl-[6px] text-[#707070] font-normal">
                            OFFICES
                        </p>
                        <p className="text-[50px] leading-[82px] tracking-[0em] font-normal">01</p>
                        <p className="text-[13px] md:text-[15px] tracking-[0.14em] text-gray-400">
                            MEERUT
                        </p>
                    </div>

                    {/* Year Founded */}
                    <div className="flex flex-col items-center space-y-2">
                        <p className="text-[12px] leading-[16px] tracking-[0.2em] pl-[6px] text-[#707070] font-normal">
                            YEAR FOUNDED
                        </p>
                        <p className="text-[50px] leading-[82px] tracking-[0em] font-normal">2011</p>
                    </div>
                </div>
                </div>
            </div>
            <Footer/>

        </div>
    );
}