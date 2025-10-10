"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useLanguageContext } from '../languageContext';
import { useThemeContext } from '../themeContext/page';

export default function Signup() {
  const { isEnglish } = useLanguageContext();
  const { theme } = useThemeContext();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [showpassword, setShowpassword] = useState(false);

  const isDark = theme === 'dark';

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!email || !password) return setError(isEnglish ? "Please fill all fields" : "Бүх талбарыг бөглөнө үү");
    if (password !== confirm) return setError(isEnglish ? "Passwords do not match" : "Нууц үг таарахгүй байна");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u: { email: string; pass: string }) => u.email === email)) {
      return setError(isEnglish ? "Email already registered" : "Имэйл бүртгэгдсэн байна");
    }
    users.push({ email, pass: password });
    localStorage.setItem("users", JSON.stringify(users));
    alert(isEnglish ? "Registration successful! You can now login." : "Бүртгэл амжилттай! Та одоо нэвтэрч болно.");
    router.push("/login");
  };

  const inputClass = `w-full p-4 rounded-xl outline-none focus:ring-2 transition-all ${isDark ? 'bg-gray-800/70 text-white placeholder-gray-500 border-gray-700 focus:ring-purple-500' : 'bg-white/80 text-gray-900 placeholder-gray-400 border-gray-300 focus:ring-purple-400'} border`;
  const passwordWrapperClass = `p-4 rounded-xl flex items-center focus-within:ring-2 transition-all ${isDark ? 'bg-gray-800/70 border-gray-700 focus-within:ring-purple-500' : 'bg-white/80 border-gray-300 focus-within:ring-purple-400'} border`;

  return (
    <div className={`relative flex items-center justify-center min-h-screen overflow-hidden transition-colors duration-500 ${isDark ? 'bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'}`}>
      <motion.div className="absolute inset-0 -z-20 opacity-60" style={{ background: isDark ? 'radial-gradient(circle at 20% 50%, rgba(120, 40, 200, 0.3), transparent 50%), radial-gradient(circle at 80% 50%, rgba(200, 40, 120, 0.3), transparent 50%)' : 'radial-gradient(circle at 20% 50%, rgba(147, 51, 234, 0.15), transparent 50%), radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.15), transparent 50%)' }} animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.8, 0.6] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className={`relative backdrop-blur-2xl border-2 shadow-2xl p-10 rounded-3xl w-full max-w-md z-10 ${isDark ? 'bg-gray-900/60 border-purple-500/30' : 'bg-white/70 border-purple-200/50'}`}>
        <div className={`absolute -inset-1 rounded-3xl blur-xl -z-10 bg-gradient-to-r ${isDark ? 'from-purple-600/20 via-pink-600/20 to-blue-600/20' : 'from-purple-300/30 via-pink-300/30 to-blue-300/30'}`} />
        
        <div className="text-center mb-8">
          <motion.h1 initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }} className={`text-5xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r ${isDark ? 'from-purple-400 via-pink-400 to-blue-400' : 'from-purple-600 via-pink-600 to-blue-600'}`}>
            {isEnglish ? 'Create Account' : 'Бүртгүүлэх'}
          </motion.h1>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {isEnglish ? 'Start your journey with us today' : 'Бидний хамт аялалаа эхлүүлээрэй'}
          </p>
        </div>

        {error && <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-red-500 text-sm mb-4 text-center bg-red-100/20 p-3 rounded-lg border border-red-500/30">{error}</motion.p>}

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-2">
            <label className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{isEnglish ? 'Email Address' : 'Имэйл хаяг'}</label>
            <input type="email" placeholder={isEnglish ? 'you@example.com' : 'таны@имэйл.мн'} value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} required />
          </div>

          <div className="space-y-2">
            <label className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{isEnglish ? 'Password' : 'Нууц үг'}</label>
            <div className={passwordWrapperClass}>
              <input type={showpassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className={`flex-grow outline-none bg-transparent ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'}`} required />
              <button type="button" onClick={() => setShowpassword(!showpassword)} className={`text-xs font-medium px-3 py-1 rounded-lg transition ${isDark ? 'text-purple-400 hover:bg-purple-500/20' : 'text-purple-600 hover:bg-purple-100'}`}>
                {showpassword ? (isEnglish ? "Hide" : "Нуух") : (isEnglish ? "Show" : "Харах")}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{isEnglish ? 'Confirm Password' : 'Нууц үг батлах'}</label>
            <div className={passwordWrapperClass}>
              <input type={showpassword ? "text" : "password"} placeholder="••••••••" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={`flex-grow outline-none bg-transparent ${isDark ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'}`} required />
              <button type="button" onClick={() => setShowpassword(!showpassword)} className={`text-xs font-medium px-3 py-1 rounded-lg transition ${isDark ? 'text-purple-400 hover:bg-purple-500/20' : 'text-purple-600 hover:bg-purple-100'}`}>
                {showpassword ? (isEnglish ? "Hide" : "Нуух") : (isEnglish ? "Show" : "Харах")}
              </button>
            </div>
          </div>

          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className={`w-full mt-6 p-4 rounded-xl font-bold text-white shadow-lg hover:shadow-2xl transition-all bg-gradient-to-r ${isDark ? 'from-purple-600 via-pink-600 to-blue-600 hover:shadow-purple-500/50' : 'from-purple-500 via-pink-500 to-blue-500 hover:shadow-purple-400/50'}`}>
            {isEnglish ? 'Create Account' : 'Бүртгүүлэх'}
          </motion.button>
        </form>

        <p className={`mt-6 text-center text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          {isEnglish ? "Already have an account?" : "Аль хэдийн бүртгэлтэй юу?"}{' '}
          <a href="/login" className={`font-bold transition ${isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'}`}>
            {isEnglish ? 'Sign In' : 'Нэвтрэх'}
          </a>
        </p>
      </motion.div>
    </div>
  );
}
