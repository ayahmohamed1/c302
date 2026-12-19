import { motion } from 'framer-motion';
import WatercolorFlower from './decorations/WatercolorFlower.jsx';
import { SparkleStar } from './decorations/HandDrawnMarks.jsx';

/**
 * FinalPage.jsx  —  Final invitation page
 * ------------------------------------------------------------------
 * A photo-free birthday invitation with the date, location, and time.
 * ------------------------------------------------------------------
 */
const FinalPage = ({ config, onRestart }) => {
  const { finale } = config;

  return (
    <motion.section
      key="finale"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen flex flex-col items-center justify-center px-5 py-14 text-center bg-[#fbfaf7] overflow-hidden"
    >
      <WatercolorFlower className="absolute top-[-8%] left-[-16%] w-72 sm:w-96 opacity-80 rotate-[-12deg]" />
      <WatercolorFlower className="absolute bottom-[-10%] right-[-18%] w-80 sm:w-[28rem] opacity-90 rotate-[15deg] flip-x" />
      <SparkleStar className="absolute top-[14%] right-[8%] w-12 h-12 text-[#cf9f53] opacity-70" color="#cf9f53" />
      <SparkleStar className="absolute bottom-[18%] left-[8%] w-9 h-9 text-[#a9bcd8] opacity-80" color="#a9bcd8" />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.1 }}
        className="relative z-10 w-full max-w-lg rounded-[2rem] border border-[#1b2a4a]/15 bg-white/85 px-7 py-10 sm:px-12 sm:py-14 shadow-[0_24px_70px_rgba(27,42,74,0.16)] backdrop-blur-sm"
      >
        <div className="mx-auto mb-7 h-px w-16 bg-[#c98a4b]" />

        <p className="font-serif text-xs sm:text-sm uppercase tracking-[0.28em] text-[#1b2a4a]/70">
          {finale.invitationLine}
        </p>

        <h1 className="mt-7 font-script text-5xl sm:text-6xl leading-[1.05] text-[#1b2a4a]">
          {finale.title}
        </h1>

        <div className="my-8 flex items-center justify-center gap-4 text-[#c98a4b]">
          <span className="h-px w-10 bg-[#c98a4b]/50" />
          <span aria-hidden="true" className="text-xl">♥</span>
          <span className="h-px w-10 bg-[#c98a4b]/50" />
        </div>

        <div className="space-y-4 text-[#1b2a4a]">
          <p className="font-serif text-lg sm:text-xl">
            <span aria-hidden="true">📍 </span>
            {finale.location}
          </p>
          <p className="font-serif text-lg sm:text-xl">
            <span aria-hidden="true">🕚 </span>
            {finale.time}
          </p>
        </div>

        <p className="mt-9 font-script text-2xl sm:text-3xl text-[#1b2a4a]">
          {finale.closing}
        </p>
      </motion.div>

      {/* زر إعادة التشغيل */}
      {onRestart && (
        <button
          type="button"
          onClick={onRestart}
          className="relative z-20 mt-8 underline underline-offset-4 font-serif text-[#0d162a]/70 hover:text-[#0d162a] transition-colors focus-visible:outline-none text-sm sm:text-base"
        >
          {finale.restartLabel || 'Replay'}
        </button>
      )}
    </motion.section>
  );
};

export default FinalPage;