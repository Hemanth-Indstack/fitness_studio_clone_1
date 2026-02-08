import { motion } from "framer-motion";
import { fadeUp, fadeRight } from "../animations/variants";

export default function SectionSplit() {
  return (
    <section
      id="team"
      className="relative bg-cover bg-right min-h-[1100px]"
      style={{
        backgroundImage:
          "url(https://images01.nicepage.com/a1389d7bc73adea1e1c1fb7e/4ea179388a3152fc9035e03d/Untitled4.png)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-24">
        
        {/* LAYOUT WRAP */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* TEXT CELL */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl uppercase leading-tight">
              Fun, Fit &amp; Friendly
            </h2>

            <h5 className="text-sm uppercase tracking-widest text-right mt-4">
              Learn More About Our Team
            </h5>

            <p className="mt-10 leading-relaxed max-w-md">
              Our team of fun and friendly instructors are passionate about
              helping you get into shape. We are here to support you no
              matter who you are and no matter where you're at in your
              fitness journey. Providing the best equipment and the best
              instructors, we keep you motivated and on track to hit your
              goals.
            </p>

            <a
              href="#"
              className="inline-block mt-8 border-2 border-gray-700 px-6 py-2 uppercase text-sm tracking-wide hover:bg-gray-700 hover:text-white transition"
            >
              read more
            </a>
          </motion.div>

          {/* IMAGE CELL */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="min-h-[560px] bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images01.nicepage.com/a1389d7bc73adea1e1c1fb7e/2d36973ecb10521199a02a1c/fitness_PNG35.png)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
