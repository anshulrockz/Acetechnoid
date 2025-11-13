"use client";
import React, { useState, useEffect } from "react";
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
  useAnimation,
} from "framer-motion";
import Navbar from "./components/Navbar";

// You would need to add the following CSS to your global stylesheet (e.g., globals.css)
// to make the box pseudo-elements work.

/*

*/

export default function Home() {
  const [showArrow, setShowArrow] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [contentVisible, setContentVisible] = useState(true);
  const [nextIndex, setNextIndex] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const leftPanelVariants = {
    hidden: { x: "-100%" },
    visible: {
      x: 0,
      transition: { duration: 0.6, ease: "easeInOut" }
    },
    exit: { opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }
  };

  // Right panel grows from 0 width while sliding in
  const rightPanelVariants = {
    hidden: { scaleX: 0, transformOrigin: "left" },
    visible: {
      scaleX: 1,
      transformOrigin: "left",
      transition: { duration: 0.6, ease: "easeInOut" }
    },
    exit: { opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }
  };

  // Content animation
  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: 0.6 } },
    exit: { opacity: 0, y: 20, transition: { duration: 0.3 } } // fade and slide down
  };

  const { scrollY } = useScroll();

  useEffect(() => {
    const updateHeight = () => setViewportHeight(window.innerHeight);
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  useEffect(() => setHydrated(true), []);

  const recentWorkOpacity = useTransform(
    scrollY,
    [viewportHeight * 0.8, viewportHeight * 1.6],
    [0, 1]
  );
  const recentWorkPointerEvents = useTransform(
    scrollY,
    [viewportHeight * 0.8, viewportHeight * 1.6],
    ['none', 'auto']
  );

  useEffect(() => {
    const handleScroll = () => setShowArrow(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const works = [
    { id: 1, brand_name: "Nike SB Japan Diary", services: "Brand Campaign", logo: "/images/wellspringlogo.png" },
    { id: 2, brand_name: "Adidas Originals", services: "Web Experience", logo: "/images/wellspringlogo.png" },
    { id: 3, brand_name: "Ajanta Books International", services: "Website Design", logo: "/images/wellspringlogo.png" },
    { id: 4, brand_name: "Wellspring Publishing House", services: "Website Design", logo: "/images/wellspringlogo.png" },
    { id: 5, brand_name: "Project 5", services: "Something", logo: "/images/wellspringlogo.png" },
    { id: 6, brand_name: "Project 6", services: "Something", logo: "/images/wellspringlogo.png" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const viewBoxSize = 700;
  const center = viewBoxSize / 2;
  const baseRadius = 250;
  const radius = baseRadius * 0.8;

  const startAngle = -144;
  const endAngle = -36;
  const angleStep = (endAngle - startAngle) / (works.length - 1);
  const hindiNumbers = ["१", "२", "३", "४", "५", "६"];

  const totalSegments = works.length - 1;
  const angleRange = Math.abs(endAngle - startAngle) * (Math.PI / 180);
  const arcLength = radius * angleRange;
  const gapLength = radius * (2 * Math.PI - angleRange);

  const activeWork = works[activeIndex];

  // arc motion value
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, { stiffness: 100, damping: 20 });
  const dashArray = useTransform(smoothProgress, (p) => {
    const filled = p * arcLength;
    const empty = arcLength - filled + gapLength;
    return `${filled} ${empty}`;
  });

  useEffect(() => {
    progress.set(activeIndex / totalSegments);
  }, [activeIndex, totalSegments, progress]);

  // gradient glow overlay controls
  const glowControls = useAnimation();
  // background animation controls (restored)
  const bgControls = useAnimation();
  useEffect(() => {
    bgControls.set({ background: "#333" });
  }, [bgControls]);

  const handleIndexChange = (newIndex) => {
    if (newIndex === activeIndex) return;

    // trigger gradient glow overlay pulse instead of abrupt color swap
    glowControls.start({
      opacity: [0, 0.9, 0.9, 0],
      scale: [0.98, 1.04, 1.04, 1],
      backgroundPosition: ["0% 50%", "100% 50%", "100% 50%", "0% 50%"],
      transition: {
        duration: 2.0,
        times: [0, 0.4, 0.9, 1],
        ease: "easeInOut",
      },
    });

    // apply index immediately to remove delay
    setActiveIndex(newIndex);
  };

  // handle wheel scroll at bottom
  useEffect(() => {
    let extraScroll = 0;
    const maxIndex = works.length - 1;

    const handleWheel = (e) => {
      const deltaY = e.deltaY;
      const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 1;

      if (deltaY > 0 && atBottom && activeIndex < maxIndex) {
        extraScroll += deltaY;
        if (extraScroll >= window.innerHeight) {
          handleIndexChange(Math.min(activeIndex + 1, maxIndex));
          extraScroll = 0;
        }
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [activeIndex, works.length]);

  const handleNumberClick = (i) => handleIndexChange(i);

  // word-by-word reveal variants for brand and services
  const brandWords = activeWork.brand_name.split(" ");
  const serviceWords = activeWork.services.split(" ");
  const wordContainer = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.06, delayChildren: 0.08 },
    },
  };
  const wordVariant = {
    hidden: { opacity: 0, y: "0.6em", filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const ringVariants = {
    initial: { strokeDashoffset: 100, opacity: 0 },
    hover: {
      strokeDashoffset: 0,
      opacity: 1,
      transition: {
        strokeDashoffset: { duration: 0.8, ease: "easeInOut" },
        opacity: { duration: 0.2, ease: "easeOut" },
      },
    },
  };

  const ringControls = useAnimation();
  useEffect(() => {
    ringControls.set({ opacity: 0, strokeDashoffset: 1 });
  }, [ringControls]);

  return (
    <div className="relative">
      {/* HERO */}
      <div className="fixed  inset-0 z-30 pointer-events-auto">
        <Navbar />
        <video className="absolute top-0 left-0 w-full h-full object-cover" src="/video/home.mp4" autoPlay muted loop playsInline />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex justify-center items-center h-full">
          <div className="rounded-full overflow-hidden border-white shadow-xl w-80 h-80 md:w-120 md:h-120">
            <video className="w-full h-full object-cover" src="/video/home.mp4" autoPlay muted loop playsInline />
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white z-20 pointer-events-none">
          <h1 className="text-4xl font-bold mb-4">TRUST US…</h1>
          <h2 className="text-2xl">WE TRUST TECHNOLOGY</h2>
          <p className="mt-4 text-center w-3/4">ONE STOP SOLUTION</p>
          <p className="mt-4 text-center w-3/4">FOR ALL YOUR IT</p>
          <p className="mt-4 text-center w-3/4">NEEDS.</p>
        </div>
      </div>

      <div className="h-screen" />

      {/* SERVICES */}
      <section className="relative z-[50] bg-white min-h-[140vh] flex items-center justify-center">
        <div className="text-left max-w-2xl px-6 mt-[-20vh]">
          <h3 className="text-[15px] leading-[38px] font-normal mb-[18px] tracking-[0.14em] text-[#999]">OUR SERVICES</h3>
          <h2 className="text-lg font-light text-gray-600 md:text-[40px] md:leading-[56px] md:text-[#222] md:ml-[-3px] mb-4">
            Website Design & Development <br />
            Software & Mobile App Development <br />
            Cloud Services <br />
            IT Consultancy Services <br />
            E-Learning <br />
          </h2>
        </div>
      </section>

      {/* RECENT WORK */}
      <motion.div
        animate={bgControls}
        style={{ opacity: recentWorkOpacity, pointerEvents: recentWorkPointerEvents }}
        className="fixed inset-0 flex items-center justify-center z-[40]"
      >
        {/* Gradient glow overlay */}
        <motion.div
          initial={false}
          animate={glowControls}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 50%, rgba(255, 200, 150, 0.25) 0%, rgba(255, 120, 200, 0.18) 35%, rgba(0,0,0,0) 70%), linear-gradient(120deg, rgba(58,26,50,0) 0%, rgba(58,26,50,0.6) 25%, rgba(68,68,68,0.0) 50%, rgba(44,76,79,0.6) 75%, rgba(44,76,79,0) 100%)",
            backgroundSize: "200% 200%",
            backgroundPosition: "0% 50%",
            filter: "blur(24px)",
            opacity: 0,
            mixBlendMode: "screen",
          }}
        />
        <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-6 z-50">
          {/* Logo */}
          <Link href="/" className="flex items-center h-16 md:h-20 lg:h-24">
            <div className="relative h-full w-36 md:w-48 lg:w-60">
              <Image
                src="/images/Acetechnoid-logo.png"
                alt="Acetechnoid Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Top-right buttons */}
          <div className="flex items-center gap-6">
            {/* All Works + Grid Icon */}
            <div className="flex items-center gap-1 group cursor-pointer">
              <button className="text-white tracking-widest font-semibold text-sm ">
                {"ALL WORKS".split("").map((char, index) => (
                  <span
                    key={index}
                    className="inline-block transition-transform duration-1000 flip-text"
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </button>
              <div className="relative w-4 h-4 flex items-center justify-center">
                <span className="absolute w-1.5 h-1.5 border border-white transition-all top-0 left-0 square-move-top-left"></span>
                <span className="absolute w-1.5 h-1.5 border border-white transition-all top-0 right-0 square-move-top-right"></span>
                <span className="absolute w-1.5 h-1.5 border border-white transition-all bottom-0 left-0 square-move-bottom-left"></span>
                <span className="absolute w-1.5 h-1.5 border border-white transition-all bottom-0 right-0 square-move-bottom-right"></span>
              </div>
            </div>

            {/* Hamburger */}
            <motion.div
              className="relative w-9 h-9 cursor-pointer group"
              onHoverStart={async () => {
                await ringControls.stop();
                ringControls.set({ opacity: 1, strokeDashoffset: 1 });
                await ringControls.start({ strokeDashoffset: 0, transition: { duration: 0.8, ease: "easeInOut" } });
              }}
              onHoverEnd={async () => {
                await ringControls.stop();
                await ringControls.start({ opacity: 0, transition: { duration: 0.2, ease: "easeOut" } });
                ringControls.set({ strokeDashoffset: 1 });
              }}
              onClick={() => setSidebarOpen(true)}
            >
              <svg className="absolute inset-0 w-full h-full rotate-[-90deg]" viewBox="0 0 36 36">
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
        </div>


        {/* Main Content Div */}
        <div className="relative w-80 h-80 md:w-[480px] md:h-[480px] lg:w-[600px] lg:h-[600px]">
          {/* Explore Details button - bottom-right of the circle container */}
          <div className="absolute -right-8 bottom-12 pointer-events-auto z-10">
            <motion.button
              type="button"
              aria-label="Explore details"
              className="relative group overflow-hidden rounded-full border border-white/40 bg-white/10 w-20 h-20 p-4 text-white backdrop-blur-sm flex items-center justify-center"
              initial={false}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 30px rgba(255,255,255,0.18)",
                backgroundPosition: "100% 50%",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              style={{
                backgroundImage:
                  "linear-gradient(120deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.08) 100%)",
                backgroundSize: "200% 200%",
              }}
            >
              <span className="relative z-10 flex flex-col items-center text-[12px] leading-[14px] font-semibold tracking-[0.12em] uppercase select-none">
                <span>Explore</span>
                <span>details</span>
              </span>
              <span className="absolute inset-0 -z-0">
                <span className="absolute -left-1/3 top-0 h-full w-1/3 bg-white/25 blur-md -skew-x-12 transform transition-transform duration-700 ease-out group-hover:translate-x-[250%]" />
              </span>
            </motion.button>
          </div>
          <svg viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            <circle cx={center} cy={center} r={baseRadius} stroke="#fff" strokeWidth="2" fill="none" />
            <circle
              cx={center} cy={center} r={radius} stroke="#666" strokeWidth="2" fill="none"
              strokeDasharray={`${arcLength} ${gapLength}`}
              style={{ transform: `rotate(${startAngle}deg)`, transformOrigin: "50% 50%" }}
            />
            <motion.circle
              cx={center} cy={center} r={radius} stroke="#fff" strokeWidth="2" fill="none"
              style={{ transform: `rotate(${startAngle}deg)`, transformOrigin: "50% 50%", strokeDasharray: dashArray }}
            />

            {hydrated && works.map((work, i) => {
              const angleDeg = startAngle + i * angleStep;
              const angle = (angleDeg * Math.PI) / 180;
              const c1Radius = baseRadius + 40;
              const x = center + c1Radius * Math.cos(angle);
              const y = center + c1Radius * Math.sin(angle);

              return (
                <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="central"
                  style={{ cursor: "pointer", userSelect: "none", pointerEvents: "all" }}
                  onClick={() => handleNumberClick(i)}
                  fill={i === activeIndex ? "#ffffff" : "#999999"}
                  fontSize={i === activeIndex ? 34 : 28}
                >{hindiNumbers[i]}</text>
              );
            })}
          </svg>

          {/* CONTENT: keep layout static; animate only brand and services */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center z-0 pointer-events-none">
            <p className="text-sm tracking-widest">RECENT WORK</p>

            {/* Brand name: exit with blur, enter word-by-word from baseline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`brand-${activeIndex}`}
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(6px)" }}
                transition={{ duration: 0.35 }}
                className="mt-1"
              >
                <motion.h2
                  className="text-2xl font-bold"
                  variants={wordContainer}
                  initial="hidden"
                  animate="visible"
                >
                  {brandWords.map((w, idx) => (
                    <motion.span key={idx} variants={wordVariant} className="inline-block mr-2">
                      {w}
                    </motion.span>
                  ))}
                </motion.h2>
              </motion.div>
            </AnimatePresence>

            {/* Services: exit with blur, enter word-by-word from baseline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`serv-${activeIndex}`}
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(6px)" }}
                transition={{ duration: 0.35 }}
              >
                <motion.p
                  className="mt-2 italic"
                  variants={wordContainer}
                  initial="hidden"
                  animate="visible"
                >
                  <span>“</span>
                  {serviceWords.map((w, idx) => (
                    <motion.span key={idx} variants={wordVariant} className="inline-block mr-2">
                      {w}
                    </motion.span>
                  ))}
                  <span>”</span>
                </motion.p>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`logo-${activeIndex}`}
                initial={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="mt-6"
              >
                <div
                  className="w-20 h-20 bg-contain bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${activeWork.logo})` }}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <AnimatePresence>
          {activeIndex === 0 && (
            <motion.div
              key="next-project-indicator"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="fixed bottom-6 left-6 z-50 flex flex-col items-center text-white select-none"
            >
              <span className="tracking-[0.25em] text-xs font-semibold uppercase rotate-180 [writing-mode:vertical-rl]">
                NEXT PROJECT
              </span>
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-lg mb-2"
              >
                ↓
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="h-screen" />

      {/* Full-screen Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            key="sidebar"
            className="fixed inset-0 z-[200] flex flex-col md:flex-row"
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Left Panel */}
            <motion.div
              className="w-5/14 bg-white text-black flex flex-col items-center p-8 md:p-12"
              variants={leftPanelVariants}
            >
              <motion.div variants={contentVariants} className="relative h-auto w-80 mb-12">
                <img src="/images/slidingbar_logo.png" alt="Logo" />
              </motion.div>

              <motion.nav
                variants={contentVariants}
                className="flex flex-col gap-6 text-lg md:text-xl font-medium"
              >
                {["Work", "Services", "Vision", "Careers", "About", "Contact"].map((item) => (
                  <Link
                    key={item}
                    prefetch={true}
                    href={item}
                    className="relative inline-block text-[38px] leading-[42px] font-extralight  text-[#222] transition-colors group"
                  >
                    {/* Split text animation */}
                    <span className="relative inline-block">
                      {item.split("").map((char, index) => (
                        <span
                          key={`${item}-${index}`}
                          className="inline-block transition-transform duration-800 flip-text"
                          style={{ transitionDelay: `${index * 20}ms` }}
                        >
                          {char === " " ? "\u00A0" : char}
                        </span>
                      ))}

                      {/* Always-visible underline (matches text width) */}
                      <span className="absolute left-0 -bottom-[2px] w-full h-[0.5px] bg-neutral-800" />
                    </span>
                  </Link>
                ))}


              </motion.nav>
            </motion.div>

            {/* Right Panel */}
            <motion.div
              className="relative w-9/14 bg-[#333333] text-white flex flex-col justify-between p-8 md:p-12"
              variants={rightPanelVariants}
            >
              {/* Close Button */}
              <motion.button
                type="button"
                aria-label="Close sidebar"
                onClick={() => setSidebarOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 flex items-center justify-center text-2xl leading-none"
                variants={contentVariants}
              >
                ×
              </motion.button>

              {/* Content */}
              <motion.div className="mt-16 md:mt-24 space-y-8" variants={contentVariants}>
                <p className="text-[14px]  mb-[27px] tracking-[0.2em]">LATEST NEWS</p>


                <div>
                  <h3 className="text-xl font-medium mb-4">Follow Us</h3>
                  <div className="flex gap-4">
                    <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center">
                      <i className="fab fa-facebook-f"></i>
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center">
                      <i className="fab fa-twitter"></i>
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center">
                      <i className="fab fa-instagram"></i>
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center">
                      <i className="fab fa-linkedin-in"></i>
                    </button>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="text-right text-sm md:text-base opacity-70"
                variants={contentVariants}
              >
                English
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Scroll-to-top arrow */}
      {showArrow && (
        <button onClick={scrollToTop} className="fixed bottom-6 right-6 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition z-50">
          ↑
        </button>
      )}
    </div>
  );
}