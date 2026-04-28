"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThumbsUp } from "lucide-react";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaYoutube } from "react-icons/fa";
import Image from 'next/image';
import Link from "next/link";
import "./globals.css";

const images = [
  '/images/hero.jpeg',
  '/images/hero2.jpeg',
  '/images/hero3.jpeg',

];

const pages = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "#about" },
  { name: "Services", path: "#services" },
  { name: "Gallery", path: "#gallery" },
  { name: "Testimonials", path: "#testimonials" },
  { name: "Contact Us", path: "#contact" },
];

const socialLinks = [
  {
    icon: <FaInstagram />,
    link: "https://instagram.com/yourusername",
  },
  {
    icon: <FaFacebookF />,
    link: "https://facebook.com/yourpage",
  },
  {
    icon: <FaWhatsapp />,
    link: "https://wa.me/919909999135",
  },
  {
    icon: <FaYoutube />,
    link: "https://youtube.com/yourchannel",
  },
];

const services = [
  {
    title: "Pre-Coating Wash",
    desc: "Deep cleaning process to remove dirt, grease, and contaminants before coating.",
    video: "/images/video.mp4",
    image: "/images/car4.jpg",
  },
  {
    title: "Ceramic & Graphene Coating",
    desc: "Advanced coating technology delivering unmatched gloss, protection, and hydrophobic finish.",
    video: "/images/video.mp4",
    image: "/images/car4.jpg",
  },
  {
    title: "Paint Protection Film (PPF)",
    desc: "Invisible shield that protects your car from scratches, chips, and environmental damage.",
    video: "/images/video.mp4",
    image: "/images/car4.jpg",
  },
];

const items: { type: "image" | "video"; src: string }[] = [
  { type: "image", src: "/images/car.jpeg" },
  { type: "image", src: "/images/car1.jpeg" },
  { type: "image", src: "/images/car1.jpeg" },
  { type: "video", src: "/images/video.mp4" },
  { type: "image", src: "/images/car2.jpeg" },
  { type: "image", src: "/images/car3.jpeg" },
  { type: "image", src: "/images/car3.jpeg" },
];

const features = [
  {
    title: "Precision Detailing",
    desc: "Every inch refined with meticulous attention and expert techniques.",
  },
  {
    title: "Premium Products",
    desc: "We use high-end, industry-grade materials for lasting results.",
  },
  {
    title: "Trained Experts",
    desc: "Skilled professionals delivering perfection every time.",
  },
  {
    title: "Long-lasting Protection",
    desc: "Advanced coatings that protect and preserve your car.",
  },
];

const service = [
  {
    name: "Regular",
    price: "₹9,999",
    year: "2 year",
    services: "Normal coating",
    desc: "Deep foam wash, iron removal, surface preparation",
    effect: "wash",
  },
  {
    name: "Pro",
    price: "₹19,999",
    year: "5 year",
    services: "Ceramic coating",
    desc: "Mirror gloss finish with hydrophobic protection",
    effect: "gloss",
  },
  {
    name: "Ultra",
    price: "₹49,999",
    year: "15 year",
    services: "Ppf",
    desc: "Self-healing transparent protection layer",
    effect: "ppf",
  },
];

const testimonials = [
  {
    name: "Rahul Sharma",
    car: "BMW 5 Series",
    review:
      "I opted for ceramic coating and the result is absolutely शानदार. The shine, smoothness, and protection level exceeded my expectations. The team was professional and explained every step clearly.",
    service: "Ceramic Coating",
    rating: 5,
  },
  {
    name: "Amit Patel",
    car: "Audi A6",
    review:
      "PPF installation was done perfectly. No bubbles, no cuts—just flawless finish. My car now feels fully protected from scratches and road damage.",
    service: "PPF Protection",
    rating: 5,
  },
  {
    name: "Jay Mehta",
    car: "Mercedes C-Class",
    review:
      "Very professional detailing service. Interior cleaning was top-notch and the car feels like new again. Highly recommended!",
    service: "Interior + Exterior Detailing",
    rating: 4,
  },
  {
    name: "Karan Shah",
    car: "Hyundai Verna",
    review:
      "Pre-wash and detailing was done very carefully. They removed all dirt and stains which I thought were permanent.",
    service: "Pre-Coating Wash",
    rating: 4,
  },
  {
    name: "Nikhil Joshi",
    car: "Toyota Fortuner",
    review:
      "Amazing gloss finish after graphene coating. Water just slides off now. Worth every rupee!",
    service: "Graphene Coating",
    rating: 5,
  },
  {
    name: "Meet Patel",
    car: "Kia Seltos",
    review:
      "Customer service is excellent. They guided me which service is best for my car instead of just selling.",
    service: "Consultation + Coating",
    rating: 5,
  },
];

const whyChoose = [
  {
    title: "Unmatched Experience",
    desc: "With over 15 years in the industry, we bring extensive expertise and knowledge to every service.",
    icon: "✦",
  },
  {
    title: "Comprehensive Protection",
    desc: "From ceramic and graphene coatings to paint protection films, we offer complete solutions to keep your car looking its best.",
    icon: "🛡",
  },
  {
    title: "Premium Quality",
    desc: "We use only the best products and advanced techniques to ensure top-notch care for your vehicle.",
    icon: "◆",
  },
  {
    title: "State-of-the-Art Facilities",
    desc: "Our Detailing centres are equipped with the latest Technology to provide superior service.",
    icon: "⚙",
  },
  {
    title: "Customer Satisfaction",
    desc: "Join over 25,000+ happy customers who trust us for our commitment to excellence and outstanding results.",
    icon: "★",
  },
  {
    title: "100% Satisfaction Guarantee",
    desc: "We stand behind our work and are committed to your complete satisfaction.",
    icon: <ThumbsUp size={20} />,
  },
];


export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [active, setActive] = useState<{ type: "image" | "video"; src: string } | null>(null);
  const [actived, setActived] = useState(0);
  const ref = useRef(null);

  const [current, setCurrent] = useState(0);

  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const updateLayout = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1); // mobile
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2); // tablet
      } else {
        setItemsPerPage(3); // desktop
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);

    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const totalSlides = Math.ceil(testimonials.length / itemsPerPage);

  const start = current * itemsPerPage;
  const visibleItems = testimonials.slice(start, start + itemsPerPage);

  const handleMove = (clientX: number) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    let newPos = ((clientX - rect.left) / rect.width) * 100;

    newPos = Math.max(0, Math.min(100, newPos));

    setPosition(newPos);
  };


  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "Models", "Experience", "About"];

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 px-6 md:px-10 py-4 flex items-center justify-between transition-all duration-500
        ${scrolled
            ? "bg-black/60 backdrop-blur-lg border-b border-white/10"
            : "bg-transparent"
          }`}
      >
        {/* LOGO */}
        <div className="text-white text-lg md:text-xl font-bold tracking-widest hover:text-red-600 transition ">
          CARLAB
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 text-white text-sm">
          {navItems.map((item, i) => (
            <div key={i} className="relative group cursor-pointer">
              <span className="hover:text-red-600 transition">
                {item}
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <button className="px-5 py-2 border border-red-500 text-red-500 hover:bg-red-400 hover:text-black transition">
            Book Test Drive
          </button>
        </div>

        {/* MOBILE BUTTON */}
        <div
          className="md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setOpen(true)}
        >
          ☰
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
            className="fixed right-0 w-full h-screen bg-black z-50 flex flex-col p-6"
          >
            {/* CLOSE BUTTON */}
            <div className="flex justify-end text-white text-3xl">
              <button onClick={() => setOpen(false)}>✕</button>
            </div>

            {/* MENU ITEMS */}
            <div className="flex flex-col items-center justify-center flex-1 gap-8 text-white text-xl">
              {navItems.map((item, i) => (
                <div
                  key={i}
                  onClick={() => setOpen(false)}
                  className="hover:text-red-400 transition cursor-pointer"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center">
              <button className="px-6 py-3 border border-yellow-400 text-red-400 hover:bg-red-400 hover:text-black transition">
                Book Test Drive
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="relative h-screen px-[3rem] py-[7rem] overflow-hidden text-white">

        {/* 🎬 VIDEO BACKGROUND */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/images/video.mp4" type="video/mp4" />
        </video>

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/70" />

        {/* CONTENT */}
        <div className="relative z-10 flex flex-col lg:flex-row h-full items-center md:items-start lg:items-center justify-center lg:justify-between px-6 md:px-16 lg:px-24 gap-10">

          {/* LEFT CONTENT */}
          <div className="space-y-6 md:text-left">

            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-5xl lg:text-8xl font-bold uppercase tracking-tighter leading-tight"
            >
              <motion.span
                initial={{ filter: "blur(10px)", opacity: 0 }}
                animate={{ filter: "blur(0px)", opacity: 1 }}
                transition={{ duration: 1 }}
                className="bg-gradient-to-r from-white via-gray-300 to-red bg-[length:200%_100%] bg-clip-text text-transparent animate-shine block"
              >
                Luxury
              </motion.span>

              <motion.span
                initial={{ filter: "blur(10px)", opacity: 0 }}
                animate={{ filter: "blur(0px)", opacity: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="bg-gradient-to-r from-white via-gray-300 to-red bg-[length:200%_100%] bg-clip-text text-transparent animate-shine block"
              >
                Lifestyle
              </motion.span>
            </motion.h1>


            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="text-lg font-light tracking-wide text-gray-300 bg-gradient-to-r from-white via-gray-300 to-red bg-[length:200%_100%] bg-clip-text text-transparent animate-shine"
            >
              Your Car Deserves The Best
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="pt-4"
            >
              <motion.button
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0px 0px 25px rgba(255,255,255,0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                className="relative overflow-hidden border border-white px-10 py-3 text-sm font-semibold uppercase tracking-widest text-white"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] animate-btn-shine"></span>

                <span className="relative z-10">Discover</span>
              </motion.button>
            </motion.div>
          </div>

          {/* RIGHT / BELOW CAROUSEL */}
          <div className="relative w-[220px] h-[320px] md:w-[300px] md:h-[420px] lg:w-[380px] border border-red-500 overflow-hidden shadow-[0px_0px_25px_rgba(180,0,0,0.9)]">

            {images.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: i === index ? 1 : 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0"
              >
                <Image
                  src={src}
                  alt="car"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </motion.div>
            ))}

            {/* FLOAT EFFECT (premium touch) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 pointer-events-none"
            />
          </div>
        </div>
      </section>

      <section className="bg-black text-white py-[7rem] px-[3rem] overflow-hidden">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-6xl font-bold tracking-widest">
            About Us
          </h2>
        </div>

        {/* 🔥 STORY SECTION */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            className="relative"
          >
            <img
              src="/images/car4.jpg"
              className="rounded-2xl object-contain w-full"
              draggable="false"
            />

            {/* Glow */}
            <div className="absolute inset-0 rounded-2xl shadow-[0_0_80px_rgba(255,255,255,0.15)]"></div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}

          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-red-800 bg-clip-text text-transparent">
              FROM PASSION TO PRECISION
            </h2>

            <p className="text-gray-400 leading-relaxed mb-4">
              What started as a passion for cars became a commitment to perfection.
              We saw vehicles being cleaned, not cared for — and decided to change that.
            </p>

            <p className="text-gray-400 leading-relaxed">
              We don’t believe in shortcuts or cheap results. Every detail matters,
              every surface deserves attention, and every car should leave better
              than showroom condition.
            </p>
          </motion.div>
        </div>

        {/* 💎 PHILOSOPHY */}
        <div className="text-center mb-24">
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-semibold italic bg-gradient-to-r from-white to-red-500 bg-clip-text text-transparent"
          >
            “We don’t wash cars. We restore identity.”
          </motion.h3>
        </div>

        {/* 🚀 WHY CHOOSE US */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative rounded-2xl p-[2px] overflow-hidden will-change-transform"
            >
              {/* INFINITE ROTATING BORDER */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.2,
                }}
                className="absolute -inset-[80%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_90deg,#dc2626_140deg,#ef4444_180deg,transparent_230deg,transparent_360deg)]"
              />

              {/* CARD CONTENT */}
              <div className="relative z-10 h-full rounded-2xl bg-black/90 backdrop-blur-xl p-6 overflow-hidden border border-white/10 transition-all duration-300 group-hover:shadow-[0_0_35px_rgba(249,115,22,0.35)]">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-red-500/15 via-red-500/10 to-transparent" />

                <h4 className="text-xl font-semibold mb-3 relative z-10 text-white">
                  {item.title}
                </h4>

                <p className="text-gray-400 text-sm relative z-10">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </section>


      <section className="px-[3rem] py-[7rem] bg-black py-20 text-white">
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-6xl font-bold tracking-widest">
            BEFORE / AFTER
          </h2>
          <p className="text-gray-400 mt-3 text-md">
            Drag to see the transformation
          </p>
        </div>

        <div
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={(e) => handleMove(e.clientX)}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
          className="relative w-full max-w-6xl mx-auto h-[400px] md:h-[500px] overflow-hidden rounded-2xl cursor-ew-resize select-none"

        >
          {/* AFTER IMAGE */}
          <img
            src="/images/After.png"
            draggable="false"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"

          />

          {/* SHINE EFFECT */}
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />

          {/* BEFORE IMAGE (CLIPPED) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${position}%` }}
          >
            <img
              src="/images/Before.png"
              draggable="false"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"

            />
          </div>

          {/* SLIDER LINE */}
          <motion.div
            animate={{ left: `${position}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="absolute top-0 bottom-0 w-[2px] bg-white"
          />

          {/* DRAG HANDLE */}
          <motion.div
            animate={{ left: `${position}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            whileHover={{ boxShadow: "0 0 30px rgba(255,255,255,0.6)" }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
          >
            <div className="w-1 h-5 bg-black"></div>
          </motion.div>
        </div>
      </section>

      <section ref={ref} className="relative bg-black text-white py-[7rem] px-[3rem]">

        {/* 🔥 HEADING */}
        <div className="max-w-6xl mx-auto text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-6xl font-black tracking-widest uppercase"
          >
            Our Services
          </motion.h2>


          {/* Optional subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-gray-400 mt-6 text-md"
          >
            Premium detailing solutions designed to protect, enhance, and preserve your vehicle.
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto space-y-32 px-6">
          {services.map((item, i) => {
            const isReverse = i % 2 !== 0;

            return (
              <motion.div
                key={i}
                className="grid md:grid-cols-2 gap-12 items-center"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                {/* CONTENT */}
                <motion.div
                  className={isReverse ? "md:order-2" : "md:order-1"}
                  initial={{ opacity: 0, x: isReverse ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  <div className="w-20 h-[2px] bg-white"></div>
                </motion.div>

                {/* MEDIA */}
                <motion.div
                  className={`relative ${isReverse ? "md:order-1" : "md:order-2"}`}
                  initial={{ opacity: 0, x: isReverse ? -60 : 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <video
                    src={item.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="rounded-2xl w-full h-[280px] object-cover"
                  />

                  <motion.img
                    src={item.image}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className={`absolute -bottom-6 ${isReverse ? "-left-6" : "-right-6"} w-32 h-24 object-cover rounded-xl border border-white/20 shadow-lg`}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="relative bg-black text-white py-[7rem] p-[3rem] overflow-hidden">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-6xl font-bold tracking-widest">
            WHY CHOOSE US
          </h2>
          <p className="text-gray-400 mt-4 text-md">
            Premium care, advanced protection, and trusted detailing expertise.
          </p>
        </div>

        {/* DESKTOP 3D */}
        <motion.div
          initial="rest"
          whileHover="hover"
          className="relative hidden xl:block max-w-7xl mx-auto h-[680px]"
          style={{ perspective: "1400px" }}
        >
          {whyChoose.map((item, i) => {
            const positions = [
              { x: -460, y: -210, r: -8 },
              { x: -500, y: 10, r: -5 },
              { x: -450, y: 230, r: -10 },
              { x: 460, y: -210, r: 8 },
              { x: 500, y: 10, r: 5 },
              { x: 450, y: 230, r: 10 },
            ];

            const p = positions[i];

            return (
              <motion.div
                key={i}
                variants={{
                  rest: {
                    x: 0,
                    y: 0,
                    scale: 0.82,
                    opacity: 0.4,
                  },
                  hover: {
                    x: p.x,
                    y: p.y,
                    rotateY: i < 3 ? -16 : 16,
                    rotateZ: p.r,
                    scale: 1,
                    opacity: 1,
                  },
                }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 18,
                  delay: i * 0.05,
                }}
                className="absolute left-1/2 top-1/2 w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-red-500/40 bg-white/10 backdrop-blur-2xl p-6"
              >
                <div className="text-red-500 text-3xl mb-4">{item.icon}</div>
                <h3 className="text-red-500 font-bold text-xl mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}

          {/* CENTER CARD */}
          <motion.div
            className="absolute left-1/2 top-1/2 z-30 w-[410px] h-[560px] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border-2 border-red-600 bg-black overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black" />
            <div className="absolute left-6 right-6 top-24 bottom-16 bg-gradient-to-b from-zinc-700/40 to-black" />
            <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[58%] h-[210px] rounded-xl border-4 border-red-600" />

            <div className="absolute top-24 left-[26%] z-20">
              <p className="text-white text-lg">Get the</p>
              <h3 className="text-white text-3xl font-extrabold uppercase leading-[0.95]">
                Best Car <br /> Care
              </h3>
            </div>

            <motion.div
              animate={{ x: [-25, 25, -25], opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-[260px] left-0 right-0 h-20 bg-white/30 blur-2xl rounded-full"
            />

            <motion.img
              src="/images/car_hero.png"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-28 left-1/2 w-[115%] -translate-x-1/2"
            />
          </motion.div>
        </motion.div>

        {/* MOBILE + TABLET */}
        <div className="xl:hidden max-w-5xl mx-auto">
          <div className="flex justify-center mb-10">
            <div className="relative w-[300px] h-[460px] rounded-[2rem] border-2 border-red-600 bg-black overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black" />
              <div className="absolute left-6 right-6 top-24 bottom-16 bg-gradient-to-b from-zinc-700/40 to-black" />
              <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[58%] h-[193px] rounded-xl border-t-4 border-l-4 border-r-4 border-red-600 " />

              <div className="absolute top-24 left-[26%] z-20">
                <p className="text-white text-lg">Get the</p>
                <h3 className="text-white text-xl font-extrabold uppercase leading-[0.95]">
                  Best Car <br /> Care
                </h3>
              </div>

              <motion.div
                animate={{ x: [-25, 25, -25], opacity: [0.35, 0.75, 0.35] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-[260px] left-0 right-0 h-20 bg-white/30 blur-2xl rounded-full"
              />
              <motion.img
                src="/images/car_hero.png"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-20 left-1/2 w-[120%] -translate-x-1/2"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {whyChoose.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-3xl border border-red-500/30 bg-white/10 backdrop-blur-xl p-5"
              >
                <div className="text-red-500 text-2xl mb-3">{item.icon}</div>
                <h3 className="text-red-500 font-bold mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black text-white py-[7rem] px-[3rem] ">
        {/* TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-6xl font-bold tracking-widest">
            GALLERY
          </h2>
          <p className="text-gray-400 mt-3 text-md">
            Crafted Perfection
          </p>
        </div>

        {/* MASONRY GRID */}
        <div className="columns-1 md:columns-3 gap-4 max-w-6xl mx-auto space-y-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              layout
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden rounded-xl cursor-pointer break-inside-avoid"
              onClick={() => setActive(item)}
            >
              {/* IMAGE */}
              {item.type === "image" ? (
                <img
                  src={item.src}
                  className="w-full h-full object-cover transition duration-500 hover:scale-110"
                  draggable="false"
                />
              ) : (
                <video
                  src={item.src}
                  className="w-full h-full object-cover"
                  muted
                  loop
                  autoPlay
                />
              )}

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition duration-300"></div>
            </motion.div>
          ))}
        </div>

        {/* MODAL */}
        <AnimatePresence>
          {active && (
            <motion.div
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
            >
              <motion.div
                className="relative max-w-5xl w-full"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={(e) => e.stopPropagation()}
              >
                {active.type === "image" ? (
                  <img
                    src={active.src}
                    className="w-full max-h-[80vh] object-contain rounded-xl"
                  />
                ) : (
                  <video
                    src={active.src}
                    controls
                    autoPlay
                    className="w-full max-h-[80vh] rounded-xl"
                  />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="bg-[#050505] text-white px-[3rem] py-[7rem] overflow-hidden">

        {/* TITLE */}
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-6xl font-bold tracking-widest">
            BUILD YOUR CAR PROTECTION
          </h2>
          <div className="w-[50%] h-[2px] bg-red-600 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-3 md:gap-10 items-center">

          {/* LEFT - SERVICE LIST */}
          <div className="space-y-6">
            {service.map((s, i) => (
              <div
                key={i}
                onClick={() => setActived(i)}
                className={`cursor-pointer p-5 border transition duration-300 ${actived === i
                  ? "border-red-500 bg-white/5"
                  : "border-gray-700 hover:border-gray-400"
                  }`}
              >
                {s.name}
              </div>
            ))}
          </div>

          {/* CENTER - CAR + EFFECTS */}
          <div className="relative flex justify-center items-center h-[380px]">

            {/* CAR WRAPPER */}
            <motion.div whileHover={{ scale: 1.06 }}
              transition={{ type: "spring", stiffness: 120, damping: 12 }}
              className="relative">

              {/* BASE CAR */}
              <motion.img
                key={actived}
                src="/images/car_hero.png"
                alt="car"
                className="w-full relative z-10"
                initial={{ scale: 0.95, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              />

              {/* EFFECT LAYERS */}
              <AnimatePresence mode="wait">

                {/* 💧 WASH EFFECT */}
                {service[actived].effect === "wash" && (
                  <motion.div
                    key="wash"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.25 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-20 bg-[radial-gradient(circle,_rgba(100,150,255,0.5),_transparent_100%)] blur-xl"
                  />
                )}

                {/* ✨ GLOSS EFFECT (ON CAR ONLY) */}
                {service[actived].effect === "gloss" && (
                  <motion.div
                    initial={{ x: "0%" }}
                    animate={{ x: "0%" }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(0deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
                      mixBlendMode: "screen",
                    }}
                  />
                )}

                {/* 🛡️ PPF EFFECT (UNIQUE FILM APPLICATION) */}
                {service[actived].effect === "ppf" && (
                  <>
                    {/* Film Layer */}
                    <motion.div
                      key="ppf-layer"
                      initial={{ clipPath: "inset(0 100% 0 0)" }}
                      animate={{ clipPath: "inset(0 0% 0 0)" }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1 }}
                      className="absolute inset-0 z-20 bg-white/10 backdrop-blur-[0px]"
                    />

                    {/* Subtle Border Highlight */}
                    <div className="absolute inset-0 z-30 border border-white/20 rounded-md" />
                  </>
                )}

              </AnimatePresence>
            </motion.div>
          </div>


          {/* RIGHT - DETAILS */}
          <AnimatePresence mode="wait">
            <motion.div
              key={actived}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="bg-[#111] p-8 border border-gray-700"
            >
              <h3 className="text-xl lg:text-2xl font-bold">
                {service[actived].name}
              </h3>

              <p className="text-sm lg:text-xl text-gray-400 mt-4 leading-relaxed">
                {service[actived].desc}
              </p>

              <div className="mt-6 text-2xl text-red-500 font-bold">
                {service[actived].price}
              </div>

              {/* CTA */}
              <button className="mt-6 px-6 py-3 border border-red-500 hover:bg-red-500 transition">
                Book Now
              </button>
            </motion.div>
          </AnimatePresence>

        </div>

      </section>

      <section className="bg-black text-white py-[7rem] px-[3rem]">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-6xl font-bold">
            CUSTOMER TESTIMONIALS
          </h2>
          <div className="w-[50%] h-[2px] bg-red-500 mx-auto mt-4"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleItems.map((item, i) => (
            <div
              key={i}
              className="bg-zinc-900 rounded-2xl p-6 shadow-lg hover:shadow-red-500/30 transition duration-300 flex flex-col justify-between"
            >
              {/* Top */}
              <div>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-400 mb-2">{item.car}</p>

                <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">
                  {item.service}
                </span>

                {/* Review */}
                <p className="text-sm text-gray-300 mt-4 leading-relaxed">
                  {item.review}
                </p>
              </div>

              {/* Bottom */}
              <div className="mt-6">
                <div className="flex gap-1">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <span key={idx} className="text-yellow-400">★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DOT NAVIGATION */}
        <div className="flex justify-center mt-10 gap-3">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${current === index
                ? "bg-red-500 w-5"
                : "bg-gray-500 hover:bg-gray-300"
                }`}
            />
          ))}
        </div>
      </section>

      <section className="relative bg-[#050505] text-white px-[3rem] py-[7rem] overflow-hidden">
        <div className="relative z-10 text-center lg:mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-widest leading-tight">
            BUILD YOUR CAR PROTECTION
          </h2>
          <div className="w-[70%] sm:w-[50%] h-[2px] bg-red-600 mx-auto mt-4"></div>
        </div>

        {/* <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16 items-center">
          <div className="relative h-[280px] sm:h-[380px] md:h-[460px] lg:h-[520px] flex items-center justify-center overflow-hidden">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative z-20 w-full flex justify-center"
            >
              <img
                src="/images/car_hero.png"
                alt="car"
                className="w-full max-w-[320px] sm:max-w-[460px] md:max-w-[560px] lg:max-w-[620px] drop-shadow-[0_0_45px_rgba(220,38,38,0.35)]"
              />
            </motion.div>

            <div className="absolute w-[220px] h-[220px] sm:w-[360px] sm:h-[360px] md:w-[440px] md:h-[440px] lg:w-[520px] lg:h-[520px] rounded-full border border-white/10" />

            <div className="absolute w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[380px] md:h-[380px] lg:w-[420px] lg:h-[420px] rounded-full border border-red-500/20" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute w-[220px] h-[220px] sm:w-[360px] sm:h-[360px] md:w-[440px] md:h-[440px] lg:w-[520px] lg:h-[520px] rounded-full border-t border-red-500/70"
            />
          </div>

          <div className="space-y-4 sm:space-y-5 lg:space-y-6">
            {service.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ x: -8, scale: 1.01 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-4 sm:p-5 lg:p-6"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative z-10 flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
                  <div className="min-w-12 h-12 sm:min-w-14 sm:h-14 rounded-full border border-red-500 flex items-center justify-center text-red-500 font-bold text-sm sm:text-base">
                    0{i + 1}
                  </div>

                  <div className="w-full">
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-bold group-hover:text-red-500 transition">
                      {s.name}
                    </h3>

                    <p className="text-gray-400 mt-1 text-sm sm:text-base leading-relaxed">
                      Warranty : {s.year}
                    </p>

                    <p className="text-gray-400 mt-1 text-sm sm:text-base leading-relaxed">
                      Services : {s.services}
                    </p>

                    <p className="text-gray-400 mt-1 text-sm sm:text-base leading-relaxed">
                      Description : {s.desc}
                    </p>

                    <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <span className="text-2xl sm:text-3xl font-bold text-red-500">
                        {s.price}
                      </span>

                      <button className="w-full sm:w-auto px-5 py-2.5 border border-red-500 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition text-sm">
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div> */}

        <div className="relative z-10">

          {/* ROW 1 - CAR */}
          <div className="relative h-[280px] sm:h-[380px] md:h-[400px] lg:h-[380px] flex items-center justify-center overflow-hidden mb-4 sm:mb-8">

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative z-20 w-full flex justify-center"
            >
              <img
                src="/images/car_hero.png"
                alt="car"
                className="w-full max-w-[220px] sm:max-w-[260px] md:max-w-[360px] lg:max-w-[380px] drop-shadow-[0_0_45px_rgba(220,38,38,0.35)]"
              />
            </motion.div>

            {/* Rings */}
            <div className="absolute w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[360px] md:h-[360px] lg:w-[380px] lg:h-[380px] rounded-full border border-white/10" />

            <div className="absolute w-[160px] h-[160px] sm:w-[260px] sm:h-[260px] md:w-[300px] md:h-[300px] lg:w-[320px] lg:h-[330px] rounded-full border border-red-500/20" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[360px] md:h-[360px] lg:w-[380px] lg:h-[380px] rounded-full border-t border-red-500/70"
            />
          </div>

          {/* ROW 2 - SERVICES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {service.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 lg:p-6"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

                {/* Number */}
                <div className="absolute top-4 right-4 text-5xl font-black text-white/5 group-hover:text-red-500/20 transition">
                  0{i + 1}
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl lg:text-2xl font-bold group-hover:text-red-500 transition">
                    {s.name}
                  </h3>

                  <p className="text-gray-400 mt-3 text-sm">
                    Warranty : {s.year}
                  </p>

                  <p className="text-gray-400 mt-1 text-sm">
                    Services : {s.services}
                  </p>

                  <p className="text-gray-400 mt-2 text-sm leading-relaxed">
                    {s.desc}
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <span className="text-2xl font-bold text-red-500">
                      {s.price}
                    </span>

                    <button className="w-full sm:w-auto px-5 py-2 border border-red-500 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition text-sm">
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <footer className="relative bg-black text-white overflow-hidden px-[3rem] pt-[7rem] pb-[2rem] ">
        {/* BACKGROUND IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-95"
          style={{
            backgroundImage: "url('/images/footer.jpeg')",
          }}
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black" />

        {/* RED TOP SEPARATION */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-red-600 to-transparent" />

        {/* GRID TEXTURE */}
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[size:70px_70px]" />

        {/* RED GLOW */}
        {/* <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-red-600/25 blur-[140px]" /> */}
        {/* <div className="absolute bottom-0 left-0 w-full h-[180px] bg-gradient-to-t from-red-950/40 to-transparent" /> */}


        <div className="relative z-10 max-w-7xl mx-auto">
          {/* CTA */}
          <div className="text-center mb-20">
            <p className="text-red-500 text-xs sm:text-sm tracking-[0.35em] mb-4">
              PREMIUM CAR CARE STUDIO
            </p>

            <h2 className="text-3xl lg:text-6xl font-black uppercase leading-tight">
              Protect Your Car <br className="hidden sm:block" />
              With Precision
            </h2>

            <p className="text-gray-400 mt-5 text-lg">
              Ceramic coating, graphene protection, PPF, detailing and complete car care solutions.
            </p>

            <button className="mt-8 px-9 py-3 rounded-full bg-red-600 text-white hover:bg-red-700 transition shadow-[0_0_35px_rgba(220,38,38,0.45)]">
              Book Appointment
            </button>
          </div>

          {/* ONE FOOTER BODY */}
          <div className="relative py-14">
            {/* subtle center line */}
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-600/70 to-transparent" />
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-600/70 to-transparent" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
              {/* BRAND */}
              <div className="lg:col-span-2">
                <h3 className="text-4xl font-black tracking-widest">
                  CARLAB
                </h3>

                <div className="mt-4 h-[2px] w-20 bg-red-600" />

                <p className="text-gray-400 mt-6 leading-relaxed max-w-md">
                  Gujarat’s premium car care specialist delivering detailing,
                  coating, protection and restoration services with precision.
                </p>

                <div className="mt-8 flex gap-4">
                  {socialLinks.map((item, i) => (
                    <a
                      key={i}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <motion.div
                        whileHover={{ y: -6, scale: 1.15 }}
                        className="h-11 w-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-lg text-gray-300 hover:text-white hover:border-red-600 hover:bg-red-600 transition cursor-pointer"
                      >
                        {item.icon}
                      </motion.div>
                    </a>
                  ))}
                </div>
              </div>

              {/* PAGES */}
              <div>
                <h4 className="text-red-500 font-bold mb-5">Pages</h4>


                <ul className="space-y-3 text-gray-400">
                  {pages.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.path}
                        className="hover:text-red-500 transition cursor-pointer"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* SERVICES */}
              <div>
                <h4 className="text-red-500 font-bold mb-5">Services</h4>
                <ul className="space-y-3 text-gray-400">
                  {[
                    "Pre-Coating Wash",
                    "Ceramic Coating",
                    "Graphene Coating",
                    "PPF Protection"
                  ].map((item) => (
                    <li key={item}>
                      <a className="hover:text-red-500 transition cursor-pointer">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CONTACT + LEGAL */}
              <div>
                <h4 className="text-red-500 font-bold mb-5">Contact</h4>
                <ul className="space-y-3 text-gray-400 text-sm mb-8">
                  <li>+91 9909999135</li>
                  <li>sales.creativemotors@gmail.com</li>
                  <li>Ahmedabad & Rajkot</li>
                </ul>

                <h4 className="text-red-500 font-bold mb-5">Policies</h4>
                <ul className="space-y-3 text-gray-400 text-sm">
                  {[
                    "Terms & Conditions",
                    "Privacy Policy",
                  ].map((item) => (
                    <li key={item}>
                      <a className="hover:text-red-500 transition cursor-pointer">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="mt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} CARLAB. All Rights Reserved.</p>
            <p className="text-gray-600">Crafted for premium car protection.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
