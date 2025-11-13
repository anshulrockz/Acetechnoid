"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navItems = [
        { name: "WORK", href: "/" },
        { name: "SERVICES", href: "/services" },
        { name: "VISION", href: "/contact" },
        { name: "CAREERS", href: "/contact" },
        { name: "ABOUT", href: "/about" },
        { name: "CONTACT", href: "/contact" },
    ];

    return (
        <nav className="absolute top-0 left-0 w-full z-20 bg-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center h-16">
                        <div className="relative h-full w-70">
                            <Image
                                src="/images/Acetechnoid-logo.png"
                                alt="Acetechnoid Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                prefetch={true} 
                                href={item.href}
                                className="text-gray-100 font-medium group"
                            >
                                {item.name.split("").map((char, index) => (
                                    <span
                                        key={index}
                                        className="inline-block transition-transform duration-1000 flip-text"
                                        style={{ transitionDelay: `${index * 20}ms` }}
                                    >
                                        {char === " " ? "\u00A0" : char}
                                    </span>
                                ))}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-gray-100 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-black/60 backdrop-blur-sm shadow-md">
                    <div className="space-y-1 px-2 pt-2 pb-3">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-100 hover:bg-gray-700/40 group"
                            >
                                {item.name.split("").map((char, index) => (
                                    <span
                                        key={index}
                                        className="inline-block transition-transform duration-500 flip-text"
                                        style={{ transitionDelay: `${index * 50}ms` }}
                                    >
                                        {char === " " ? "\u00A0" : char}
                                    </span>
                                ))}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;