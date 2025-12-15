import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { heroes } from "../data/heroesData";
import HeroCarousel from "./HeroCarousel";

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const activeHero = heroes[activeIndex];

  return (
    <section className="relative w-full min-h-screen md:h-screen overflow-hidden bg-white flex flex-col items-center">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 h-full relative z-10 pointer-events-none">
        {/* Left Side: Text Content */}
        <div
          className="flex flex-col justify-start h-full z-20 pointer-events-auto max-w-xl transition-all duration-300"
          style={{ paddingTop: window.innerWidth < 768 ? "120px" : "200px" }}
        >
          <motion.h1
            className="text-4xl md:text-[64px] font-bold tracking-tighter text-black leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Supper Heroes
          </motion.h1>

          {/* Dynamic Quotes */}
          <div className="h-auto md:h-[114px] w-full md:w-[675px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHero.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
                className="mt-6 md:mt-[75px]"
              >
                <div className="mb-4 md:mb-18.75">
                  <h3 className="text-xl md:text-3xl lg:text-4xl font-bold leading-tight">
                    "{activeHero.quote1}
                     {activeHero.quote2 }
                    {activeHero.quote2 && <span>{activeHero.quote2}"</span>}
                    {!activeHero.quote2 && '"'}
                  </h3>
                </div>

                <p className="text-lg md:text-[32px] font-bold leading-relaxed w-full md:w-148 h-auto md:h-20 text-gray-700 md:text-inherit">
                  " {activeHero.description}"
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Carousel Layer - Independent of Grid but reacts to state */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <HeroCarousel heroes={heroes} activeIndex={activeIndex} />
      </div>
    </section>
  );
};

export default Hero;
