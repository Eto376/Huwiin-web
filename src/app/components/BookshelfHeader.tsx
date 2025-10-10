'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Moon, Sun } from 'lucide-react';
import Link from 'next/link';
import { useLanguageContext } from '../languageContext';
import { useThemeContext } from '../themeContext/page';

export default function GyHeader() {
  const [open, setOpen] = useState(false);
  const { isEnglish, toggleLanguage } = useLanguageContext();
  const { theme, toggleTheme } = useThemeContext();

  
  const buttonClasses = "px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition font-semibold";

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/30 dark:bg-gray-900/80 shadow-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
       
        <Link href="/">
          <span className="text-2xl font-bold text-purple-700 cursor-pointer">
            <img className='w-8 h-8 md:w-10 md:h-10' src="https://cdn-icons-png.flaticon.com/512/2502/2502481.png" alt="Logo" />
          </span>
        </Link>

       
        <nav className="hidden md:flex space-x-6 font-medium text-gray-700 dark:text-gray-200 items-center">
          <Link href="/" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"> {isEnglish ? 'Home' : 'Нүүр хуудас'}</Link>
          <Link href="/about" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{isEnglish ? 'About' : 'Танилцуулга'}</Link>
          <Link href="/contact" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{isEnglish ? 'Contact' : 'Холбоо барих'}</Link>
          <Link href="/login" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{isEnglish ? 'Login' : 'Нэвтрэх'}</Link>
          <Link href="/signUp" className={buttonClasses}>{isEnglish ? 'Sign Up' : 'Бүртгүүлэх'}</Link>
        </nav>

       
        <div className="flex items-center gap-2 md:gap-3">
       
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition hidden md:block"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} className="text-gray-700" /> : <Sun size={20} className="text-yellow-400" />}
          </button>

        
          <button
            onClick={toggleLanguage}
            className="px-3 py-1.5 md:px-4 md:py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition text-sm md:text-base hidden md:block"
          >
            {isEnglish ? 'MN' : 'EN'}
          </button>

        
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl text-purple-700 dark:text-purple-400 focus:outline-none"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

    
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/80 dark:bg-gray-800/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 shadow-inner"
          >
            <ul className="flex flex-col items-center py-4 space-y-4 text-lg font-medium text-gray-700 dark:text-gray-200">
              <li>
                <Link href="/" onClick={() => setOpen(false)} className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"> {isEnglish ? 'Home' : 'Нүүр хуудас'}</Link>
              </li>
              <li>
                <Link href="/about" onClick={() => setOpen(false)} className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{isEnglish ? 'About' : 'Танилцуулга'}</Link>
              </li>
              <li>
                <Link href="/contact" onClick={() => setOpen(false)} className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{isEnglish ? 'Contact' : 'Холбоо барих'}</Link>
              </li>
              <li>
                <Link href="/login" onClick={() => setOpen(false)} className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">{isEnglish ? 'Login' : 'Нэвтрэх'}</Link>
              </li>
              <li>
                <Link href="/signUp" onClick={() => setOpen(false)} className={buttonClasses}>{isEnglish ? 'Sign Up' : 'Бүртгүүлэх'}</Link>
              </li>
              <li className="flex items-center gap-4">
                <button onClick={toggleTheme} className="px-4 py-2 border rounded cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition flex items-center gap-2">
                  {theme === 'light' ? <><Moon size={16} /> Dark</> : <><Sun size={16} /> Light</>}
                </button>
                <button onClick={toggleLanguage} className="px-4 py-2 border rounded cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                  {isEnglish ? 'MN' : 'EN'}
                </button>
              </li>
            </ul>
            
          </motion.nav>
          
        )}
      </AnimatePresence>
       
    </header>
  );
}
