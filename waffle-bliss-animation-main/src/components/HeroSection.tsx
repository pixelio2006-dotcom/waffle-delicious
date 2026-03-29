import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImg from "@/assets/hero-waffle.jpg";
import floatingWaffle from "@/assets/floating-waffle.png";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const headingWords = "Indulge in the Art of Waffles".split(" ");

  return (
    <section id="hero" ref={ref} className="relative h-screen overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxury waffles with berries and caramel"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </motion.div>

      {/* Floating waffles */}
      <img
        src={floatingWaffle}
        alt=""
        className="absolute top-[15%] left-[5%] w-20 md:w-32 opacity-40 animate-float pointer-events-none"
        loading="lazy"
        width={512}
        height={512}
      />
      <img
        src={floatingWaffle}
        alt=""
        className="absolute top-[30%] right-[8%] w-16 md:w-24 opacity-30 animate-float-slow pointer-events-none"
        loading="lazy"
        width={512}
        height={512}
      />
      <img
        src={floatingWaffle}
        alt=""
        className="absolute bottom-[25%] left-[60%] w-14 md:w-20 opacity-20 animate-float pointer-events-none"
        style={{ animationDelay: "2s" }}
        loading="lazy"
        width={512}
        height={512}
      />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6"
      >
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
          {headingWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: "easeOut" }}
              className="inline-block mr-3 md:mr-5 text-gradient-gold"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="font-body text-lg md:text-xl text-foreground/70 max-w-xl mb-10 tracking-wide"
        >
          Crafted Fresh. Served Warm. Loved Forever.
        </motion.p>

        <motion.a
          href="#menu"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsla(36,60%,52%,0.4)" }}
          whileTap={{ scale: 0.97 }}
          className="inline-block px-8 py-4 rounded-full bg-primary text-primary-foreground font-body font-semibold text-sm uppercase tracking-widest transition-colors"
        >
          Explore Menu
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
