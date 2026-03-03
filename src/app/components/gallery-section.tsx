import { useState } from "react";
import img161 from "@/assets/38ecd4e0b786978ff2bfebc1b7cf00304a77144f.png";
import img151 from "@/assets/b735b89a8d01442a02493144dfed0089a37c2657.png";
import img141 from "@/assets/e4fc20acb56d61d90fd6c54e8eb8dfd3e0692ae9.png";
import img131 from "@/assets/df13ae8b00e18b125a084ed897a7034dca28d362.png";
import img121 from "@/assets/08e37a9f4eb29c96f22cafb1fce05e41dc0fb74b.png";
import img111 from "@/assets/f4f78f438df2ae4b64ee68dafca223660281bd8d.png";
import img101 from "@/assets/d7d7c271b8b51482f2238c0b57361524b8a00bb7.png";
import img91 from "@/assets/ff2189e0cef0009340730e0225be79aa07cfdb58.png";
import img81 from "@/assets/c986e27d375af3ec170505a173a5418005d3f281.png";
import img71 from "@/assets/986aa2e7eb6a031b9e365cad741de6236a87d8e7.png";
import img61 from "@/assets/f1af3d9fcc8d622c6896c1c1bce442b847b05c83.png";
import img51 from "@/assets/c1900a566a41a905e7e786053dfa1ac4e367a012.png";
import img41 from "@/assets/df9229822bb5e10f3afde94c329621842354e48c.png";
import img31 from "@/assets/ca6233f187ce192712fe4bc6334434f4cc3dde16.png";
import img21 from "@/assets/df80702fd5ee64173267cb285342f91265459042.png";
import img17 from "@/assets/94468ade4424fdac78c7847aa0e81e8d92c144b5.png";

interface GalleryImage {
  src: string;
  alt: string;
  rotation: number;
}

// Split images into three rows for better layout
const row1: GalleryImage[] = [
  { src: img161, alt: "Enchanted forest pathway", rotation: -2 },
  { src: img151, alt: "Elegant pink interior", rotation: 3 },
  { src: img141, alt: "Luxury purple bedroom", rotation: -1 },
  { src: img131, alt: "Blue cave ambiance", rotation: 2 },
  { src: img121, alt: "Golden skincare essence", rotation: -3 },
  { src: img111, alt: "Luxury nail art", rotation: 1 },
  { src: img51, alt: "Enchanted rose", rotation: 2 },
  { src: img41, alt: "Pink floral luxury table", rotation: -1 },
];

const row2: GalleryImage[] = [
  { src: img101, alt: "Romantic floral bath", rotation: -2 },
  { src: img91, alt: "Golden hour window", rotation: 1 },
  { src: img81, alt: "Dreamy turquoise interior", rotation: -1 },
  { src: img71, alt: "Luxury perfume collection", rotation: 3 },
  { src: img61, alt: "Gold and velvet details", rotation: -2 },
  { src: img31, alt: "Spa sanctuary", rotation: 3 },
  { src: img21, alt: "Garden lantern oasis", rotation: -2 },
  { src: img17, alt: "Moroccan bath retreat", rotation: 1 },
];

export function GallerySection() {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f5f3f0] via-[#faf8f6] to-[#f5f3f0] py-8 sm:py-12 md:py-16">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#d4a574] blur-3xl" />
        <div className="absolute bottom-40 right-20 w-40 h-40 sm:w-60 sm:h-60 rounded-full bg-[#d4a574] blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="text-center mb-6 sm:mb-8 md:mb-10 px-4">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#2d2d2d] mb-2 sm:mb-3">
            Gallery of Radiance
          </h2>
          <p className="text-[#8b7355] text-sm sm:text-base md:text-lg font-light italic max-w-2xl mx-auto">
            Discover the beauty that inspires us every day
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6 md:space-y-8">
          <div className="relative overflow-hidden">
            <div className="flex gap-4 sm:gap-6 md:gap-8 animate-scroll-right">
              {[...row1, ...row1].map((image, index) => (
                <div
                  key={`row1-${index}`}
                  className="flex-shrink-0 w-[180px] h-[225px] sm:w-[220px] sm:h-[275px] md:w-[260px] md:h-[320px] relative cursor-pointer transition-all duration-500 group"
                  style={{
                    transform: `rotate(${image.rotation}deg)`,
                    filter: hoveredIndex === `row1-${index}`
                      ? "drop-shadow(0 0 25px rgba(212, 165, 116, 0.7)) drop-shadow(0 0 40px rgba(212, 165, 116, 0.5))"
                      : "none",
                  }}
                  onMouseEnter={() => setHoveredIndex(`row1-${index}`)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Glitter particles behind card */}
                  <div className="absolute -inset-4 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-0.5 h-0.5 rounded-full bg-[#d4a574] opacity-60 animate-glitter-1" 
                         style={{ boxShadow: '0 0 4px 2px rgba(212, 165, 116, 0.6), 0 0 8px 4px rgba(212, 165, 116, 0.3)' }} />
                    <div className="absolute top-1/4 right-1/4 w-0.5 h-0.5 rounded-full bg-[#e8c89f] opacity-50 animate-glitter-2" 
                         style={{ boxShadow: '0 0 5px 2px rgba(232, 200, 159, 0.5), 0 0 10px 5px rgba(232, 200, 159, 0.2)' }} />
                    <div className="absolute bottom-1/3 left-1/3 w-0.5 h-0.5 rounded-full bg-[#d4a574] opacity-70 animate-glitter-3" 
                         style={{ boxShadow: '0 0 4px 2px rgba(212, 165, 116, 0.7), 0 0 8px 4px rgba(212, 165, 116, 0.4)' }} />
                    <div className="absolute bottom-0 right-1/3 w-0.5 h-0.5 rounded-full bg-[#c9a26c] opacity-40 animate-glitter-4" 
                         style={{ boxShadow: '0 0 3px 2px rgba(201, 162, 108, 0.4), 0 0 6px 3px rgba(201, 162, 108, 0.2)' }} />
                    <div className="absolute top-1/2 left-0 w-0.5 h-0.5 rounded-full bg-[#d4a574] opacity-50 animate-glitter-5" 
                         style={{ boxShadow: '0 0 5px 3px rgba(212, 165, 116, 0.5), 0 0 10px 5px rgba(212, 165, 116, 0.3)' }} />
                  </div>
                  
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover rounded-sm relative z-10"
                  />
                  {/* Soft blur overlay */}
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-[0.5px] rounded-sm pointer-events-none z-20" />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 - Right to Left */}
          <div className="relative overflow-hidden">
            <div className="flex gap-4 sm:gap-6 md:gap-8 animate-scroll-left">
              {[...row2, ...row2].map((image, index) => (
                <div
                  key={`row2-${index}`}
                  className="flex-shrink-0 w-[180px] h-[225px] sm:w-[220px] sm:h-[275px] md:w-[260px] md:h-[320px] relative cursor-pointer transition-all duration-500 group"
                  style={{
                    transform: `rotate(${image.rotation}deg)`,
                    filter: hoveredIndex === `row2-${index}`
                      ? "drop-shadow(0 0 25px rgba(212, 165, 116, 0.7)) drop-shadow(0 0 40px rgba(212, 165, 116, 0.5))"
                      : "none",
                  }}
                  onMouseEnter={() => setHoveredIndex(`row2-${index}`)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Glitter particles behind card */}
                  <div className="absolute -inset-4 pointer-events-none">
                    <div className="absolute top-1/4 left-1/3 w-0.5 h-0.5 rounded-full bg-[#d4a574] opacity-60 animate-glitter-2" 
                         style={{ boxShadow: '0 0 4px 2px rgba(212, 165, 116, 0.6), 0 0 8px 4px rgba(212, 165, 116, 0.3)' }} />
                    <div className="absolute top-0 right-1/4 w-0.5 h-0.5 rounded-full bg-[#e8c89f] opacity-50 animate-glitter-4" 
                         style={{ boxShadow: '0 0 5px 2px rgba(232, 200, 159, 0.5), 0 0 10px 5px rgba(232, 200, 159, 0.2)' }} />
                    <div className="absolute bottom-1/4 left-1/4 w-0.5 h-0.5 rounded-full bg-[#d4a574] opacity-70 animate-glitter-1" 
                         style={{ boxShadow: '0 0 4px 2px rgba(212, 165, 116, 0.7), 0 0 8px 4px rgba(212, 165, 116, 0.4)' }} />
                    <div className="absolute bottom-1/3 right-1/2 w-0.5 h-0.5 rounded-full bg-[#c9a26c] opacity-40 animate-glitter-5" 
                         style={{ boxShadow: '0 0 3px 2px rgba(201, 162, 108, 0.4), 0 0 6px 3px rgba(201, 162, 108, 0.2)' }} />
                    <div className="absolute top-1/3 right-0 w-0.5 h-0.5 rounded-full bg-[#d4a574] opacity-50 animate-glitter-3" 
                         style={{ boxShadow: '0 0 5px 3px rgba(212, 165, 116, 0.5), 0 0 10px 5px rgba(212, 165, 116, 0.3)' }} />
                  </div>
                  
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover rounded-sm relative z-10"
                  />
                  {/* Soft blur overlay */}
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-[0.5px] rounded-sm pointer-events-none z-20" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll-right {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-left {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-right {
          animation: scroll-right 60s linear infinite;
        }

        .animate-scroll-left {
          animation: scroll-left 60s linear infinite;
        }

        .animate-scroll-right:hover,
        .animate-scroll-left:hover {
          animation-play-state: paused;
        }

        @keyframes glitter-1 {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
          100% {
            transform: translateY(0);
          }
        }

        @keyframes glitter-2 {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
          100% {
            transform: translateY(0);
          }
        }

        @keyframes glitter-3 {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
          100% {
            transform: translateY(0);
          }
        }

        @keyframes glitter-4 {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-2px);
          }
          100% {
            transform: translateY(0);
          }
        }

        @keyframes glitter-5 {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
          100% {
            transform: translateY(0);
          }
        }

        .animate-glitter-1 {
          animation: glitter-1 2s infinite;
        }

        .animate-glitter-2 {
          animation: glitter-2 2s infinite;
        }

        .animate-glitter-3 {
          animation: glitter-3 2s infinite;
        }

        .animate-glitter-4 {
          animation: glitter-4 2s infinite;
        }

        .animate-glitter-5 {
          animation: glitter-5 2s infinite;
        }
      `}</style>
    </section>
  );
}