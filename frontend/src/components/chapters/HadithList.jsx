import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import SearchBar from "../ui/SearchBar";
import Pagination from "../ui/Pagination";
import HadithCard from "../hadith/HadithCard";

export default function HadithList() {

  const { bookSlug, chapterNumber } = useParams();
  
  const [hadiths, setHadiths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchHadiths = async () => {
      setLoading(true);
      try {
       
        const baseUrl = `https://hadithapi.com/api/hadiths?apiKey=$2y$10$YOUR_KEY_HERE`;
        const query = `&book=${bookSlug}&chapter=${chapterNumber}&paginate=10&page=${currentPage}${search ? `&hadithEnglish=${search}` : ""}`;
        
        const res = await fetch(baseUrl + query);
        const data = await res.json();

        if (data.status === 200) {
        
          const formatted = data.hadiths.data.map((h) => ({
            id: h.id,
            hadithNumber: h.hadithNumber,
            arabic: h.hadithArabic,
            english: h.hadithEnglish,
            urdu: h.hadithUrdu,
            narrator: h.englishNarrator,
          }));

          setHadiths(formatted);
          setTotalPages(data.hadiths.last_page);
        }
      } catch (err) {
        console.error("Hadith fetch error:", err);
      }
      setLoading(false);
    };

    
    const timer = setTimeout(() => {
      fetchHadiths();
    }, 500);

    return () => clearTimeout(timer);
  }, [bookSlug, chapterNumber, currentPage, search]);

  if (loading && hadiths.length === 0) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <SearchBar
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1); 
          }}
          placeholder="Search within this chapter..."
        />
      </div>

      {hadiths.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hadiths.map((h) => (
            <HadithCard
              key={h.id}
              hadith={h}
              bookSlug={bookSlug}
              chapterNumber={chapterNumber}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500">No Hadiths found for this search.</p>
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}