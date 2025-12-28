import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function BookCard({ book }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 dark:hover:shadow-emerald-500/5 transition-all duration-300"
    >
  
      <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-bl-full -mr-8 -mt-8 group-hover:bg-emerald-500/20 transition-colors" />

      <div className="relative z-10">
        <h2 className="text-xl font-bold mb-2 text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {book.title}
        </h2>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-md">
            {book.hadithCount} Hadiths
          </span>
          <div className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span className="text-xs text-slate-400 italic">Authentic Collection</span>
        </div>

      
        <Link
          to={`/books/${book.slug}`}
          className="inline-flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:gap-2 transition-all"
        >
          View Chapters 
          <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </div>

    
      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 w-0 group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
}