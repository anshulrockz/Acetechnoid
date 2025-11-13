"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";


const Footer = () => {
  return (
    <>
      <div className="relative z-30 w-screen h-screen bg-black flex flex-col md:flex-row items-center justify-center " >
        {/* Wrapper */}
        < div className="flex flex-col-reverse md:flex-row w-3/4 h-full" >
          {/* Left Div */}
          < div className="flex-1 flex items-center justify-center order-2 md:order-1" >
            <div className="w-3/4 h-3/4 flex flex-col justify-between text-white text-lg">
              {/* Centered Content */}
              <div className="flex flex-col items-start justify-center flex-grow">
                <p className="mb-2">Meerut</p>
                <p className="mb-4">
                  admin@acetechnoid.com <br />
                  +91 97200 44889
                </p>
                <p className="mb-3 font-semibold">FOLLOW US</p>

                {/* Social Icons */}
                <div className="flex gap-4">
                  {[
                    { name: "Facebook", href: "https://facebook.com", icon: <Facebook size={18} /> },
                    { name: "Instagram", href: "https://instagram.com", icon: <Instagram size={18} /> },
                    { name: "Twitter", href: "https://twitter.com", icon: <Twitter size={18} /> },
                    { name: "LinkedIn", href: "https://linkedin.com", icon: <Linkedin size={18} /> },
                  ].map((link, i) => (
                    <a
                      key={i}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-gray-400 transition-transform duration-300 hover:scale-110"
                      aria-label={link.name}
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div >

          {/* Middle Div */}
          < div className="flex-1 flex flex-col justify-center order-3 md:order-2 text-white text-lg" >
            <div className="flex flex-col items-center">
              <p className="mb-6">OUR IN-HOUSE PROJECT</p>

              {/* Image Section */}
              <div className="mb-4">
                <Image
                  src="/images/logo_acetechnoid.png"
                  alt="Our Project"
                  width={200}
                  height={200}
                  className="object-contain rounded-md"
                />
                {/* Clickable Text */}
                <a
                  href="#"
                  className="underline underline-offset-4 hover:text-gray-400 transition-all duration-300 pt-4 md:text-[10px] md:tracking-[0.1em]"
                >
                  VISIT THE WEBSITE
                </a>
              </div>
            </div>


          </div >

          {/* Right Div */}
          <div className="flex-1 flex items-center justify-center order-1 md:order-3" >
            <div className="w-1/4 h-3/4 flex flex-col justify-center text-white text-lg space-y-2 left-4">
              {["WORK", "SERVICES", "VISION", "CAREERS", "ABOUT", "CONTACT"].map((item, i) => (
                <Link
                  key={i}
                  href={`#${item.toLowerCase()}`}
                  className="text-left md:text-[12px] md:tracking-[0.1em] group"
                >
                  {item.split("").map((char, index) => (
                    <span
                      key={index}
                      className="inline-block transition-transform duration-1000 flip-text"
                      style={{ transitionDelay: `${index * 50}ms` }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </Link>
              ))}
            </div>
          </div >
        </div >
        <p className="absolute bottom-4 left-6 text-sm text-gray-400">
          ©2025 ACETECHNOID
        </p>
      </div >
    </>
  );
};

export default Footer;
