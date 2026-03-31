import { motion } from 'framer-motion';
import { optimizeCloudinaryUrl } from '@/lib/cloudinaryOptimize';

const backgroundImage = 'https://res.cloudinary.com/dphjoqgvb/image/upload/v1774687152/photo_2026-03-28_16-29-45_eo2coc.jpg';

const qrCodes = [
  {
    url: optimizeCloudinaryUrl("https://res.cloudinary.com/db3limorz/image/upload/v1768026741/gcash_bdiyhv.jpg", { width: 400, quality: 'auto:good' }),
    label: "GCash"
  },
  {
    url: optimizeCloudinaryUrl("https://res.cloudinary.com/db3limorz/image/upload/v1768026742/landbank_hq5bld.jpg", { width: 400, quality: 'auto:good' }),
    label: "Landbank"
  }
];

const HashtagGiftsSection = () => {
  return (
    <motion.section 
      id="hashtag-gifts" 
      className="section-pastel-blue bg-white relative overflow-hidden py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <motion.div 
          className="relative overflow-hidden rounded-2xl shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
        >
          {/* Black and White Background Image */}
          <div className="relative h-96 md:h-[500px]">
            <img 
              src={backgroundImage}
              alt="Background"
              className="w-full h-full object-cover grayscale"
              data-testid="img-gifts-background"
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40"></div>
          </div>

          {/* Text Card - Half on image, half outside */}
          <div className="relative -mt-32 md:-mt-40 px-4 md:px-8 pb-8">
            <motion.div 
              className="bg-white backdrop-blur-sm rounded-2xl p-8 md:p-12 max-w-2xl mx-auto shadow-teal"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <motion.h2 
                className="font-script italic text-primary mb-6 text-3xl md:text-4xl lg:text-5xl text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                data-testid="text-gifts-title"
              >
                Gift Guide
              </motion.h2>

              <motion.div
                className="text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                <div className="space-y-2 text-base md:text-lg text-foreground/80 leading-relaxed mb-8">
                  <p className="font-medium">With all that we have, we’ve been truly blessed.</p>
                  <p className="font-medium">Your presence and prayers are all that we request.</p>
                  <p className="font-medium">But if you desire to give nonetheless,</p>
                  <p className="font-medium">A monetary gift is one we suggest.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center justify-center max-w-lg mx-auto">
                  {qrCodes.map((qr, index) => (
                    <div key={index} className="space-y-3">
                      <div className="bg-white p-2 rounded-xl shadow-md border border-primary/10">
                        <img 
                          src={qr.url} 
                          alt={`${qr.label} QR Code`}
                          className="w-full h-auto rounded-lg"
                        />
                      </div>
                      <p className="font-serif italic text-primary font-medium">{qr.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HashtagGiftsSection;
