import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import bannerImg from "@/assets/parallax-banner.jpg";

const ParallaxBanner = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.08, 1.15]);

  return (
    <section ref={ref} className="relative h-[50vh] md:h-[60vh] overflow-hidden my-12">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={bannerImg}
          alt="Waffle spread"
          loading="lazy"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-background/60" />
      <div className="relative z-10 flex items-center justify-center h-full">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-3xl md:text-6xl lg:text-7xl font-bold text-center text-gradient-gold px-6"
        >
          Every Bite Tells a Story
        </motion.h2>
      </div>
    </section>
  );
};

export default ParallaxBanner;
