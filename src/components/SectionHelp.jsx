import { motion } from "framer-motion";
import { fadeUp, fadeRight } from "../animations/variants";

export default function SectionHelp() {
  return (
    <section
      id="help"
      className="relative min-h-[500px] bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/4e42351634135107b6083b20/fix10666.png)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 min-h-[500px] flex items-center">
        
        {/* CONTENT GROUP */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-lg text-white"
        >
          <h2 className="text-4xl leading-tight">
            we are here to help you
          </h2>

          <h5 className="text-sm uppercase tracking-widest text-right mt-4">
            improve yourself
          </h5>

          <p className="mt-6 leading-relaxed text-white/90">
            We are here to support you no matter who you are and no matter
            where you're at in your fitness journey. Providing the best
            equipment and the best instructors, we keep you motivated and
            on track to hit your goals.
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
