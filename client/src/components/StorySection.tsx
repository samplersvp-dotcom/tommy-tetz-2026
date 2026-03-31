import { motion } from 'framer-motion';
const storyCoupleImage = 'https://res.cloudinary.com/dtlvkkivb/image/upload/v1767503782/she_said_yes_obefqd.jpg';
import { Heart } from 'lucide-react';

const StorySection = () => {
  return (
    <motion.section 
      id="story" 
      className="bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 3.5 }}
      data-testid="section-story"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header Above Video */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 3.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-center text-primary mb-3" data-testid="text-story-title">
            10 YEARS OF MARRIAGE
          </h2>
          <p className="text-center text-sm sm:text-base text-foreground/60 italic mb-6">From childhood friends to a decade of wedded bliss</p>
          <div className="inline-block px-6 py-2 border-y border-primary/20">
            <p className="text-primary font-display text-lg md:text-xl italic">
              We invite you to witness our journey—please watch our love story below.
            </p>
          </div>
        </motion.div>

        {/* Full Width Video Header */}
        <div className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden bg-black aspect-video md:aspect-[21/9] mb-12">
          <video 
            controls 
            className="w-full h-full object-cover"
            data-testid="video-love-story"
          >
            <source src="https://res.cloudinary.com/dpr8vbbed/video/upload/v1768221716/IMG_2051_grltyp.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 4 }}
        >
          <div className="bg-gray-50 rounded-2xl p-8 lg:p-12 relative w-full">
            <div className="mb-6 flex justify-center">
              <Heart className="w-10 h-10 text-primary" />
            </div>

            <div className="space-y-8 text-base text-foreground/90 leading-relaxed max-w-2xl mx-auto" data-testid="text-story-content">
              <section className="text-center">
                <p className="text-2xl md:text-3xl font-display italic text-primary leading-snug">
                  "A decade of love, built on a lifetime of friendship."
                </p>
              </section>

              <section className="bg-primary/5 p-6 rounded-lg space-y-4 border-l-4 border-primary/20">
                <div className="space-y-2">
                  <p className="italic text-foreground/80">
                    “He has made everything beautiful in its time.”
                  </p>
                  <p className="text-sm font-semibold text-primary">— Ecclesiastes 3:11</p>
                </div>
                <div className="space-y-2">
                  <p className="italic text-foreground/80">
                    “And above all these put on love, which binds everything together in perfect harmony.”
                  </p>
                  <p className="text-sm font-semibold text-primary">— Colossians 3:14</p>
                </div>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default StorySection;
