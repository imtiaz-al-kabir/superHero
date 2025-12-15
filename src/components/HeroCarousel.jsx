import React from 'react';
import { motion } from 'framer-motion';

const HeroCarousel = ({ heroes, activeIndex }) => {
  const [config, setConfig] = React.useState({
    radius: 622.135,
    theta: 40,
    rightOffset: -0.7,
    bottomOffset: -0.9,
    itemScaleActive: 1.5,
    itemScaleInactive: 1.25,
    offsetAngle: 230
  });

  React.useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        // Mobile
        setConfig({
          radius: 300,
          theta: 50,
          rightOffset: -0.6,
          bottomOffset: -0.5,
          itemScaleActive: 1.2,
          itemScaleInactive: 0.9,
          offsetAngle: 230
        });
      } else if (width < 1024) {
        // Tablet
        setConfig({
          radius: 450,
          theta: 45,
          rightOffset: -0.6,
          bottomOffset: -0.7,
          itemScaleActive: 1.3,
          itemScaleInactive: 1.0,
          offsetAngle: 230
        });
      } else {
        // Desktop
        setConfig({
          radius: 622.135,
          theta: 40,
          rightOffset: -0.7,
          bottomOffset: -0.9,
          itemScaleActive: 1.5,
          itemScaleInactive: 1.25,
          offsetAngle: 230
        });
      }
    };

    handleResize(); 
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { radius, theta, rightOffset, bottomOffset, itemScaleActive, itemScaleInactive, offsetAngle } = config;

  
  const transitionSpec = {
    type: "spring",
    stiffness: 50,
    damping: 20
  };

  return (
    <div className="relative w-full h-full overflow-hidden pointer-events-none">

   
      <div
        className="absolute bg-[#e5e5e5] rounded-full transition-all duration-500 ease-out"
        style={{
          width: radius * 2,
          height: radius * 2,
          right: radius * rightOffset,
          bottom: radius * bottomOffset,
         
        }}
      />

      {/* 2. Rotating Container for Values */}
      <motion.div
        className="absolute transition-all duration-500 ease-out"
        style={{
          width: radius * 1.5,
          height: radius * 2.2,
          right: radius * rightOffset,
          bottom: radius * bottomOffset,
          transformOrigin: 'center',
        }}
        animate={{
          rotate: activeIndex * -theta
        }}
        transition={transitionSpec}
      >
        {heroes.map((hero, index) => {
          
          const angle = (index * theta) + offsetAngle;

          const isActive = index === activeIndex;

          return (
            <div
              key={hero.id}
              className="absolute top-1/2 left-1/2"
              style={{
                width: '400px', 
                height: '500px',
                marginLeft: '-200px',
                marginTop: '-250px',
                
                transform: `rotate(${angle}deg) translate(${radius}px)`
              }}
            >
           
              <motion.div
                className="w-full h-full flex items-end justify-center"
                animate={{
                  rotate: (activeIndex * theta) - angle
                }}
                transition={transitionSpec}
              >
                <img
                  src={hero.image}
                  alt={hero.name}
                  className={`object-contain transition-all duration-500 drop-shadow-2xl saturate-100 opacity-100`}
                  style={{
                    maxHeight: '100%',
                    transform: `scale(${isActive ? itemScaleActive : itemScaleInactive})`
                  }}
                />
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default HeroCarousel;
