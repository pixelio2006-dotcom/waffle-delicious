import { motion } from "framer-motion";
import aboutImg from "@/assets/about-kitchen.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="rounded-2xl overflow-hidden"
        >
          <img
            src={aboutImg}
            alt="Chef crafting waffles in our kitchen"
            loading="lazy"
            width={800}
            height={1024}
            className="w-full h-[400px] md:h-[500px] object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 text-gradient-gold">
            Our Story
          </h2>
          <p className="font-body text-foreground/70 text-base md:text-lg leading-relaxed mb-6">
            At Waffle Delicious, every waffle is handcrafted to perfection using the finest ingredients sourced from local farms. Our passion for creating the perfect golden crisp exterior with a fluffy, warm interior drives everything we do.
          </p>
          <p className="font-body text-foreground/60 text-base leading-relaxed mb-8">
            Founded with a simple belief — that a waffle isn't just breakfast, it's an experience. From our signature Belgian batter to our artisan toppings, every element is thoughtfully curated to deliver pure joy in every bite.
          </p>
          <motion.div
            className="flex gap-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {[
              { num: "10K+", label: "Happy Customers" },
              { num: "25+", label: "Unique Flavors" },
              { num: "5★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl md:text-3xl font-bold text-primary">{stat.num}</div>
                <div className="font-body text-xs text-muted-foreground mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
