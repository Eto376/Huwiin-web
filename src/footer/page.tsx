
'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguageContext } from '../app/languageContext';
import { useThemeContext } from '../app/themeContext/page';

const books = [
  { title: "Ном 1", color: "bg-purple-600" },
  { title: "Ном 2", color: "bg-pink-500" },
  { title: "Ном 3", color: "bg-yellow-500" },
  { title: "Ном 4", color: "bg-green-500" },
  { title: "Ном 5", color: "bg-blue-500" },
];

const textsEn = [
  "Welcome to the world of literature",
  "New ideas, new books every day",
  "History, love, wisdom – all here",
  "Explore the works of authors",
];

const textsMn = [
  "Уран зохиолын ертөнцөд тавтай морил",
  "Өдөр бүр шинэ санаа, шинэ ном",
  "Түүх, хайр, ухаан – бүгд энд",
  "Зохиолчдын бүтээлүүдийг үзээрэй",
];

function random(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export default function FooterAnimatedText() {
  const { isEnglish } = useLanguageContext();
  const { theme } = useThemeContext();
  const texts = isEnglish ? textsEn : textsMn;
  const [currentText, setCurrentText] = useState(0);
  const [particles, setParticles] = useState<
    Array<{ x: number; y: number; size: number; delay: number }>
  >([]);

  useEffect(() => {

    const newParticles = Array.from({ length: 30 }).map(() => ({
      x: random(0, window.innerWidth),
      y: random(0, 50),
      size: random(2, 6),
      delay: random(0, 3),
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <motion.footer
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className={`py-16 px-6 text-center relative overflow-hidden transition-colors duration-300 ${
        theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gray-800 text-gray-100'
      }`}
    >
     
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-48 bg-gradient-to-r from-purple-700 via-purple-900 to-purple-700 rounded-b-3xl opacity-20 -z-10"
        animate={{ rotate: [0, 2, 0, -2, 0], y: [0, -10, 0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

     
      {particles.map((p, idx) => (
        <motion.div
          key={idx}
          className="absolute bg-white rounded-full opacity-50"
          style={{ width: p.size, height: p.size, top: p.y, left: p.x }}
          animate={{ y: [p.y, p.y + 20, p.y], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 4, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}

    
      <motion.h2
        key={currentText}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 1 }}
        className="text-2xl font-serif mb-4"
      >
        {texts[currentText]}
      </motion.h2>

      <div className="flex justify-center items-end gap-4 mb-8 h-32 relative">
        {books.map((book, idx) => (
          <motion.div
            key={idx}
            className={`w-6 h-24 rounded-t-md ${book.color} shadow-lg`}
            animate={{ rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 5 + idx * 0.3, repeat: Infinity, ease: 'easeInOut' }}
            title={book.title}
          />
        ))}
      </div>

      
      <div className="flex justify-center gap-8">
        <motion.a
          whileHover={{ rotate: 5, scale: 1.1 }}
          href="/"
          className="text-gray-400 hover:text-white transition-colors font-medium"
        >
          {isEnglish ? 'Home' : 'Нүүр'}
        </motion.a>
        <motion.a
          whileHover={{ rotate: 5, scale: 1.1 }}
          href="/about"
          className="text-gray-400 hover:text-white transition-colors font-medium"
        >
          {isEnglish ? 'About' : 'Бидний тухай'}
        </motion.a>
        <motion.a
          whileHover={{ rotate: 5, scale: 1.1 }}
          href="/contact"
          className="text-gray-400 hover:text-white transition-colors font-medium"
        >
          {isEnglish ? 'Contact' : 'Холбоо барих'}
        </motion.a>
      </div>

      <p className="mt-4 text-gray-500 text-sm">{isEnglish ? 'Literary life footer' : 'Амьдралын уран зохиолын footer'}</p>
    </motion.footer>
  );
}
