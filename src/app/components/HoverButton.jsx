"use client";
import React from "react";
import Link from "next/link";

export default function HoverButton({ text = "BUTTON", href = "#", className = "" }) {
    return (
        <div className={`flex justify-center md:justify-start ${className}`}>
            <Link
                href={href}
                prefetch={true} 
                className="
                    group relative flex items-center justify-between 
                    w-full px-6 py-2.5 bg-black text-white 
                    overflow-hidden transition-all duration-700 ease-in-out
                "
                style={{ backgroundSize: "cover", backgroundPosition: "center" }}
            >
                {/* Background Image Hover */}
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

                {/* Text + Arrow */}
                <div className="relative z-10 flex items-center justify-between w-full">
                    <p
                        className="
                            text-[13px] md:text-[12px] tracking-[0.08em] font-medium 
                            cursor-pointer underline underline-offset-4 decoration-white
                        "
                    >
                        {text.split("").map((char, i) => (
                            <span
                                key={i}
                                className="
                                    inline-block transition-transform duration-1000 flip-text
                                "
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
            </Link>
        </div>
    );
}
