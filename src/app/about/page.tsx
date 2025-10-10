'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Code, Palette, Lightbulb, User, Zap } from 'lucide-react';
import { useLanguageContext } from '../languageContext';
import { useThemeContext } from '../themeContext/page';

const slidesData = [
  {
    titleEn: "Welcome to my little literary website!",
    titleMn: "Миний жижигхэн уран зохиолийн сайтанд тавтай морилно уу!",
    subtitleEn: "Just opening a book...",
    subtitleMn: "Just opening a book...",
    contentEn: "Here I share the books I've read, topics of interest, and new knowledge. Each book is a small world that reflects my thoughts, knowledge, and creativity. I love reading books, learning new ideas, and expanding my imagination and knowledge.",
    contentMn: "Энд би өөрийн уншсан ном, сонирхсон сэдвүүд болон шинэ мэдлэгээ хуваалцдаг. Ном бүр нь миний бодол, мэдлэг, бүтээлч сэтгэлгээг тусгасан нэгэн жижиг дэлхий юм. Би ном унших, шинэ санаа сурах, төсөөлөл, мэдлэгээ өргөжүүлэхийг дуртай.",
    image: "https://img.freepik.com/premium-photo/light-minimalistic-modern-library-interior-background-ai-generative_113954-423.jpg?w=2000",
    icon: null,
    color: "from-blue-600 to-purple-600",
    skillsEn: [],
    skillsMn: []
  },
  {
    titleEn: "Developer & Designer",
    titleMn: "Хөгжүүлэгч & Дизайнер",
    subtitleEn: "Enkhtogoldor",
    subtitleMn: "Энхтөгөлдөр",
    contentEn: "19 years old, passionate about creating beautiful and effective digital experiences. Based in Mongolia, always learning and growing.",
    contentMn: "19 настай, гоё бас үр дүнтэй дижитал туршлага бүтээхэд дуртай. Монголд суурьшсан, үргэлж суралцаж, хөгжиж байдаг.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2000",
    icon: User,
    color: "from-purple-600 to-pink-600",
    skillsEn: ["Innovative thinking", "Problem solving", "Passion & motivation"],
    skillsMn: ["Шинэлэг сэтгэлгээ", "Асуудлыг шийдэх чадвар", "Сонирхол, урам зориг"]
  },
  {
    titleEn: "Code Creation",
    titleMn: "Код бүтээх",
    subtitleEn: "Development",
    subtitleMn: "Хөгжүүлэлт",
    contentEn: "Learned Front-end development using Next, TypeScript and modern web technologies. I can create websites with responsive, fast, clean, and maintainable code.",
    contentMn: "Next, TypeScript болон орчин үеийн веб технологи ашиглан Front-end хөгжүүлэлтэд суралцсан. Би хариу үйлдэл сайтай, хурдан ажиллахуйц, цэвэр, засварлахад амар код бүхий вэбсайт бүтээж чадна.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2000",
    icon: Code,
    color: "from-green-600 to-blue-600",
    skillsEn: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    skillsMn: ["React", "TypeScript", "Next.js", "Tailwind CSS"]
  },
  {
    titleEn: "Design",
    titleMn: "Дизайн",
    subtitleEn: "Visual Storytelling",
    subtitleMn: "Visual Storytelling",
    contentEn: "I create user-friendly interfaces and engaging experiences. My philosophy is that good design solves problems and delights users.",
    contentMn: "Би хэрэглэгчдэд ойлгомжтой интерфейс ба сонирхол татахуйц туршлага бүтээдэг. Миний үзэл баримтлал бол сайн дизайн гэдэг нь асуудлыг шийдэж, хэрэглэгчийг баярлуулах явдал юм.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000",
    icon: Palette,
    color: "from-pink-600 to-orange-600",
    skillsEn: ["UI/UX Design", "Figma", "Prototyping", "Animation", "User Research"],
    skillsMn: ["UI/UX Design", "Figma", "Prototyping", "Animation", "User Research"]
  },
  {
    titleEn: "Innovation",
    titleMn: "Шинэлэг санаа",
    subtitleEn: "",
    subtitleMn: "",
    contentEn: "I love trying new technologies and creative solutions. Every day, overcoming limitations and learning new things is my passion.",
    contentMn: "Би шинэ технологи, бүтээлч шийдлийг туршиж үзэх дуртай. Өдөр бүр хязгаарлалтыг давж, шинэ зүйл сурах нь миний сонирхол юм.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000",
    icon: Lightbulb,
    color: "from-orange-600 to-red-600",
    skillsEn: ["Experimentation", "AI/ML", "Web3", "New technologies", "Leadership"],
    skillsMn: ["Туршилт", "AI/ML", "Web3", "Шинэ технологи", "Удирдлага"]
  },
  {
    titleEn: "Skills & Expertise",
    titleMn: "Чадвар ба Мэргэшил",
    subtitleEn: "",
    subtitleMn: "",
    contentEn: "I combine technical knowledge with creative thinking to produce amazing results. Always striving to grow and master new technologies.",
    contentMn: "Би техникийн мэдлэгээ бүтээлч сэтгэлгээгэй хослуулж, гайхалтай үр дүн гаргадаг. Үргэлж хөгжиж, шинэ технологи эзэмшихийг эрмэлздэг.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000",
    icon: Zap,
    color: "from-yellow-600 to-orange-600",
    skillsEn: ["Front-end", "Animation", "Performance optimization", "SEO"],
    skillsMn: ["Front-end", "Animation", "Гүйцэтгэл сайжруулалт", "SEO"]
  },
];

export default function AboutSlider() {
  const { isEnglish } = useLanguageContext();
  const { theme } = useThemeContext();
  const [current, setCurrent] = useState(0);

 
  const slides = slidesData.map(slide => ({
    title: isEnglish ? slide.titleEn : slide.titleMn,
    subtitle: isEnglish ? slide.subtitleEn : slide.subtitleMn,
    content: isEnglish ? slide.contentEn : slide.contentMn,
    skills: isEnglish ? slide.skillsEn : slide.skillsMn,
    image: slide.image,
    icon: slide.icon,
    color: slide.color
  }));

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  const slide = slides[current];
  const IconComponent = slide.icon;

  return (
    <div className={`relative w-full min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-300 ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
      
     
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div animate={{ rotate: 360, y: [0, 30, 0] }} transition={{ rotate: { duration: 20, repeat: Infinity, ease: "linear" }, y: { duration: 6, repeat: Infinity } }} className={`absolute -top-40 -right-40 w-80 h-80 rounded-full mix-blend-multiply filter blur-3xl ${theme === 'dark' ? 'bg-purple-500/20' : 'bg-purple-200 opacity-40'}`} />
        <motion.div animate={{ rotate: -360, x: [0, 30, 0] }} transition={{ rotate: { duration: 25, repeat: Infinity, ease: "linear" }, x: { duration: 7, repeat: Infinity } }} className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full mix-blend-multiply filter blur-3xl ${theme === 'dark' ? 'bg-blue-500/20' : 'bg-blue-200 opacity-40'}`} />
        <motion.div animate={{ rotate: 180, y: [0, -20, 0] }} transition={{ rotate: { duration: 30, repeat: Infinity, ease: "linear" }, y: { duration: 8, repeat: Infinity } }} className={`absolute top-1/2 right-1/4 w-60 h-60 rounded-full mix-blend-multiply filter blur-3xl ${theme === 'dark' ? 'bg-pink-500/20' : 'bg-pink-200 opacity-30'}`} />
      </div>

     
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 z-10">
        <AnimatePresence mode="wait">
          <motion.div key={current} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} transition={{ duration: 0.6 }} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
            
           
            <motion.div className="relative h-64 sm:h-80 md:h-[450px] lg:h-[550px] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl group" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/60" />
              {IconComponent && (
                <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="absolute top-4 right-4 md:top-8 md:right-8 bg-white/20 backdrop-blur-md p-3 md:p-5 rounded-full border border-white/40">
                  <IconComponent className="w-6 h-6 md:w-10 md:h-10 text-white" />
                </motion.div>
              )}
            </motion.div>

           
            <motion.div className="space-y-4 md:space-y-6 lg:space-y-8" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.5 }} className="inline-block">
                <span className={`text-xs sm:text-sm font-bold uppercase tracking-widest bg-gradient-to-r ${slide.color} bg-clip-text text-transparent`}>
                  {slide.subtitle}
                </span>
              </motion.div>

              <motion.h2 key={slide.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 dark:text-white leading-tight">
                {slide.title}
              </motion.h2>

              <motion.p key={slide.content} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                {slide.content}
              </motion.p>

              {slide.skills.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }} className="flex flex-wrap gap-2 md:gap-3 pt-2 md:pt-4">
                  {slide.skills.map((skill, idx) => (
                    <motion.div key={skill} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 + idx * 0.1, duration: 0.4 }} className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-semibold bg-gradient-to-r ${slide.color} text-white shadow-lg hover:shadow-xl transition-shadow border border-white/20`}>
                      {skill}
                    </motion.div>
                  ))}
                </motion.div>
              )}

              <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ delay: 0.6, duration: 0.8 }} className={`h-1.5 md:h-2 bg-gradient-to-r ${slide.color} rounded-full shadow-lg`} />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        
        <div className="flex justify-between items-center mt-8 md:mt-16 lg:mt-20">
          <motion.button whileHover={{ scale: 1.15, x: -5 }} whileTap={{ scale: 0.9 }} onClick={prevSlide} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center hover:shadow-2xl transition-shadow z-20 shadow-lg">
            <ChevronLeft className="w-5 h-5 md:w-8 md:h-8" />
          </motion.button>

          <div className="flex gap-2 md:gap-4 justify-center flex-1 mx-4 md:mx-8">
            {slides.map((_, index) => (
              <motion.button key={index} whileHover={{ scale: 1.4 }} whileTap={{ scale: 0.9 }} onClick={() => setCurrent(index)} className={`rounded-full transition-all ${index === current ? 'bg-gradient-to-r from-purple-600 to-pink-600 w-8 md:w-10 h-3 md:h-4 shadow-lg' : 'bg-gray-600 hover:bg-gray-500 w-3 md:w-4 h-3 md:h-4'}`} />
            ))}
          </div>

          <motion.button whileHover={{ scale: 1.15, x: 5 }} whileTap={{ scale: 0.9 }} onClick={nextSlide} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center hover:shadow-2xl transition-shadow z-20 shadow-lg">
            <ChevronRight className="w-5 h-5 md:w-8 md:h-8" />
          </motion.button>
        </div>

       
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-center mt-6 md:mt-12 text-gray-600 dark:text-gray-400">
          <span className="text-sm md:text-base font-semibold">{String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
        </motion.div>
      </div>
    </div>
  );
}
