'use client';
import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, BookOpen, Heart, Clock } from 'lucide-react';
import { useLanguageContext } from './languageContext';
import { useThemeContext } from './themeContext/page';



interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  cover: string;
  genre: string;
  pages: number;
  reading: boolean;
}

const booksData = [
  {
    id: 1,
    titleMn: "Хүний Үр Хүүхэд",
    titleEn: "Children of Humanity",
    authorMn: "Д.Нацагдорж",
    authorEn: "D.Natsagdorj",
    descriptionMn: "Монголын уран зохиолын алтан санд багтсан гайхамшигт шүлэг цуглуулга.",
    descriptionEn: "A wonderful collection of poems included in the golden treasury of Mongolian literature.",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&h=1200&fit=crop",
    genreMn: "Шүлэг",
    genreEn: "Poetry",
    pages: 156,
    reading: true
  },
  {
    id: 2,
    titleMn: "Түүхийн Урсгал",
    titleEn: "Flow of History",
    authorMn: "Ч.Лодойдамба",
    authorEn: "Ch.Lodoidamba",
    descriptionMn: "Монголын нүүдлийн соёл, түүхийн өвөрмөц үзэл баримтлалыг харуулсан роман.",
    descriptionEn: "A novel depicting the unique philosophy of Mongolian nomadic culture and history.",
    cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&h=1200&fit=crop",
    genreMn: "Түүх",
    genreEn: "History",
    pages: 324,
    reading: false
  },
  {
    id: 3,
    titleMn: "Цагаан Сар",
    titleEn: "White Moon",
    authorMn: "Б.Ринчен",
    authorEn: "B.Rinchen",
    descriptionMn: "Монголчуудын хамгийн том баяр ёслол Цагаан сарын талаар өгүүлсэн өгүүллэг.",
    descriptionEn: "A story about Tsagaan Sar, the biggest celebration of the Mongolian people.",
    cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=1200&fit=crop",
    genreMn: "Өгүүллэг",
    genreEn: "Story",
    pages: 89,
    reading: false
  },
  {
    id: 4,
    titleMn: "Алтан Хөх Тэнгэр",
    titleEn: "Golden Blue Sky",
    authorMn: "С.Эрдэнэ",
    authorEn: "S.Erdene",
    descriptionMn: "Монгол хүний оюун санааны гүн ухаан, философи үзлийг илэрхийлсэн бүтээл.",
    descriptionEn: "A work expressing the deep wisdom and philosophical views of the Mongolian people.",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=800&h=1200&fit=crop",
    genreMn: "Философи",
    genreEn: "Philosophy",
    pages: 267,
    reading: true
  },
  {
    id: 5,
    titleMn: "Хөх Монголын Нууц",
    titleEn: "The Secret History of Mongolia",
    authorMn: "Б.Ринчен",
    authorEn: "B.Rinchen",
    descriptionMn: "XIII зууны дурсгалт бичиг, монголчуудын түүхийн эх сурвалж.",
    descriptionEn: "A 13th-century historical document, the primary source of Mongolian history.",
    cover: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=1200&fit=crop",
    genreMn: "Түүхэн баримт",
    genreEn: "Historical Document",
    pages: 445,
    reading: false
  }
];

export default function ReadingHomepage() {
  const router = useRouter();
  const { isEnglish } = useLanguageContext();
  const { theme } = useThemeContext();
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [readingProgress, setReadingProgress] = useState<{ [key: number]: number }>({});
  const [quoteVisible, setQuoteVisible] = useState<boolean>(false);

  // Transform bilingual data based on language selection
  const books: Book[] = booksData.map(book => ({
    id: book.id,
    title: isEnglish ? book.titleEn : book.titleMn,
    author: isEnglish ? book.authorEn : book.authorMn,
    description: isEnglish ? book.descriptionEn : book.descriptionMn,
    genre: isEnglish ? book.genreEn : book.genreMn,
    cover: book.cover,
    pages: book.pages,
    reading: book.reading
  }));

  useEffect(() => {
    const timer = setTimeout(() => setQuoteVisible(true), 500);
    const initialProgress: { [key: number]: number } = {};
    booksData.forEach(book => {
      if (book.reading) {
        initialProgress[book.id] = Math.floor(Math.random() * 40) + 20;
      }
    });
    setReadingProgress(initialProgress);
    return () => clearTimeout(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % books.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + books.length) % books.length);
  const goToSlide = (index: number) => setCurrentSlide(index);

  return (
    <div className={`min-h-screen mt-[5vh] flex flex-col items-center justify-center p-4 md:p-8 transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-amber-50 via-orange-50 to-rose-100'
    }`}>
      
    

     
      <div className="w-full h-screen  relative overflow-hidden rounded-3xl shadow-2xl">
        <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {books.map((book: Book) => (
            <div key={book.id} className="flex-shrink-0 w-full relative h-[550px] md:h-screen">
              <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />

            <div className=" border-2 w-[50vw] h-[30vw] bg-white/20 backdrop-blur-[10px] border-white/30 rounded-3xl shadow-2xl overflow-hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-8 ">
              <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-8 px-6 md:px-16 py-12 text-white">
                
                <div className="flex-shrink-0 w-48 md:w-64 h-72 md:h-96 rounded-xl overflow-hidden shadow-2xl border-4 border-white/20 hover:scale-105 transition-transform duration-300">
                  <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                </div>

             
                <div className="flex-1 max-w-xl">
                  <div className="inline-block px-4 py-1 bg-amber-500/80 rounded-full text-sm font-semibold mb-4">{book.genre}</div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-lg">{book.title}</h2>
                  <p className="text-xl md:text-2xl text-amber-200 mb-6 drop-shadow-md">{book.author}</p>
                  <p className="text-lg md:text-xl text-white/90 mb-6 leading-relaxed drop-shadow-md">{book.description}</p>

                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg">
                      <BookOpen size={20} />
                      <span>{book.pages} {isEnglish ? 'pages' : 'хуудас'}</span>
                    </div>
                    {book.reading && (
                      <div className="flex items-center gap-2 bg-green-500/80 px-4 py-2 rounded-lg">
                        <Clock size={20} />
                        <span>{isEnglish ? 'Reading in progress' : 'Унших явцад'}</span>
                      </div>
                    )}
                  </div>

                 
                  {book.reading && readingProgress[book.id] && (
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 mb-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm">{isEnglish ? 'Reading progress' : 'Уншсан хувь'}</span>
                        <span className="text-sm font-bold">{readingProgress[book.id]}%</span>
                      </div>
                      <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-1000" style={{ width: `${readingProgress[book.id]}%` }} />
                      </div>
                    </div>
                  )}

                  <button 
                    onClick={() => router.push(`/read/${book.id}`)}
                    className="mt-6 px-8 py-3 bg-white text-amber-900 font-semibold rounded-full hover:bg-amber-50 transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    {book.reading ? (isEnglish ? 'Continue reading' : 'Үргэлжлүүлэн унших') : (isEnglish ? 'Start reading' : 'Унших эхлэх')}
                  </button>
                </div>
              </div>
            </div></div>
          ))}
        </div>

      
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10">
          <ChevronLeft size={28} />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10">
          <ChevronRight size={28} />
        </button>

        
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {books.map((_, index: number) => (
            <button key={index} onClick={() => goToSlide(index)} className={`transition-all duration-300 rounded-full ${index === currentSlide ? 'w-12 h-3 bg-white' : 'w-3 h-3 bg-white/50 hover:bg-white/75'}`} />
          ))}
        </div>
      </div>

      <div className={`text-center mt-[5vh] transition-all duration-1000 ${quoteVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <p className="text-2xl md:text-3xl font-serif italic text-amber-900/80 mb-4">{isEnglish ? 'The book is a sea of knowledge, and the reader is the sailor.' : 'Ном бол мэдлэгийн далай, уншигч бол далайчин.'}</p>
        <div className="flex items-center justify-center gap-2">
          <div className="w-12 h-px bg-amber-400" />
          <Heart size={16} className="text-amber-600 fill-amber-600" />
          <div className="w-12 h-px bg-amber-400" />
        </div>
      </div>

     
      <div className="w-full max-w-6xl mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg">
          <div className="text-4xl font-bold text-amber-900 mb-2">{books.length}</div>
          <div className="text-amber-700">{isEnglish ? 'Total books' : 'Нийт ном'}</div>
        </div>
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg">
          <div className="text-4xl font-bold text-green-600 mb-2">{books.filter(b => b.reading).length}</div>
          <div className="text-amber-700">{isEnglish ? 'Reading books' : 'Унших явцад'}</div>
        </div>
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg">
          <div className="text-4xl font-bold text-amber-900 mb-2">{books.reduce((sum, b) => sum + b.pages, 0)}</div>
          <div className="text-amber-700">{isEnglish ? 'Total pages' : 'Нийт хуудас'}</div>
        </div>
      </div>
    </div>
  );
}
