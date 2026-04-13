import { motion } from 'framer-motion';

const EntourageSection = () => {
  const entourageData = {
    parents: [
      { 
        label: "Mother of the Groom", 
        names: ["Susan C. Canilao"] 
      },
      { 
        label: "Mother of the Bride", 
        names: ["Lourdes S. Anotado"] 
      }
    ],
    principalSponsors: {
      title: "Ninong and Ninang",
      men: [
        "Andres P. Canilao",
        "Jimmy E. Chua",
        "Jose Ramon A. Villanueva",
        "Edione Febrero",
        "Hendrik Meijnhardt",
        "Steve Morales"
      ],
      women: [
        "Cosette V. Canilao",
        "Glenda F. Chua",
        "Svetlana A. Villanueva",
        "Myrna Antonio",
        "Cecilia A. Marinay",
        "Ruth Morales"
      ]
    },
    secondarySponsors: {
      title: "Secondary Sponsors",
      roles: [
        { role: "Candle", names: ["Clariza Carpio"] },
        { role: "Veil", names: ["Rita Casiquin"] },
        { role: "Cord", names: ["Kathleen Santiago-Echavez"] }
      ]
    },
    bestMen: ["Christopher Albert P. Fortuno", "Albright M. Dy"],
    maidOfHonor: { name: "Maria Camille V. Racasa", role: "Maid of Honour" },
    groomsmen: [
      "Immanuel C. Canilao",
      "Rey Brian C. Glean",
      "Jonathan C. Uy"
    ],
    bridesmaids: [
      "Alzee Aquino",
      "Dianne F. Rodriguez",
      "Sarah F. Chua"
    ],
    bearers: [
      { role: "Ring Bearer", names: ["Declan C. Jenkinson"] },
      { role: "Bible Bearer", names: ["Henry Emmanuel Anotado"] },
      { role: "Array Bearer", names: ["Donovan C. Jenkinson"] },
      { role: "Here comes the Bride Banner", names: ["Prince Noah A. Rodriguez"] }
    ],
    flowerGirls: [
      "Margaret Joan D. Uy",
      "Madison Chiara P. Fortuno",
      "Mary Shiloh Elisha B. Anotado",
      "Atarrah Lois B. Anotado"
    ]
  };

  return (
    <motion.section 
      id="entourage" 
      className="entourage-section section-hard-blue bg-white relative overflow-hidden py-8 md:py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 border border-primary/30 rounded-full transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 border border-primary/30 rounded-full transform -translate-x-1/3 translate-y-1/3"></div>
      </div>
      <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
        <motion.h2 
          className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-primary mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Entourage
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border-4 border-white">
            <img 
              src="https://res.cloudinary.com/dlcqkfs7p/image/upload/q_auto/f_auto/v1776058234/666151537_1270801767926530_7719523578157633291_n_1_eqgrzn.jpg" 
              alt="Entourage Member 1"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border-4 border-white">
            <img 
              src="https://res.cloudinary.com/dlcqkfs7p/image/upload/v1772433454/637277921_1274262951288736_7921638999553451330_n_nw6bkl.png" 
              alt="Entourage Member 2"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default EntourageSection;
