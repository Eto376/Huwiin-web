'use client';
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, BookOpen, Home, Settings, Moon, Sun, Bookmark, Menu, X } from 'lucide-react';
import { useLanguageContext } from '../../languageContext';
import { useThemeContext } from '../../themeContext/page';

interface Book {
  id: number;
  titleMn: string;
  titleEn: string;
  authorMn: string;
  authorEn: string;
  descriptionMn: string;
  descriptionEn: string;
  cover: string;
  genreMn: string;
  genreEn: string;
  pages: number;
  reading: boolean;
  contentEn?: string[];
  contentMn?: string[];
}

const booksData: Book[] = [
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
    reading: true,
    contentEn: [
      "In the vast expanse of the Mongolian steppe, where the sky meets the earth in an endless embrace, there lived a poet whose words would echo through generations...",
      "His verses captured the essence of nomadic life, the beauty of nature, and the depth of human emotion. Each line was crafted with care, each word chosen to paint vivid images in the minds of readers...",
      "The collection begins with poems about childhood, those innocent days filled with wonder and discovery. The poet reminisces about running through golden fields, chasing butterflies, and listening to ancient stories told by elders around the fire...",
      "As the pages turn, we journey through themes of love, loss, and longing. The poet's words become a mirror reflecting the universal human experience, transcending cultural boundaries...",
      "Nature plays a central role in these poems. The mountains stand as silent witnesses to history, the rivers carry stories from distant lands, and the wind whispers secrets of the past...",
      "In the final section, the poet contemplates the meaning of life, the passage of time, and the legacy we leave behind. His words remind us that we are all children of humanity, connected by our shared experiences and dreams..."
    ],
    contentMn: [
      "Монголын өргөн уудам тал нутагт, тэнгэр газартай үүрд залгах мэт тэврэлдэж байх газар, үе үеийн хүмүүст цуурайтах үгсийг бичсэн яруу найрагч амьдарч байжээ...",
      "Түүний шүлгүүд нүүдлийн амьдралын мөн чанар, байгалийн гоо үзэсгэлэн, хүний сэтгэлийн гүнийг илэрхийлдэг байв. Мөр бүр нь анхааралтай бүтээгдсэн, үг бүр нь уншигчдын оюун санаанд тод дүр төрхийг зурахаар сонгогдсон...",
      "Цуглуулга нь хүүхэд насны тухай шүлгүүдээр эхэлдэг бөгөөд гайхамшиг, нээлтээр дүүрэн гэм буруугүй өдрүүдийг дүрсэлдэг. Яруу найрагч алтан талбайгаар гүйж, эрвээхэй хөөж, галын дэргэд ахмадуудын өгүүлдэг эртний түүхийг сонсож байсан дурсамжаа эргэн санадаг...",
      "Хуудас эргэх тусам бид хайр, алдагдал, хүсэл тэмүүллийн сэдвүүдээр аялна. Яруу найрагчийн үгс нь хүн төрөлхтний нийтлэг туршлагыг тусгасан толь болж, соёлын хил хязгаарыг давна...",
      "Байгаль нь эдгээр шүлгүүдэд гол үүрэг гүйцэтгэдэг. Уулс түүхийн чимээгүй гэрч болж зогсож, голууд алс холын нутгаас түүхүүдийг авчирч, салхи өнгөрсөн үеийн нууцыг шивнэдэг...",
      "Эцсийн хэсэгт яруу найрагч амьдралын утга учир, цаг хугацааны урсгал, бидний үлдээх өв залгамжлалын тухай эргэцүүлэн бодно. Түүний үгс биднийг бүгд хүн төрөлхтний хүүхдүүд бөгөөд нийтлэг туршлага, мөрөөдлөөрөө холбогдсон гэдгийг сануулдаг..."
    ]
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
    reading: false,
    contentEn: [
      "The thirteenth century marked a turning point in world history. From the heart of the Mongolian plateau, a force emerged that would reshape civilizations and connect distant lands...",
      "This is not merely a tale of conquest, but a story of cultural exchange, innovation, and the resilience of the human spirit. Through the eyes of our protagonist, we witness the transformation of a nomadic society...",
      "The narrative weaves through generations, showing how traditions are preserved while adapting to changing times. We see the importance of oral history, the role of shamans, and the deep connection between people and the land...",
      "Trade routes flourished, ideas traveled across continents, and diverse cultures found common ground. The Silk Road became more than a path for goods; it was a bridge between civilizations...",
      "Yet with progress came challenges. The balance between tradition and modernity, between nomadic freedom and settled life, created tensions that resonate even today...",
      "As our story concludes, we understand that history is not a linear progression but a flowing river, constantly shaped by the actions of individuals and the forces of nature..."
    ],
    contentMn: [
      "Арван гуравдугаар зуун дэлхийн түүхэнд эргэлтийн цэг болсон үе юм. Монголын өндөрлөгийн зүрх сэтгэлээс соёл иргэншлийг өөрчилж, алс холын нутгуудыг холбох хүч гарч ирэв...",
      "Энэ бол зүгээр л байлдан дагуулалтын түүх биш, харин соёлын солилцоо, шинэчлэл, хүний сүнсний тэсвэр хатуужлын түүх юм. Гол дүрийн нүдээр бид нүүдлийн нийгмийн өөрчлөлтийг гэрчилнэ...",
      "Өгүүллэг нь үе дамжин өрнөж, өөрчлөгдөж буй цаг үед уламжлал хэрхэн хадгалагдаж байгааг харуулна. Бид аман түүхийн ач холбогдол, бөөгийн үүрэг, хүмүүс болон газар нутгийн гүн холбоог хардаг...",
      "Худалдааны замууд хөгжиж, санаа бодол тивүүдийг дамжин аялж, олон янзын соёл нийтлэг үндэс олсон. Торгоны зам нь зөвхөн бараа бүтээгдэхүүний зам биш, харин соёл иргэншлийн хоорондох гүүр болжээ...",
      "Гэвч хөгжилтэй хамт сорилтууд ирсэн. Уламжлал ба орчин үеийн хооронд, нүүдлийн эрх чөлөө ба суурьшмал амьдралын хооронд тэнцвэр нь өнөөг хүртэл үргэлжилж буй хурцадмал байдлыг бий болгосон...",
      "Түүхээ дуусгахад бид түүх бол шулуун шугамын явц биш, харин хувь хүн болон байгалийн хүчнээр байнга хэлбэржиж буй урсгал гол гэдгийг ойлгоно..."
    ]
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
    reading: false,
    contentEn: [
      "As winter's grip begins to loosen and the first signs of spring appear on the horizon, Mongolian families prepare for their most cherished celebration: Tsagaan Sar, the White Moon...",
      "This is a time of renewal, forgiveness, and family reunion. Preparations begin weeks in advance, with families cleaning their homes, preparing traditional foods, and mending relationships...",
      "The celebration centers around respect for elders and the strengthening of family bonds. Younger generations visit their elders, offering gifts and receiving blessings for the year ahead...",
      "Traditional foods play a crucial role. The table is laden with buuz (steamed dumplings), airag (fermented mare's milk), and an abundance of dairy products symbolizing prosperity and abundance...",
      "Through the eyes of young Bataar, we experience the magic of Tsagaan Sar. He learns about his heritage, listens to stories of ancestors, and discovers the importance of gratitude and respect...",
      "As the celebration concludes, families look forward to the new year with hope and optimism, carrying forward traditions that have sustained their culture for centuries..."
    ],
    contentMn: [
      "Өвлийн хүйтэн аажмаар суларч, хаврын анхны шинж тэмдгүүд тэнгэрийн хаяанд гарч ирэхэд Монголын гэр бүлүүд хамгийн эрхэм баярынхаа бэлтгэлийг хийнэ: Цагаан сар, Цагаан сарны баяр...",
      "Энэ бол шинэчлэл, өршөөл, гэр бүлийн нэгдлийн цаг үе юм. Бэлтгэл хэдэн долоо хоногийн өмнөөс эхэлдэг бөгөөд гэр бүлүүд гэрээ цэвэрлэж, уламжлалт хоол хүнс бэлтгэж, харилцаагаа засдаг...",
      "Баяр ёслол нь ахмадыг хүндэтгэх, гэр бүлийн холбоог бэхжүүлэхэд төвлөрдөг. Залуу үе ахмадуудаа зочилж, бэлэг өргөж, ирэх жилийн адислалыг хүлээн авдаг...",
      "Уламжлалт хоол нь чухал үүрэг гүйцэтгэдэг. Ширээ нь бууз, айраг, баялаг чинээлэг байдлыг бэлэгддэг цагаан идээгээр дүүрэн байдаг...",
      "Бага Батаарын нүдээр бид Цагаан сарын ид шидийг мэдэрнэ. Тэр өөрийн өвийн талаар суралцаж, өвөг дээдсийн түүхийг сонсож, талархал, хүндэтгэлийн ач холбогдлыг олж мэднэ...",
      "Баяр дуусахад гэр бүлүүд шинэ жилд найдвар, өөдрөг байдлаар тэсэн ядан хүлээж, олон зууны турш соёлоо тэтгэж ирсэн уламжлалаа үргэлжлүүлэн авч явна..."
    ]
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
    reading: true,
    contentEn: [
      "Beneath the eternal blue sky, where eagles soar and clouds drift like thoughts across the mind, ancient wisdom speaks to those who listen...",
      "The philosophy of the steppe is not written in books but lived in daily actions. It teaches harmony with nature, respect for all living beings, and the understanding that we are but temporary visitors in this vast universe...",
      "A nomadic lifestyle demands flexibility, resilience, and deep observation. The philosopher-herder reads the weather in the behavior of animals, finds direction in the stars, and understands time through the cycles of seasons...",
      "This work explores the concept of 'tengri' - the eternal sky that watches over all. It is not merely a physical space but a spiritual dimension connecting earth and heaven, past and future...",
      "Through dialogues between a young seeker and a wise elder, we explore questions of existence, purpose, and meaning. What does it mean to live a good life? How do we find balance between individual desires and community needs?...",
      "The golden blue sky represents the perfect union of earth and heaven, material and spiritual, action and contemplation. It reminds us that wisdom comes not from books alone but from living in harmony with the world around us..."
    ],
    contentMn: [
      "Мөнхийн хөх тэнгэрийн доор, бүргэд нисч, үүл санаа бодол шиг оюун санаагаар урсаж байх газар, эртний мэргэн ухаан сонсогчдод хандан ярьдаг...",
      "Талын философи нь номонд бичигдээгүй, харин өдөр тутмын үйлдэлд амьдардаг. Энэ нь байгальтай эв найртай байх, бүх амьд биетийг хүндэтгэх, бид энэ өргөн уудам орчлонд түр зуурын зочин гэдгийг ойлгохыг заадаг...",
      "Нүүдлийн амьдралын хэв маяг нь уян хатан байдал, тэсвэр хатуужил, гүн ажиглалтыг шаарддаг. Философич малчин амьтдын зан байдлаас цаг агаарыг уншиж, одод дотроос чиглэл олж, улирлын мөчлөгөөр цаг хугацааг ойлгодог...",
      "Энэ бүтээл нь 'тэнгэр' гэсэн ойлголтыг судалдаг - бүгдийг харж байдаг мөнхийн тэнгэр. Энэ нь зөвхөн биет орон зай биш, харин газар тэнгэр, өнгөрсөн ба ирээдүйг холбосон сүнслэг хэмжээс юм...",
      "Залуу эрэлхийлэгч болон мэргэн ахмадын хоорондох яриа хэлцлээр бид оршихуй, зорилго, утга учрын асуудлуудыг судална. Сайн амьдрал гэж юу вэ? Хувь хүний хүсэл болон нийгмийн хэрэгцээний хооронд тэнцвэрийг хэрхэн олох вэ?...",
      "Алтан хөх тэнгэр нь газар тэнгэр, материаллаг ба сүнслэг, үйлдэл ба эргэцүүлэл хоёрын төгс нэгдлийг илэрхийлнэ. Энэ нь мэргэн ухаан зөвхөн номоос биш, харин эргэн тойрны ертөнцтэй эв найртай амьдрахаас ирдэг гэдгийг сануулдаг..."
    ]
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
    reading: false,
    contentEn: [
      "In the year of the Tiger, when the world was young and empires rose and fell like waves upon the shore, a child was born who would change the course of history...",
      "This sacred text, preserved through generations, tells the story of a people and their journey from scattered tribes to a unified nation. It speaks of courage, strategy, and the unbreakable bonds of loyalty...",
      "The narrative begins with the origins of the clans, tracing lineages back to mythical ancestors. We learn of the harsh realities of steppe life, where survival depended on strength, cunning, and unity...",
      "Through battles and alliances, betrayals and reconciliations, we witness the forging of a nation. The text reveals not just military campaigns but the social structures, laws, and values that held the empire together...",
      "Ancient wisdom is woven throughout: the importance of meritocracy, the value of religious tolerance, and the understanding that true strength comes from unity in diversity...",
      "This secret history is more than a chronicle of events; it is a testament to the enduring spirit of a people who, against all odds, created one of the largest empires the world has ever known..."
    ],
    contentMn: [
      "Барсын жил, дэлхий залуу байхад, эзэн гүрнүүд далайн долгион шиг хөгжиж, унаж байхад, түүхийн чиглэлийг өөрчлөх хүүхэд төржээ...",
      "Үе дамжин хадгалагдаж ирсэн энэ ариун бичвэр нь таралсан овог аймгуудаас нэгдсэн үндэстэн болтол ард түмний аялалын түүхийг өгүүлнэ. Энэ нь эр зориг, стратеги, үл хугарах үнэнчийн холбооны тухай ярьдаг...",
      "Өгүүллэг нь овог аймгуудын удам угсаанаас эхэлж, угсаа удмыг домогт өвөг дээдсийн хүртэл хайдаг. Бид талын амьдралын хатуу бодит байдлын тухай суралцдаг бөгөөд амь үлдэх нь хүч, овогт ухаан, нэгдмэл зоригт холбоотой байсан...",
      "Тулаан, эвсэл, урвалт, эв найрамдлын дундуур бид үндэстний төлөвшилтийг гэрчилнэ. Бичвэр нь зөвхөн цэргийн аян замчлал биш, харин эзэн гүрнийг нэгтгэж байсан нийгмийн бүтэц, хууль, үнэт зүйлсийг илчлэн харуулдаг...",
      "Эртний мэргэн ухаан бүх зүйлд уялдуулсан байдаг: чадвар чанарын чухал байдал, шашны хүрээцийн үнэ цэнэ, жинхэнэ хүч бол олон янзын нэгдмэлээс ирдэг гэдэг ойлголт...",
      "Энэ нууц түүх нь зөвхөн үйл явдлын түүх тэмдэглэл биш, харин бүх бодлогын эсрэг, дэлхийн хамгийн том эзэн гүрнүүдийн нэгийг бүтээсэн ард түмний үл хугарах сүнсний гэрчилгээ юм..."
    ]
  }
];

export default function ReadingPage() {
  const params = useParams();
  const router = useRouter();
  const { isEnglish, toggleLanguage } = useLanguageContext();
  const { theme, toggleTheme } = useThemeContext();
  
  const bookId = parseInt(params.id as string);
  const book = booksData.find(b => b.id === bookId);
  
  const [currentPage, setCurrentPage] = useState(1);
  const [fontSize, setFontSize] = useState(18);
  const [showSettings, setShowSettings] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  useEffect(() => {
    if (book) {
      const bookContent = isEnglish ? (book.contentEn || []) : (book.contentMn || []);
      const progress = Math.round((currentPage / (bookContent.length || 1)) * 100);
      setReadingProgress(progress);
      

      localStorage.setItem(`book-${bookId}-page`, currentPage.toString());
      localStorage.setItem(`book-${bookId}-progress`, progress.toString());
    }
  }, [currentPage, book, bookId, isEnglish]);

  useEffect(() => {
   
    const savedPage = localStorage.getItem(`book-${bookId}-page`);
    if (savedPage) {
      setCurrentPage(parseInt(savedPage));
    }
  }, [bookId]);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            {isEnglish ? 'Book not found' : 'Ном олдсонгүй'}
          </h1>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            {isEnglish ? 'Go Home' : 'Нүүр хуудас руу буцах'}
          </button>
        </div>
      </div>
    );
  }

  const title = isEnglish ? book.titleEn : book.titleMn;
  const author = isEnglish ? book.authorEn : book.authorMn;
  const content = isEnglish ? (book.contentEn || []) : (book.contentMn || []);
  const totalPages = content.length;

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const increaseFontSize = () => {
    if (fontSize < 28) setFontSize(fontSize + 2);
  };

  const decreaseFontSize = () => {
    if (fontSize > 12) setFontSize(fontSize - 2);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50'
    }`}>
  
      <header className={`sticky top-0 z-50 backdrop-blur-md shadow-lg transition-colors ${
        theme === 'dark' ? 'bg-gray-900/80' : 'bg-white/80'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                theme === 'dark' 
                  ? 'hover:bg-gray-800 text-gray-200' 
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <Home size={20} />
              <span className="hidden sm:inline">{isEnglish ? 'Home' : 'Нүүр'}</span>
            </button>

            <div className="flex-1 text-center px-4">
              <h1 className={`text-lg sm:text-xl md:text-2xl font-bold truncate ${
                theme === 'dark' ? 'text-white' : 'text-gray-800'
              }`}>
                {title}
              </h1>
              <p className={`text-xs sm:text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {author}
              </p>
            </div>

            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark' 
                  ? 'hover:bg-gray-800 text-gray-200' 
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              {showSettings ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <span className={`text-xs sm:text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {isEnglish ? 'Progress' : 'Явц'}: {readingProgress}%
              </span>
              <span className={`text-xs sm:text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {currentPage} / {totalPages}
              </span>
            </div>
            <div className={`w-full h-2 rounded-full overflow-hidden ${
              theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
            }`}>
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                style={{ width: `${readingProgress}%` }}
              />
            </div>
          </div>
        </div>
      </header>

    
      {showSettings && (
        <div className={`sticky top-[140px] z-40 backdrop-blur-md shadow-lg transition-colors ${
          theme === 'dark' ? 'bg-gray-800/95' : 'bg-white/95'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {isEnglish ? 'Font Size' : 'Үсгийн хэмжээ'}:
                </span>
                <button
                  onClick={decreaseFontSize}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    theme === 'dark' 
                      ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  }`}
                >
                  A-
                </button>
                <span className={`text-sm font-mono ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {fontSize}px
                </span>
                <button
                  onClick={increaseFontSize}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    theme === 'dark' 
                      ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                  }`}
                >
                  A+
                </button>
              </div>

              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  bookmarked
                    ? 'bg-amber-500 text-white'
                    : theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
              >
                <Bookmark size={18} fill={bookmarked ? 'currentColor' : 'none'} />
                <span className="text-sm">
                  {isEnglish ? 'Bookmark' : 'Тэмдэглэх'}
                </span>
              </button>

              <button
                onClick={toggleTheme}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  theme === 'dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                <span className="text-sm">
                  {theme === 'light' 
                    ? (isEnglish ? 'Dark' : 'Харанхуй') 
                    : (isEnglish ? 'Light' : 'Гэрэл')}
                </span>
              </button>

           
              <button
                onClick={toggleLanguage}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  theme === 'dark'
                    ? 'bg-purple-600 hover:bg-purple-700 text-white'
                    : 'bg-purple-600 hover:bg-purple-700 text-white'
                }`}
              >
                {isEnglish ? 'MN' : 'EN'}
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className={`rounded-2xl shadow-2xl p-6 sm:p-8 md:p-12 min-h-[60vh] transition-colors ${
          theme === 'dark' 
            ? 'bg-gray-800/50 backdrop-blur-sm' 
            : 'bg-white/70 backdrop-blur-sm'
        }`}>
          <div className="mb-6 sm:mb-8">
            <h2 className={`text-xl sm:text-2xl font-bold mb-2 ${
              theme === 'dark' ? 'text-purple-400' : 'text-purple-700'
            }`}>
              {isEnglish ? 'Chapter' : 'Бүлэг'} {currentPage}
            </h2>
            <div className={`h-1 w-20 rounded-full ${
              theme === 'dark' ? 'bg-purple-500' : 'bg-purple-600'
            }`} />
          </div>

          <div
            className={`leading-relaxed transition-all ${
              theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
            }`}
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.8' }}
          >
            {content[currentPage - 1]}
          </div>
        </div>

      
        <div className="flex items-center justify-between mt-8 gap-4">
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
            className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              currentPage === 1
                ? 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500'
                : theme === 'dark'
                ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl hover:scale-105'
                : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl hover:scale-105'
            }`}
          >
            <ChevronLeft size={20} />
            <span className="hidden sm:inline">{isEnglish ? 'Previous' : 'Өмнөх'}</span>
          </button>

          <div className={`text-center ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            <BookOpen size={24} className="mx-auto mb-1" />
            <p className="text-sm">
              {currentPage} / {totalPages}
            </p>
          </div>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              currentPage === totalPages
                ? 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500'
                : theme === 'dark'
                ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl hover:scale-105'
                : 'bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl hover:scale-105'
            }`}
          >
            <span className="hidden sm:inline">{isEnglish ? 'Next' : 'Дараах'}</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </main>
    </div>
  );
}
