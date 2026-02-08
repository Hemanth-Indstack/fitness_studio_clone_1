import { motion } from "framer-motion";
import { fadeUp, fadeLeft } from "../animations/variants";

export default function SectionPromise() {
  return (
    <section
      id="promise"
      className="relative min-h-[700px] bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.15)), url(https://images03.nicepage.com/a1389d7bc73adea1e1c1fb7e/cafd2a939f4c506bb7f879eb/fix1065.png)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 min-h-[700px] flex items-center justify-end">
        
        {/* CONTENT GROUP */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-md text-white"
        >
          <h2 className="text-4xl leading-tight">
            gym &amp; fitness studio in college<br />
            station, tx
          </h2>

          <h5 className="text-sm uppercase tracking-widest text-right mt-4">
            our promise to you
          </h5>

          <p className="mt-6 leading-relaxed text-white/90">
            Our team of fun and friendly instructors are passionate about
            helping you get into shape. We are here to support you no
            matter who you are and no matter where you're at in your
            fitness journey. Providing the best equipment and the best
            instructors, we keep you motivated and on track to hit your
            goals.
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
