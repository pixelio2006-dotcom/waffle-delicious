import { useRef, useState } from "react";
import { motion } from "framer-motion";
import waffleChocolate from "@/assets/waffle-chocolate.jpg";
import waffleFruit from "@/assets/waffle-fruit.jpg";
import waffleSpecial from "@/assets/waffle-special.jpg";
import heroWaffle from "@/assets/hero-waffle.jpg";
import aboutKitchen from "@/assets/about-kitchen.jpg";

const images = [waffleChocolate, waffleFruit, waffleSpecial, heroWaffle, aboutKitchen, waffleChocolate, waffleFruit, waffleSpecial];

const GallerySection = () => {
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="gallery" className="py-20 overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display text-3xl md:text-5xl font-bold text-center mb-12 text-gradient-gold"
      >
        Our Creations
      </motion.h2>

      <div
        ref={containerRef}
        className="marquee-fade"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex gap-4"
          style={{
            animation: "marquee 30s linear infinite",
            animationPlayState: paused ? "paused" : "running",
            width: "fit-content",
          }}
        >
          {[...images, ...images].map((img, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-64 h-44 md:w-80 md:h-56 rounded-lg overflow-hidden group"
            >
              <img
                src={img}
                alt="Waffle creation"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
