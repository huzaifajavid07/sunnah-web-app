import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ChapterCard({ chapter, bookSlug }) {
  return (

    <Link to={`/books/${bookSlug}/chapters/${chapter.chapterNumber}`} className="block h-full">
      <motion.div
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.98 }}
        className="group flex flex-col justify-between h-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all duration-300"
      >
        <div>
          <div className="flex justify-between items-start mb-4">
    
            <span className="flex items-center justify-center min-w-10 h-10 px-2 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-sm font-bold border border-emerald-100 dark:border-emerald-800">
              {chapter.chapterNumber}
            </span>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              Chapter
            </span>
          </div>

          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">
            {chapter.title}
          </h3>
          
          {chapter.arabic && (
            <p className="text-right font-arabic text-2xl text-emerald-700/80 dark:text-emerald-400/60 my-4 leading-relaxed" dir="rtl">
              {chapter.arabic}
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center mt-auto">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            
          </p>
          

          <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
            Read <span className="text-lg">→</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}