import { motion } from "framer-motion";
import { fadeUp, fadeLeft } from "../animations/variants";

export default function SectionAbout() {
  return (
    <section
      id="about"
      className="relative min-h-[850px] bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.15)), url(https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/8fd97567a76f52f0b429f1d6/fix106.png)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 min-h-[850px] flex items-center justify-end">
        
        {/* CONTENT GROUP */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-transparent max-w-md text-white"
        >
          <h2 className="text-4xl leading-tight">
            your college<br />
            station gym
          </h2>

          <h5 className="text-sm uppercase tracking-widest text-right mt-4">
            about fitness studio
          </h5>

          <p className="mt-6 leading-relaxed text-white/90">
            Providing the best equipment and the best instructors, we keep
            you motivated and on track to hit your goals.
          </p>

          <a
            href="#"
            className="inline-block mt-6 border-2 border-white px-6 py-2 uppercase text-sm tracking-wide hover:bg-white hover:text-black transition"
          >
            read more
          </a>
        </motion.div>
      </div>
    </section>
  );
}
