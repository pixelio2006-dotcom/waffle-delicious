import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import waffleChocolate from "@/assets/waffle-chocolate.jpg";
import waffleFruit from "@/assets/waffle-fruit.jpg";
import waffleSpecial from "@/assets/waffle-special.jpg";
import heroWaffle from "@/assets/hero-waffle.jpg";

type Category = "All" | "Chocolate" | "Fruit" | "Special";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  category: Category;
}

const menuItems: MenuItem[] = [
  { name: "Dark Chocolate Drizzle", description: "Rich Belgian chocolate with fresh strawberry slices", price: "$12.99", image: waffleChocolate, category: "Chocolate" },
  { name: "Berry Bliss", description: "Mixed berries, whipped cream & powdered sugar", price: "$11.49", image: waffleFruit, category: "Fruit" },
  { name: "Caramel Banana", description: "Caramelized banana with butterscotch sauce", price: "$13.99", image: waffleSpecial, category: "Special" },
  { name: "Classic Golden", description: "Our signature waffle with maple syrup & butter", price: "$9.99", image: heroWaffle, category: "Special" },
  { name: "Nutella Dream", description: "Generous Nutella spread with hazelnut crumble", price: "$12.49", image: waffleChocolate, category: "Chocolate" },
  { name: "Tropical Mango", description: "Fresh mango, passion fruit coulis & coconut flakes", price: "$13.49", image: waffleFruit, category: "Fruit" },
];

const categories: Category[] = ["All", "Chocolate", "Fruit", "Special"];

const MenuSection = () => {
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="py-24 px-6">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl md:text-5xl font-bold text-center mb-4 text-gradient-gold"
        >
          Our Menu
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="font-body text-muted-foreground text-center mb-12 max-w-md mx-auto"
        >
          Each waffle is made to order with premium ingredients
        </motion.p>

        {/* Filters */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-full font-body text-sm uppercase tracking-wider transition-all duration-300 ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
              >
                <div className="overflow-hidden h-48">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display text-lg font-semibold text-foreground">{item.name}</h3>
                    <span className="font-display text-lg font-bold text-primary">{item.price}</span>
                  </div>
                  <p className="font-body text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
