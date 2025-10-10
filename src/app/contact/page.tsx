'use client'; 
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useLanguageContext } from '../languageContext';
import { useThemeContext } from '../themeContext/page';

export default function ContactPage() {
  const { isEnglish } = useLanguageContext();
  const { theme } = useThemeContext();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [instagram, setInstagram] = useState('');
  const [facebook, setFacebook] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create email body with all form data
    const emailBody = `
Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Instagram: ${instagram || 'Not provided'}
Facebook: ${facebook || 'Not provided'}

Message:
${message}
    `.trim();
    
    // Create mailto link
    const mailtoLink = `mailto:togoldortoogii376@gmail.com?subject=Contact Form Message from ${name}&body=${encodeURIComponent(emailBody)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message and clear form
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setPhone('');
      setInstagram('');
      setFacebook('');
      setMessage('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 transition-colors duration-700 ${
      theme === 'dark' ? 'bg-gray-900' : 'bg-white/40'
    }`}>
      
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 md:mb-8 text-amber-900 dark:text-yellow-400 border-b-4 border-amber-400 dark:border-yellow-300 pb-2 text-center"
      >
        {isEnglish ? 'Contact Us' : 'Холбоо барих'}
      </motion.h1>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full max-w-md bg-white/50 dark:bg-gray-800/40 backdrop-blur-md rounded-2xl shadow-lg p-4 sm:p-6 flex flex-col gap-3 sm:gap-4"
      >
        <input
          type="text"
          placeholder={isEnglish ? 'Your Name' : 'Таны нэр'}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-4 py-2 rounded-lg border border-black/30 dark:border-gray-400/30 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 dark:focus:ring-yellow-400 transition"
          required
        />
        <input
          type="email"
          placeholder={isEnglish ? 'Email' : 'Имэйл'}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-4 py-2 rounded-lg border border-black/30 dark:border-gray-400/30 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 dark:focus:ring-yellow-400 transition"
          required
        />
        <input
          type="tel"
          placeholder={isEnglish ? 'Phone Number' : 'Утасны дугаар'}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="px-4 py-2 rounded-lg border border-black/30 dark:border-gray-400/30 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 dark:focus:ring-yellow-400 transition"
        />
        <input
          type="text"
          placeholder={isEnglish ? 'Instagram (@username)' : 'Instagram (@хэрэглэгч)'}
          value={instagram}
          onChange={(e) => setInstagram(e.target.value)}
          className="px-4 py-2 rounded-lg border border-black/30 dark:border-gray-400/30 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 dark:focus:ring-yellow-400 transition"
        />
        <input
          type="text"
          placeholder={isEnglish ? 'Facebook (profile name)' : 'Facebook (профайл нэр)'}
          value={facebook}
          onChange={(e) => setFacebook(e.target.value)}
          className="px-4 py-2 rounded-lg border border-black/30 dark:border-gray-400/30 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 dark:focus:ring-yellow-400 transition"
        />
        <textarea
          placeholder={isEnglish ? 'Message' : 'Мессеж'}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="px-4 py-2 rounded-lg border border-black/30 dark:border-gray-400/30 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400 dark:focus:ring-yellow-400 transition resize-none"
          rows={5}
          required
        />
        <button
          type="submit"
          className="mt-2 px-6 py-3 bg-amber-500 dark:bg-yellow-500 text-white font-semibold rounded-full shadow hover:scale-105 transition-transform duration-300"
        >
          {isEnglish ? 'Send' : 'Илгээх'}
        </button>

        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold"
          >
            <Check size={20} /> {isEnglish ? 'Message sent successfully!' : 'Мессеж амжилттай илгээгдлээ!'}
          </motion.div>
        )}
      </motion.form>
    </div>
  );
}
