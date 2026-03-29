import { motion } from "framer-motion";
import { Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#hero" className="font-display text-xl font-bold text-gradient-gold">
          Waffle Delicious
        </a>

        <p className="font-body text-xs text-muted-foreground">
          © {new Date().getFullYear()} Waffle Delicious. All rights reserved.
        </p>

        <div className="flex gap-4">
          {[Instagram, Facebook].map((Icon, i) => (
            <motion.a
              key={i}
              href="#"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground/60 hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <Icon className="w-4 h-4" />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
