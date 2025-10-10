"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useLanguageContext } from '../languageContext';
import { useThemeContext } from '../themeContext/page';

export default function Login() {
  const { isEnglish } = useLanguageContext();
  const { theme } = useThemeContext();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showpassword, setShowpassword] = useState(false);

  const [positions, setPositions] = useState<{top:number,left:number}[]>([]);

  const floatingWords = [
    "Welcome","Security","Dream","Login","Future","Connect",
    "Explore","Create","Vision","Innovation","Power","Speed",
    "Access","Digital","Trust","Code","Neon","Bright","Flow",
    "Glow","Cyber","Data","Smart","Light","Energy","Wave",
    "Next","World","Mind","Space","Infinity","Beyond"
  ];


  useEffect(() => {
    const newPositions = floatingWords.map(() => ({
      top: Math.random() * 90,
      left: Math.random() * 130
    }));
    setPositions(newPositions);
  }, [floatingWords]);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find((u: { email: string; pass: string }) => u.email === email && u.pass === password);
    if(!user) return setError(isEnglish ? "Invalid email or password" : "Имэйл эсвэл нууц үг буруу байна");
    localStorage.setItem("currentUser", JSON.stringify(user));
    router.push("/dashboard");
  }

  return (
    <div className={`relative flex flex-col items-center justify-center min-h-screen overflow-hidden transition-colors duration-300 ${
      theme === 'dark' ? 'bg-gray-900' : 'bg-white'
    }`}>
     
      <motion.div
        className="absolute inset-0 -z-20 bg-gradient-to-r from-purple-700 via-pink-500 to-blue-500"
        animate={{ backgroundPosition: ["0% 50%","100% 50%","0% 50%"] }}
        transition={{ duration:10, ease:"linear", repeat: Infinity }}
        style={{backgroundSize:"200% 200%"}}
      />

     
      {positions.map((pos,i) => (
        <motion.span
          key={i}
          className="absolute text-5xl md:text-6xl font-extrabold select-none pointer-events-none whitespace-nowrap"
          style={{
            top: `${pos.top}%`,
            left: i%2===0 ? "-30%" : "130%",
            background: "linear-gradient(90deg,#00fff0,#ff00e6,#00c3ff)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor:"transparent",
            filter:"drop-shadow(0 0 6px rgba(255,255,255,0.9))",
            opacity:0.9
          }}
          animate={{
            x: i%2===0 ? ["-30vw","130vw"] : ["130vw","-30vw"],
            y: [0,-30,30,0]
          }}
          transition={{
            duration:6 + Math.random()*4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i*0.2
          }}
        >
          {floatingWords[i]}
        </motion.span>
      ))}

      <div className={`relative backdrop-blur-xl border shadow-2xl p-8 rounded-3xl w-full max-w-sm z-10 ${
        theme === 'dark' 
          ? 'bg-gray-800/40 border-gray-600/30 text-white' 
          : 'bg-white/20 border-white/30 text-black'
      }`}>
        <h1 className="text-4xl font-bold mb-6 text-center drop-shadow-lg">{isEnglish ? 'Welcome' : 'Тавтай морил'}</h1>
        {error && <p className="text-red-400 text-sm mb-3 text-center">{error}</p>}

        <form onSubmit={handleLogin} className="flex flex-col space-y-5">
          <input type="email" placeholder={isEnglish ? 'Email' : 'Имэйл'} value={email} onChange={e=>setEmail(e.target.value)}
            className={`p-3 rounded-xl outline-none focus:ring-1 transition-all ${
              theme === 'dark'
                ? 'bg-gray-700/50 text-white placeholder-gray-400 border border-gray-600 focus:ring-purple-400'
                : 'bg-white/30 text-black placeholder-black border border-black focus:ring-black'
            }`} required />

          <div className={`p-3 rounded-xl flex justify-between items-center focus-within:ring-1 transition-all ${
            theme === 'dark'
              ? 'bg-gray-700/50 border border-gray-600 focus-within:ring-purple-400'
              : 'bg-white/20 border border-black focus-within:ring-black'
          }`}>
            <input type={showpassword ? "text":"password"} placeholder={isEnglish ? 'Password' : 'Нууц үг'} value={password} onChange={e=>setPassword(e.target.value)}
              className={`flex-grow outline-none bg-transparent ${
                theme === 'dark' ? 'text-white placeholder-gray-400' : 'text-black placeholder-black'
              }`} required />
            <button type="button" onClick={()=>setShowpassword(!showpassword)} className={`text-sm transition ${
              theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-black hover:text-gray-600'
            }`}>{showpassword ? (isEnglish ? "Hide" : "Нуух") : (isEnglish ? "Show" : "Харах")}</button>
          </div>

          <button type="submit" className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold p-3 rounded-xl shadow-lg hover:shadow-2xl transition-all">{isEnglish ? 'Login' : 'Нэвтрэх'}</button>
        </form>

        <p className={`text-center text-sm mt-5 ${
          theme === 'dark' ? 'text-gray-300' : 'text-black'
        }`}>
          {isEnglish ? "Don't have an account?" : "Бүртгэлгүй байна уу?"} <a href="/signUp" className={`font-medium hover:underline ${
            theme === 'dark' ? 'text-blue-400' : 'text-blue-500'
          }`}>{isEnglish ? 'Sign Up' : 'Бүртгүүлэх'}</a>
        </p>
      </div>
    </div>
  );
}
