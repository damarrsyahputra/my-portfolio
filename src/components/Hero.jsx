import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-b from-yellow-200 via-yellow-100 to-white overflow-hidden pt-18 pb-10 md:pb-50 px-6 md:px-16"
    >
      {/* ===== VERSI MOBILE (flow normal, tanpa overlap) ===== */}
      <div className="md:hidden">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[clamp(2rem,11vw,3.75rem)] font-black tracking-tight text-black text-center leading-tight"
        >
          DAMAR RIYADI
          <br />
          SYAHPUTRA
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mt-8"
        >
          <motion.img
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            src="foto_profil.png"
            alt="Foto profil"
            className="w-[220px] object-cover rounded-t-full"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col gap-4 mt-8 text-center"
        >
          <p className="text-sm text-black/80">
            Hello, I'm Damar, an Informatics Engineering graduate based in
            Semarang, Indonesia, specializing in Data Analysis and Machine
            Learning.
          </p>
          <p className="text-sm text-black/80">
            I bring intelligent solutions to life through data analysis and
            machine learning.
          </p>
        </motion.div>
      </div>

      {/* ===== VERSI DESKTOP (foto menumpuk di atas teks, seperti sekarang) ===== */}
      <div className="hidden md:flex md:flex-col md:min-h-[75vh]">
        <div className="relative">
          <motion.h1 initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-0 text-[clamp(3.5rem,10vw,9rem)] leading-none font-black tracking-tight text-black text-left"
          >
            DAMAR RIYADI
            <br />
            SYAHPUTRA
            <sup className="text-5xl align-super">©</sup>
          </motion.h1>

          <motion.img
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            src="foto_profil.png"
            alt="Foto profil"
            className="absolute z-10 left-1/2 -translate-x-1/2 top-[65%] w-[380px] object-cover rounded-t-full pointer-events-none"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-row justify-between gap-6 mt-10 w-full"
        >
          <p className="text-lg max-w-sm text-black/80">
            Hello, I'm Damar, an Informatics Engineering graduate based in
            Semarang, Indonesia, specializing in Data Analysis and Machine
            Learning.
          </p>
          <p className="text-lg max-w-sm text-black/80 text-right">
            I bring intelligent solutions to life through data analysis and
            machine learning.
          </p>
        </motion.div>
      </div>

      {/* Footer kecil hero - tampil di semua ukuran */}
      <div className="flex justify-between items-center mt-16 text-xs md:text-sm text-black/70">
        <span>© DAMAR 2026</span>
        <span>(Scroll down)</span>
      </div>
    </section>
  );
}