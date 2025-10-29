"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { motion, useAnimation } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react"; // 👈 smooth icons
import ServiceSection from "../components/services/ServiceSection";

const websites = [
  "WELLSPRING PUBLISHING HOUSE",
  "AJANTA BOOKS INTERNATIONAL",
  "WELLSPRING PUBLISHING HOUSE",
  "AJANTA BOOKS INTERNATIONAL",
  "AJANTA BOOKS INTERNATIONAL",
];

export default function ServicesPage() {
  const [isOpen, setIsOpen] = useState(false);
  // Section 1 carousel (text)
  const [current1, setCurrent1] = useState(0);
  const prevSlide1 = () => {
    setCurrent1((prev) => (prev === 0 ? websites.length - 1 : prev - 1));
  };
  const nextSlide1 = () => {
    setCurrent1((prev) => (prev === websites.length - 1 ? 0 : prev + 1));
  };
 
  const ringControls = useAnimation();
  useEffect(() => {
    ringControls.set({ opacity: 0, strokeDashoffset: 1 });
  }, [ringControls]);

  return (
    <div className="relative min-h-screen bg-[#212121] text-white overflow-hidden">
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

        {/* LAYOUT CONTAINER */}
        <div className="relative w-full max-w-6xl flex flex-col items-center">
          {/* Geometry with SVG */}
          <motion.svg
            viewBox="0 150 800 800"
            className="w-full max-w-5xl h-auto"
          >
            {/* Circle */}
            <motion.circle
              cx="400"
              cy="400"
              r="180"
              stroke="white"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            />

            {/* Top horizontal */}
            <motion.line
              x1="0"
              y1="280"
              x2="800"
              y2="280"
              stroke="white"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />

            {/* Bottom horizontal */}
            <motion.line
              x1="0"
              y1="500"
              x2="800"
              y2="500"
              stroke="white"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />

            {/* Left trapezium side */}
            <motion.line
              x1="200"
              y1="280"
              x2="280"
              y2="500"
              stroke="white"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1 }}
            />

            {/* Right trapezium side */}
            <motion.line
              x1="600"
              y1="280"
              x2="520"
              y2="500"
              stroke="white"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1 }}
            />

            {/* Vertical center line above circle */}
            <motion.line
              x1="400"
              y1="280"
              x2="400"
              y2="320"
              stroke="gray"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            />

            {/* Vertical center line below circle */}
            <motion.line
              x1="400"
              y1="480"
              x2="400"
              y2="800"
              stroke="gray"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1.4 }}
            />
          </motion.svg>

          {/* Circle center text */}
          <div
            className="absolute flex flex-col items-center justify-center"
            style={{
              top: "calc(50% - 200px)", // adjusted to circle center
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <motion.div
              className="text-center px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <p className="uppercase text-[6px] sm:text-[8px] md:text-[9px] lg:text-[10px] tracking-widest mb-6 font-bold">
                OUR SERVICES
              </p>
              <h1 className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold leading-snug">
                BALANCE <br />
                STRATEGY AND <br />
                <span className="italic">INSPIRATION</span>
              </h1>
            </motion.div>
          </div>

          {/* Side text container */}
          <div
            className="absolute flex flex-row justify-between w-[80%]"
            style={{
              top: "calc(50% - 250px)",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            {/* Side text left */}
            <motion.div
              className="hidden md:flex flex-col space-y-1 text-sm uppercase tracking-widest text-right"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 2 }}
            >
              <p>PURPOSE</p>
              <p>IMPLEMENTATION</p>
              <p>ANALYTICS</p>
              <p>LOGIC</p>
              <p>STRATEGY</p>
            </motion.div>

            {/* Side text right */}
            <motion.div
              className="hidden md:flex flex-col space-y-1 text-sm uppercase tracking-widest text-left"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 2 }}
            >
              <p>INTUITION</p>
              <p>IMAGINATION</p>
              <p>CRAFT</p>
              <p>ART</p>
              <p>DESIGN</p>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute left-4 bottom-20 rotate-90 text-xs tracking-widest">
            SCROLL →
          </div>
        </div>
      </div>

      {/* NEXT CONTENT SECTIONS */}
      <div className="relative z-30 bg-transparent text-white min-h-screen flex items-center justify-center pointer-events-none">
        {/* Next Section Content */}
      </div>

      {/* White page Section */}
      <div className="relative z-30 bg-white min-h-screen">
        <div className="max-w-4xl mx-auto px-6 pt-20 md:pt-28 lg:pt-32">
          {/* What We Offer */}
          <div className="mb-20">
            <h2 className="text-[46px] leading-[62px] font-light text-[#222] mb-14 relative -left-[3px]">
              WHAT WE OFFER.
            </h2>

            <p className="mb-[5px] text-gray-700 text-base md:text-[22px] md:leading-[46px]">
              With more than 50+ successfully delivered projects, we offer expertise in Website
              & Software Development, Mobile App Development, Data Management and Content Creation.
              <br />
              <br />
              By having a community with a wide diversity of skills and passions, this enables us
              to customize and cast the perfect team for the brief at hand. We believe that every
              person/product/ brand has an idea that distinguishes itself from others and allows
              for a fresh starting point that produces a unique output.

              <br />
              <br />
              In order to accurately identify what sets a brand apart, finding the best team is a
              crucial starting point to every project at monopo. We believe in small teams,
              purposefully cast, with diverse perspectives, given full responsibility.
              Our small, selected teams are able to swiftly and accurately support the brand from strategy to execution.
              <br />
              <br />
              We seek talent that sees the world through different lenses. As our teams work in
              intimate collaboration with clients and creatives, it is important we find
              the team that can identify who the brand wants to speak to, understand the
              target consumer or are deeply rooted in the brands universe.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6">
          {/* Buttons Row */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-16 text-center">
            {[
              { title: "WEBSITE DESIGN & DEVELOPMENT", img: "/images/pic_services_1.png.webp" },
              { title: "SOFTWARE & MOBILE APPLICATION", img: "/images/pic_services_2.png.webp" },
              { title: "CLOUD SERVICES", img: "/images/pic_services_3.png.webp" },
              { title: "IT CONSULTING SERVICES", img: "/images/pic_services_4.png.webp" },
              { title: "E-LEARNING", img: "/images/pic_services_5.png.webp" },
            ].map((item, index) => (
              <button
                key={index}
                onClick={() =>
                  document.getElementById(`section${index + 1}`)?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex flex-col items-center justify-center transition w-full group"
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  width={200}
                  height={200}
                  className="object-contain"
                />

                {/* Animated Title with underline */}
                <span className="mt-3 text-[#222] font-medium md:text-[20px] md:leading-[26px] md:tracking-[0.1em] md:font-semibold cursor-pointer underline decoration-[#222] underline-offset-4">
                  {item.title.split("").map((char, i) => (
                    <span
                      key={i}
                      className="inline-block transition-transform duration-800 flip-text underline"
                      style={{ transitionDelay: `${i * 40}ms` }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </span>
              </button>
            ))}

          </div>
        </div>
        {/* 🔹 Fullscreen Banner Section */}
        <div className="relative w-full h-screen mb-24">
          {/* Background Image */}
          <Image
            src="/images/bg_services.jpg.webp"
            alt="Why Acetechnoid"
            fill
            priority
            className="object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Centered Text */}
          <div className="absolute inset-0 flex justify-center items-center px-6">
            <div className="w-full max-w-3xl text-left text-white">
              <p className="uppercase text-sm tracking-widest mb-4">Why Acetechnoid?</p>
              <h2 className="text-[46px] leading-[62px] font-light text-[#fff] mb-14 relative -left-[3px]">
                We partner with brands and organizations of all types, sizes, and
                intentions.
              </h2>

            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="max-w-4xl mx-auto px-6 py-5 md:py-10 lg:py-15">
          <div className="space-y-10">
            {/* Section 1 */}
            <div
              id="section1"
              className="max-w-8xl mx-auto flex flex-col md:flex-row gap-8 items-start pb-16 md:pb-24"
            >
              {/* Left Section */}
              <div className="md:w-11/20">
                <h2
                  className="
      text-2xl font-semibold mb-4 text-[#222]
      md:text-[46px] md:leading-[62px] md:font-light md:mb-[56px] md:relative md:left-[-3px]
    "
                >
                  Website Design & Development
                </h2>

                <p className="mb-[5px] text-gray-700 text-base md:text-[22px] md:leading-[46px] md:mb-[40px]">
                  We specialize in designing and developing responsive websites
                  that offer unified and smooth user experience across all devices
                  online whether it is desktop, laptop, mobile or tablet.
                  <br />
                  Developing CMS based websites according to Client specification
                  is our strength. Our CMS based websites are user-friendly, secure,
                  stable and enable users to conveniently control, update and easily
                  manage the website without the help of experts.
                </p>

                {/* New line with 3 spans */}
                <p
                  className="
      flex flex-col items-center md:items-start 
      md:leading-[34px] font-['Roobert','futura-pt',sans-serif] 
      pointer-events-none
    "
                >
                  <span className="font-bold md:text-[14px] md:text-black md:tracking-[0.2em]">
                    -USABLE (MANAGEMENT)
                  </span>
                  <span className="font-bold md:text-[14px] md:text-black md:tracking-[0.2em]">
                    -USER CENTRIC (CONTENT)
                  </span>
                  <span className="font-bold md:text-[14px] md:text-black md:tracking-[0.2em]">
                    -UNIVERSALLY ACCESSIBLE (REACH)
                  </span>
                </p>
                {/* Button Section */}
                <div className="flex justify-center md:justify-start mt-8">
                  <button
                    className="
      group relative flex items-center justify-between 
      w-[60%] px-6 py-2.5 bg-black text-white 
      overflow-hidden transition-all duration-700 ease-in-out
    "
                    style={{ backgroundSize: "cover", backgroundPosition: "center" }}
                  >
                    {/* Smooth background image transition */}
                    <span
                      className="
        absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out
      "
                      style={{
                        backgroundImage:
                          "url('https://acetechnoid.com/acetechnoid/wp-content/img/webp/bg_btn_detail.jpg.webp')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    ></span>

                    {/* Text + Arrow (content layer) */}
                    <div className="relative z-10 flex items-center justify-between w-full">
                      <p
                        className="
    text-[13px] md:text-[12px] tracking-[0.08em] font-medium 
    cursor-pointer underline underline-offset-4 decoration-white
  "
                      >
                        {"WATCH MORE".split("").map((char, i) => (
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
                  </button>
                </div>


              </div>

              {/* Right Section - Carousel */}
              <div className="md:w-9/20 flex flex-col items-center justify-center relative">
                {/* Limit section width to 80% */}
                <div className="w-[95%] flex flex-col items-center justify-center">

                  {/* Website Names Carousel */}
                  <div className="w-full h-20 flex items-center justify-center relative overflow-hidden mb-4 md:my-[20px] md:mb-[64px]">
                    {websites.map((name, i) => (
                      <h2
                        key={i}
                        className={`absolute inset-0 flex items-center justify-center text-center transition-opacity duration-700 ease-in-out 
            text-xl font-medium text-gray-800 
            md:text-[32px] md:font-semibold md:tracking-[0.02em]
            ${i === current1 ? "opacity-100" : "opacity-0"}
          `}
                      >
                        {name}
                      </h2>
                    ))}
                  </div>

                  {/* Arrows + Dots */}
                  <div className="flex items-center justify-between w-full mt-4">
                    {/* Arrows */}
                    <div className="flex items-center gap-8">
                      {/* Left Arrow */}
                      <button
                        onClick={prevSlide1}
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

                      {/* Divider Line */}
                      <div className="w-[1px] h-6 bg-gray-300"></div>

                      {/* Right Arrow */}
                      <button
                        onClick={nextSlide1}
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
                      {websites.map((_, i) => (
                        <span
                          key={i}
                          className={`h-2 w-2 rounded-full transition-colors duration-300 ${i === current1 ? "bg-black" : "bg-gray-400"
                            }`}
                        ></span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>


            {/* Section 2 */}
            <ServiceSection
              id="section2"
              heading="Software & Mobile Application"
              paragraph={`Acetechnoid is a leading web-based startup that gives you quick execution in best coding practices and delivers reliable web applications using cutting-edge technologies that help you manage your operations at different levels.`}
              highlights={[
                "E-INVOICE SOFTWARE",
                "EXPENSE TRACKER",
                "TEST PAPER GENERATOR",
                "ACE SCANNER (BOOKS & QR CODE SCANNER)",
              ]}
              buttonText="WATCH MORE"
              buttonLink="#"
              websitesImages={[
                { img: "/images/pic_services_1.png.webp", alt: "Software App 1" },
                { img: "/images/pic_services_2.png.webp", alt: "Software App 2" },
                { img: "/images/pic_services_3.png.webp", alt: "Software App 3" },
              ]}
            />

            {/* Section 3 */}
            <ServiceSection
              id="section3"
              heading="Cloud Services"
              paragraph={<>
                The Most Reliable and Fastest Hosting Solutions for your Website.
                <br />
                With a rich experience in advanced hosting solutions, Acetechnoid acknowledges that security and performance matter the most. Thus, we offer Custom Hosting Solutions by quickly identifying your needs and providing the best solution to keep your costs down and to keep your infrastructure operational at maximum efficiency.
              </>}
              highlights={[
                "DOMAIN REGISTRATION",
                "CLOUD HOSTING",
              ]}
              buttonText="WATCH MORE"
              buttonLink="#"
              websitesImages={[
                { img: "/images/pic_services_1.png.webp", alt: "Software App 1" },
                { img: "/images/pic_services_2.png.webp", alt: "Software App 2" },
                { img: "/images/pic_services_3.png.webp", alt: "Software App 3" },
              ]}
            />

            {/* Section 4 */}
            <ServiceSection
              id="section4"
              heading="IT Consulting Services"
              paragraph={<>
                Our customized IT consultancy services cover an array of business technology strategies. Through the appropriate enabling and utilization of technology, we focus on enhancing the performance, scalability, and competitiveness of your business.
                <br />
Acetechnoid Technologies, can professionally lead digital transformation programmes right from planning to execution, for your brand.              </>}
              highlights={[
                "Without taking up crucial work time and utilizing our in-house expertise, we help your business stay secure and effective.",
                "Empowering businesses to start Winning.",
              ]}
              buttonText="WATCH MORE"
              buttonLink="#"
              websitesImages={[
                { img: "/images/pic_services_1.png.webp", alt: "Software App 1" },
                { img: "/images/pic_services_2.png.webp", alt: "Software App 2" },
                { img: "/images/pic_services_3.png.webp", alt: "Software App 3" },
              ]}
            />

            {/* Section 5 */}
            <ServiceSection
              id="section5"
              heading="E-Learning"
              paragraph={<>
Using best practices in training, design and delivery requires both science and competence. With our knowledge of proven instructional approaches for online learning, we can create effective e-learning content that is tailored to your organization’s project objectives.
                <br />
We provide a wide variety of services to help with online learning and to produce unique e-learning development solutions; we combine visuals with innovative instructional design methodologies.
                <br />
                Students can get benefitted from our e-learning solutions by participating in a dynamic and interesting informal learning environment where they can engage with peers and subject matter experts.
                <br />
                With our skilled & learned content creators, we are passionate about developing effective e-Learning solutions that concentrate on enhancing the knowledge, conduct, and performance of your workforce and, as a result, produce measurable outcomes for your company.
                </>}
              highlights={[
                "Collaborative, cloud-based learning plaIntegrated with topic-wise/subject-wise knowledge assessment",
                "Ample of analytics and reports available for monitoring progress of Students on learning",
              ]}
              buttonText="WATCH MORE"
              buttonLink="#"
              websitesImages={[
                { img: "/images/pic_services_1.png.webp", alt: "Software App 1" },
                { img: "/images/pic_services_2.png.webp", alt: "Software App 2" },
                { img: "/images/pic_services_3.png.webp", alt: "Software App 3" },
              ]}
            />
          </div>
        </div>
        <div
          className="max-w-4xl mx-auto flex flex-col gap-8 items-start pb-16 md:pb-24"
        >
            <h2
              className="
      text-2xl font-semibold mb-4 text-[#222]
      md:text-[46px] md:leading-[62px] md:font-light md:relative
    "
            >
            Entrepreneurial Business Services
            </h2>

            <p className="mb-[5px] text-gray-700 text-base md:text-[22px] md:leading-[46px] md:mb-[20px]">
            For local entrepreneurs and startup companies, we also offer
             consulting,strategic development and production services. We function
              within aunique incubator construct to develop key business ideas or
               technology concepts with the objective of taking your endeavor to the next stage.
                Wealso offer potential investment opportunities.
              <br />
              <br />
            The team applies our design-driven methodologies 
            to evolve the ideaand make it ready for you to meet with
             potential investors or share it withthe public. 
            In the spirit of collaboration, we also open up our office spaceto share with startup partners.
            </p>
            <p
              className="
     flex flex-row items-center md:items-start justify-between
      md:leading-[34px] font-['Roobert','futura-pt',sans-serif] 
      pointer-events-none w-[80%]
    "
            >
              <span className="font-bold md:text-[14px] md:text-black md:tracking-[0.2em]">
                PITCH PACKAGE <br/>
              BUSINESS STRATEGY <br />
              PRODUCT DEVELOPMENT <br />
              </span>
              <span className="font-bold md:text-[14px] md:text-black md:tracking-[0.2em]">
                TECHNOLOGY CONSULTING <br />
              BRAND AND DESIGN CONSULTING <br />
              OPEN DESK SPACE <br /> 
              </span>
            </p>
            {/* Button Section */}
            <div className="flex justify-center md:justify-start mt-8">
              <button
                className="
      group relative flex items-center justify-between 
     px-6 py-2.5 bg-black text-white 
      overflow-hidden transition-all duration-700 ease-in-out
    "
                style={{ backgroundSize: "cover", backgroundPosition: "center" }}
              >
                {/* Smooth background image transition */}
                <span
                  className="
        absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out
      "
                  style={{
                    backgroundImage:
                      "url('https://acetechnoid.com/acetechnoid/wp-content/img/webp/bg_btn_detail.jpg.webp')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                ></span>

                {/* Text + Arrow (content layer) */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <p
                    className="
    text-[13px] md:text-[12px] tracking-[0.08em] font-medium 
    cursor-pointer underline underline-offset-4 decoration-white
  "
                  >
                    {"CONTACT US TO LEARN MORE".split("").map((char, i) => (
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
              </button>
            </div>
        </div>



        <div
          className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-start pb-16 md:pb-24"
        >
          {/* Left Section */}
          <div className="md:w-11/20">
            <h2
              className="
      text-2xl font-semibold mb-4 text-[#222]
      md:text-[46px] md:leading-[62px] md:font-light md:mb-[56px] md:relative md:left-[-3px]
    "
            >
              GET IN TOUCH
            </h2>

            <p className="mb-[5px] text-gray-700 text-base md:text-[22px] md:leading-[46px] md:mb-[40px]">
              Please feel free to reach out with
              any inquiries regarding creative production,
              Web development, Software development,
              Cloud Services, new business development, etc.
            </p>
            {/* Button Section */}
            <div className="flex justify-center md:justify-start mt-8">
              <button
                className="
      group relative flex items-center justify-between 
      w-[60%] px-6 py-2.5 bg-black text-white 
      overflow-hidden transition-all duration-700 ease-in-out
    "
                style={{ backgroundSize: "cover", backgroundPosition: "center" }}
              >
                {/* Smooth background image transition */}
                <span
                  className="
        absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out
      "
                  style={{
                    backgroundImage:
                      "url('https://acetechnoid.com/acetechnoid/wp-content/img/webp/bg_btn_detail.jpg.webp')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                ></span>

                {/* Text + Arrow (content layer) */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <p
                    className="
    text-[13px] md:text-[12px] tracking-[0.08em] font-medium 
    cursor-pointer underline underline-offset-4 decoration-white
  "
                  >
                    {"CONTACT".split("").map((char, i) => (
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
              </button>
            </div>


          </div>

          {/* Right Section - Carousel */}
          <div className="md:w-9/20 flex flex-col items-center justify-center relative">
            {/* Limit section width to 80% */}
            <div className="w-[95%] flex flex-col items-center justify-center">
              <Image
                src={"/images/pic_services_1.png.webp"}
                alt={"image"}
                width={400}
                height={250}
                className="object-contain rounded-md shadow-md"
              />
            </div>
          </div>

        </div>
        {/* Fullscreen Black Section */}
        <div className="w-screen h-screen bg-black flex flex-col md:flex-row items-center justify-center">
          {/* Wrapper */}
          <div className="flex flex-col-reverse md:flex-row w-3/4 h-full">
            {/* Left Div */}
            <div className="flex-1 flex items-center justify-center order-2 md:order-1">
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
            </div>

            {/* Middle Div */}
            <div className="flex-1 flex flex-col justify-center order-3 md:order-2 text-white text-lg">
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

              
            </div>

            {/* Right Div */}
            <div className="flex-1 flex items-center justify-center order-1 md:order-3">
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
            </div>
          </div>
          <p className="absolute bottom-4 left-6 text-sm text-gray-400">
            ©2025 ACETECHNOID
          </p>
        </div>

      </div>

    </div>
  );
}
