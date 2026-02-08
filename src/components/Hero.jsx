import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://images01.nicepage.com/a1389d7bc73adea1e1c1fb7e/ae31a9a8730151fd8e39a6b7/Untitled2.png)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 min-h-screen flex items-center">
        
        {/* TEXT GROUP */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <h4 className="text-white tracking-widest mb-2">
            MULTIPLE
          </h4>

          <h1 className="text-white font-bold text-5xl md:text-7xl leading-tight">
            FITNESS CONCEPTS
          </h1>

          <h3 className="text-white text-3xl md:text-4xl mt-4">
            UNDER ONE ROOF
          </h3>

          <p className="text-white/90 tracking-wide mt-8">
            WE WANT YOU TO FIND A WAY<br />
            TO IMPROVE YOURSELF!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
