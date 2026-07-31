import { Download, FileText } from "lucide-react";
import { generatePortfolioPdf } from "../utils/generatePdf";
import { useState } from "react";
import { motion } from "framer-motion";

export default function About({ downloadRef }) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadPortfolio = async () => {
    if (!downloadRef?.current) return;
    setIsGenerating(true);
    try {
      await generatePortfolioPdf(downloadRef.current, "Portfolio-Damar-Riyadi-Syahputra.pdf");
    } catch (err) {
      console.error("Gagal membuat PDF:", err);
    } finally {
      setIsGenerating(false);
    }
  };
  
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      id="about"
      className="px-6 md:px-16 py-24 bg-white"
    >
      <p className="text-sm font-medium text-black/60 mb-4">(About Me)</p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-10 items-start">
        {/* Kolom 1: Judul */}
        <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-black leading-tight">
          A Bit About
          <br />
          Who I Am
        </h2>

        {/* Kolom 2: Foto (lebih sempit, fixed width) */}
        <motion.img
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          src="foto_profil_bg.jpeg"
          alt="Foto profil"
          className="w-full md:w-64 h-80 object-cover rounded-2xl bg-gray-200"
        />

        {/* Kolom 3: Paragraf + tombol */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 text-sm md:text-base text-black/80"
        >
          <p className="text-justify">
            Hello, I'm Damar Riyadi Syahputra, a passionate Informatics Engineering graduate based in Semarang, Indonesia.
            With a strong interest in technology and data, I strive to build smart solutions that solve everyday problems.
            Over the years, I have had the opportunity to work on diverse projects, ranging from developing user-friendly
            websites to creating intelligent applications that help people make better decisions.
          </p>
          <p className="text-justify">
            These experiences, along with my leadership roles in student organizations, have taught me that great technology
            is about more than just complex code. It is about teamwork, clear communication, and creating tools that truly
            bring value to people's lives. I am always eager to learn, adapt to new environments, and take on fresh challenges
            to grow both personally and professionally.
          </p>

          <div className="flex flex-wrap gap-3 mt-2">
            <a
              href="/CV-Resume-Damar.pdf"
              download
              className="inline-flex items-center gap-2 bg-black text-white text-sm font-medium px-5 py-2.5 rounded-full w-fit hover:bg-yellow-400 hover:text-black transition-colors"
            >
              <Download size={16} />
              CV/Resume
            </a>

            <button
              onClick={handleDownloadPortfolio}
              disabled={isGenerating}
              className="inline-flex items-center gap-2 bg-transparent border border-black text-black text-sm font-medium px-5 py-2.5 rounded-full w-fit hover:bg-black hover:text-white transition-colors disabled:opacity-50"
            >
              <FileText size={16} />
              {isGenerating ? "Generating..." : "Portfolio"}
            </button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}