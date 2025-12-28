import { motion } from "framer-motion";
import ChapterCard from "./ChapterCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

export default function ChapterList({ chapters, bookSlug }) {
  
  console.log("ChapterList received:", { count: chapters?.length, book: bookSlug });

  if (!chapters || chapters.length === 0) {
    return (
      <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
           <span className="text-2xl">📚</span>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          No chapters found for this collection.
        </p>
      </div>
    );
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {chapters.map((chapter) => (
        <ChapterCard 
          key={chapter.id} 
          chapter={chapter} 
          bookSlug={bookSlug} 
        />
      ))}
    </motion.div>
  );
}