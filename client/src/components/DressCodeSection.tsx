import { motion } from 'framer-motion';

const DressCodeSection = () => {
  const dressCodeColors = [
    { name: 'Sage Green', color: '#5b634c', hex: '#5b634c' },
    { name: 'Dark Brown', color: '#634938', hex: '#634938' },
    { name: 'Tan', color: '#ac896d', hex: '#ac896d' },
    { name: 'Golden Tan', color: '#d5aa7b', hex: '#d5aa7b' },
    { name: 'Champagne', color: '#fbddc1', hex: '#fbddc1' }
  ];

  return (
    <motion.section 
      id="dresscode" 
      className="section-pastel-blue bg-white relative overflow-hidden py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 7.5 }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 border border-primary/30 rounded-full"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 border border-primary/30 rounded-full"></div>
      </div>
      <div className="max-w-6xl mx-auto relative z-10 px-4">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16 relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 7.8 }}
        >
          <h2 className="font-display font-light italic mb-8 text-[48px] text-[#5f624b]" data-testid="text-dresscode-title">
            Attire Guide
          </h2>
        </motion.div>

        {/* Guest Section */}
        <div className="max-w-3xl mx-auto">
          <motion.div 
            className="group"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 8.4 }}
          >
            <div className="bg-white shadow-teal border border-primary/20 rounded-xl p-8 hover-elegant transition-all duration-500 relative flex flex-col">
              <div className="text-center flex-1">
                <div className="mb-10 relative">
                  <div className="absolute inset-0 bg-gradient-to-l from-primary/10 to-transparent rounded-2xl"></div>
                  <h3 className="text-xl md:text-2xl font-display font-medium text-foreground mb-8 relative z-10 uppercase tracking-widest">
                    Guests
                  </h3>
                  <div className="space-y-4 mb-8">
                    <div className="inline-block px-4 py-2 bg-primary/5 rounded-full border border-primary/10">
                      <p className="text-sm font-semibold text-primary uppercase tracking-wider">Semi-Formal Attire</p>
                    </div>
                    <div className="text-sm text-foreground/80 space-y-1">
                      <p>We request our guests to dress in semi-formal attire within our color palette.</p>
                    </div>
                  </div>
                  <motion.img 
                    src="https://res.cloudinary.com/db3limorz/image/upload/v1768028860/f188310d-eb9b-4454-a0c8-b130a4478108.png"
                    alt="Guests attire"
                    className="w-full max-w-[200px] mx-auto object-contain rounded-2xl shadow-lg"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 8.8 }}
                  />
                </div>
                
                {/* Color Palette for Guests */}
                <div className="mt-auto pt-8 border-t border-primary/20">
                  <p className="text-sm font-semibold text-foreground mb-6 uppercase tracking-widest">Color Motif</p>
                  <div className="flex justify-center flex-wrap gap-4">
                    {dressCodeColors.map((colorItem, index) => (
                      <div key={index} className="text-center">
                        <div 
                          className="w-16 h-16 rounded-xl border-2 border-border shadow-soft hover:scale-105 transition-transform duration-300"
                          style={{ backgroundColor: colorItem.color }}
                        ></div>
                        <p className="text-xs text-foreground mt-2 font-medium tracking-wide">{colorItem.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default DressCodeSection;
