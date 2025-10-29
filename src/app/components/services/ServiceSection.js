"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CAROUSEL_DURATION = 1.2;

export default function ServiceSection({
    id,
    heading,
    paragraph,
    highlights = [],
    buttonText = "WATCH MORE",
    buttonLink = "#",
    websitesImages = [],
}) {
    const [current, setCurrent] = useState(0);
    const [animDir, setAnimDir] = useState("right");
    const [animating, setAnimating] = useState(false);
    const [animKey, setAnimKey] = useState(0);

    const prevSlide = () => {
        if (animating) return;
        setAnimDir("left");
        setAnimating(true);
        setAnimKey((k) => k + 1);
        setCurrent((prev) =>
            prev === 0 ? websitesImages.length - 1 : prev - 1
        );
    };

    const nextSlide = () => {
        if (animating) return;
        setAnimDir("right");
        setAnimating(true);
        setAnimKey((k) => k + 1);
        setCurrent((prev) =>
            prev === websitesImages.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <div
            id={id}
            className="max-w-8xl mx-auto flex flex-col md:flex-row gap-8 items-start py-16 md:py-24"
        >
            {/* LEFT SECTION */}
            <div className="md:w-11/20">
                <h2
                    className="
            text-2xl font-semibold mb-4 text-[#222]
            md:text-[46px] md:leading-[62px] md:font-light md:mb-[56px] 
            md:relative md:left-[-3px]
          "
                >
                    {heading}
                </h2>

                <p className="mb-[5px] text-gray-700 text-base md:text-[22px] md:leading-[46px] md:mb-[40px]">
                    {paragraph}
                </p>

                {/* Highlights */}
                {highlights.length > 0 && (
                    <p
                        className="
              flex flex-col items-center md:items-start 
              md:leading-[34px] font-['Roobert','futura-pt',sans-serif] 
              pointer-events-none
            "
                    >
                        {highlights.map((text, i) => (
                            <span
                                key={i}
                                className="font-bold md:text-[14px] md:text-black md:tracking-[0.2em]"
                            >
                                -{text.toUpperCase()}
                            </span>
                        ))}
                    </p>
                )}

                {/* Button Section */}
                <div className="flex justify-center md:justify-start mt-8">
                    <a
                        href={buttonLink}
                        className="
              group relative flex items-center justify-between 
              w-[60%] px-6 py-2.5 bg-black text-white 
              overflow-hidden transition-all duration-700 ease-in-out
            "
                    >
                        <span
                            className="
                absolute inset-0 opacity-0 group-hover:opacity-100 
                transition-opacity duration-700 ease-in-out
              "
                            style={{
                                backgroundImage:
                                    "url('https://acetechnoid.com/acetechnoid/wp-content/img/webp/bg_btn_detail.jpg.webp')",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                        ></span>

                        <div className="relative z-10 flex items-center justify-between w-full">
                            <p
                                className="
                  text-[13px] md:text-[12px] tracking-[0.08em] font-medium 
                  cursor-pointer underline underline-offset-4 decoration-white
                "
                            >
                                {buttonText.split("").map((char, i) => (
                                    <span
                                        key={i}
                                        className="inline-block transition-transform duration-1000 flip-text"
                                        style={{ transitionDelay: `${i * 40}ms` }}
                                    >
                                        {char === " " ? "\u00A0" : char}
                                    </span>
                                ))}
                            </p>

                            <span
                                className="
                  transition-transform duration-700 ease-in-out 
                  group-hover:translate-x-4
                "
                            >
                                →
                            </span>
                        </div>
                    </a>
                </div>
            </div>

            {/* RIGHT SECTION (Image Carousel) */}
            <div className="md:w-9/20 flex flex-col items-center justify-center relative">
                <div className="w-[95%] flex flex-col items-center justify-center">
                    {/* Carousel */}
                    <div className="w-full h-64 flex items-center justify-center relative overflow-hidden bg-black mb-4 md:my-[20px] md:mb-[64px]">
                        <AnimatePresence mode="sync" initial={false}>
                            <motion.div
                                key={animKey}
                                initial={{ x: animDir === "right" ? "-100%" : "100%" }}
                                animate={{ x: "0%" }}
                                exit={{ x: animDir === "right" ? "100%" : "-100%" }}
                                transition={{
                                    duration: CAROUSEL_DURATION,
                                    ease: "easeInOut",
                                }}
                                className="absolute inset-0 flex items-center justify-center z-20"
                            >
                                <Image
                                    src={websitesImages[current].img}
                                    alt={websitesImages[current].alt}
                                    width={400}
                                    height={250}
                                    className="object-contain rounded-md shadow-md"
                                />
                            </motion.div>
                        </AnimatePresence>

                        {/* Curtain overlay */}
                        {animating && (
                            <motion.div
                                key={`curtain-${animKey}`}
                                initial={{ x: animDir === "right" ? "-100%" : "100%" }}
                                animate={{
                                    x: [
                                        animDir === "right" ? "-100%" : "100%",
                                        "0%",
                                        animDir === "right" ? "100%" : "-100%",
                                    ],
                                    opacity: [1, 1, 1],
                                }}
                                transition={{
                                    duration: CAROUSEL_DURATION,
                                    ease: "easeInOut",
                                    times: [0, 0.5, 1],
                                }}
                                className="absolute inset-0 bg-black z-30 pointer-events-none"
                                onAnimationComplete={() => setAnimating(false)}
                            />
                        )}
                    </div>

                    {/* Arrows + Dots */}
                    <div className="flex items-center justify-between w-full mt-4">
                        <div className="flex items-center gap-8">
                            {/* Left Arrow */}
                            <button
                                onClick={prevSlide}
                                className="group relative inline-flex items-center"
                            >
                                <span className="absolute left-0 top-1/2 w-6 h-[1px] bg-gray-700 
                  transform origin-left scale-x-0 
                  group-hover:scale-x-100 transition-transform duration-500 
                  -translate-y-1/2" />
                                <ChevronLeft
                                    className="ml-[1px] transition-transform duration-500 group-hover:-translate-x-[10px]"
                                    size={28}
                                    strokeWidth={1.5}
                                    color="#374151"
                                />
                            </button>

                            <div className="w-[1px] h-6 bg-gray-300"></div>

                            {/* Right Arrow */}
                            <button
                                onClick={nextSlide}
                                className="group relative inline-flex items-center"
                            >
                                <ChevronRight
                                    className="mr-[1px] transition-transform duration-500 group-hover:translate-x-[10px]"
                                    size={28}
                                    strokeWidth={1.5}
                                    color="#374151"
                                />
                                <span className="absolute right-0 top-1/2 w-6 h-[1px] bg-gray-700 
                  transform origin-right scale-x-0 
                  group-hover:scale-x-100 transition-transform duration-500 
                  -translate-y-1/2" />
                            </button>
                        </div>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {websitesImages.map((_, i) => (
                                <span
                                    key={i}
                                    className={`h-2 w-2 rounded-full transition-colors duration-300 ${i === current ? "bg-black" : "bg-gray-400"
                                        }`}
                                ></span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
