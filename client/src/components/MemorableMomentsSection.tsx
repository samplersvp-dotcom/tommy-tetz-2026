import { motion } from 'framer-motion';

const MemorableMomentsSection = () => {
  return (
    <motion.section 
      id="prenup-photos" 
      className="section-hard-blue bg-white relative overflow-hidden py-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-7xl mx-auto relative z-10 px-4">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-light italic text-primary mb-4" data-testid="text-photo-share-title">
            Capture & Share the Love
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Help us preserve the memories! Please share the photos you've taken during our special day.
          </p>
          <div className="w-24 h-px bg-primary/30 mx-auto mb-12" />
          
          <div className="max-w-2xl mx-auto">
            <img 
              src="https://res.cloudinary.com/dlce6fdte/image/upload/v1769494028/257bf30f-5962-4b4f-a4c2-3f76fef9a305.png" 
              alt="QR Code to share photos"
              className="w-full h-auto rounded-2xl"
              data-testid="img-qr-code"
            />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default MemorableMomentsSection;
