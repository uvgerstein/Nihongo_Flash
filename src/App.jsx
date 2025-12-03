import { useState, useEffect } from 'react';
import { Plus, Shuffle, RotateCcw, ChevronLeft, ChevronRight, Book, Check, Save, Trash2, Upload, ArrowRight, Type, FileText, Sparkles } from 'lucide-react';

const JapaneseFlashcards = () => {
  // --- Initial Data ---
  const initialData = [
    // Verbs
    { id: 1, kanji: "知る", jp: "しる", romaji: "Shiru", en: "to know", category: "Verb" },
    { id: 2, kanji: "知らない", jp: "しらない", romaji: "Shiranai", en: "don't know", category: "Verb" },
    { id: 3, kanji: "分かりました", jp: "わかりました", romaji: "Wakarimashita", en: "understood", category: "Verb" },
    { id: 4, kanji: "する", jp: "する", romaji: "Suru", en: "to do", category: "Verb" },
    { id: 5, kanji: "行く", jp: "いく", romaji: "Iku", en: "to go", category: "Verb" },
    { id: 6, kanji: "飲む", jp: "のむ", romaji: "Nomu", en: "to drink", category: "Verb" },
    { id: 7, kanji: "寝る", jp: "ねる", romaji: "Neru", en: "to sleep", category: "Verb" },
    { id: 8, kanji: "話す", jp: "はなす / はなします", romaji: "Hanasu / Hanashimasu", en: "to speak", category: "Verb" },
    { id: 9, kanji: "知りません", jp: "しりません", romaji: "Shirimasen", en: "I don't know (polite)", category: "Verb" },
    { id: 10, kanji: "あげる", jp: "あげる", romaji: "Ageru", en: "to give", category: "Verb" },
    { id: 11, kanji: "運転する", jp: "うんてんする", romaji: "Unten suru", en: "to drive", category: "Verb" },
    { id: 12, kanji: "遊びます", jp: "あそびます", romaji: "Asobimasu", en: "to play", category: "Verb" },
    { id: 13, kanji: "歩きます", jp: "あるきます", romaji: "Arukimasu", en: "to walk", category: "Verb" },
    { id: 14, kanji: "言います", jp: "いいます", romaji: "Iimasu", en: "to say", category: "Verb" },
    { id: 15, kanji: "思います", jp: "おもいます", romaji: "Omoimasu", en: "to think", category: "Verb" },
    { id: 16, kanji: "買います", jp: "かいます", romaji: "Kaimasu", en: "to buy", category: "Verb" },
    { id: 17, kanji: "行きたい", jp: "いきたい", romaji: "Ikitai", en: "want to go", category: "Verb" },
    { id: 18, kanji: "しましょう", jp: "しましょう", romaji: "Shimashō", en: "let's do (it)", category: "Verb" },
    
    // Adjectives
    { id: 19, kanji: "辛い", jp: "からい", romaji: "Karai", en: "spicy", category: "Adjective" },
    { id: 20, kanji: "忙しい", jp: "いそがしい", romaji: "Isogashii", en: "busy", category: "Adjective" },
    { id: 21, kanji: "熱い", jp: "あつい", romaji: "Atsui", en: "hot", category: "Adjective" },
    { id: 22, kanji: "寒い", jp: "さむい", romaji: "Samui", en: "cold", category: "Adjective" },
    { id: 23, kanji: "美味しい", jp: "おいしい", romaji: "Oishii", en: "tasty", category: "Adjective" },
    { id: 24, kanji: "難しい", jp: "むずかしい", romaji: "Muzukashii", en: "difficult", category: "Adjective" },
    { id: 25, kanji: "悲しい", jp: "かなしい", romaji: "Kanashii", en: "sad", category: "Adjective" },
    { id: 26, kanji: "静か", jp: "しずか", romaji: "Shizuka", en: "quiet", category: "Adjective" },
    { id: 27, kanji: "良かった", jp: "よかった", romaji: "Yokatta", en: "great, relieved", category: "Adjective" },
    { id: 28, kanji: "下手", jp: "へた", romaji: "Heta", en: "bad at", category: "Adjective" },
    { id: 29, kanji: "有名", jp: "ゆうめい", romaji: "Yūmei", en: "famous", category: "Adjective" },
    { id: 30, kanji: "綺麗", jp: "きれい", romaji: "Kirei", en: "beautiful", category: "Adjective" },
    { id: 31, kanji: "凄い", jp: "すごい", romaji: "Sugoi", en: "amazing, great", category: "Adjective" },
    { id: 32, kanji: "凄く", jp: "すごく", romaji: "Sugoku", en: "very, extremely", category: "Adjective" },
    { id: 33, kanji: "羨ましい", jp: "うらやましい", romaji: "Urayamashii", en: "jealous", category: "Adjective" },
    { id: 34, kanji: "楽しい", jp: "たのしい", romaji: "Tanoshii", en: "fun, enjoyable", category: "Adjective" },

    // Nouns
    { id: 35, kanji: "何か", jp: "なにか", romaji: "Nanika", en: "something, some", category: "Noun" },
    { id: 36, kanji: "最近", jp: "さいきん", romaji: "Saikin", en: "recently, lately", category: "Noun" },
    { id: 37, kanji: "僕", jp: "ぼく", romaji: "Boku", en: "me (male)", category: "Noun" },
    { id: 38, kanji: "私", jp: "わたし", romaji: "Watashi", en: "me (neutral/fem)", category: "Noun" },
    { id: 39, kanji: "仕事", jp: "しごと", romaji: "Shigoto", en: "work", category: "Noun" },
    { id: 40, kanji: "皆さん", jp: "みなさん", romaji: "Mina-san", en: "everyone", category: "Noun" },
    { id: 41, kanji: "今日", jp: "きょう", romaji: "Kyō", en: "today", category: "Noun" },
    { id: 42, kanji: "雨", jp: "あめ", romaji: "Ame", en: "rain", category: "Noun" },
    { id: 43, kanji: "ここ", jp: "ここ", romaji: "Koko", en: "here", category: "Noun" },
    { id: 44, kanji: "これ", jp: "これ", romaji: "Kore", en: "this", category: "Noun" },
    { id: 45, kanji: "それ", jp: "それ", romaji: "Sore", en: "that", category: "Noun" },
    { id: 46, kanji: "海", jp: "うみ", romaji: "Umi", en: "the sea", category: "Noun" },
    { id: 47, kanji: "家", jp: "うち", romaji: "Uchi", en: "home / my place", category: "Noun" },
    { id: 48, kanji: "沢山", jp: "たくさん", romaji: "Takusan", en: "a lot, many", category: "Noun" },
    { id: 49, kanji: "音楽", jp: "おんがく", romaji: "Ongaku", en: "music", category: "Noun" },
    { id: 50, kanji: "人", jp: "ひと", romaji: "Hito", en: "person", category: "Noun" },
    { id: 51, kanji: "弁護士", jp: "べんごし", romaji: "Bengoshi", en: "lawyer", category: "Noun" },
    { id: 52, kanji: "親友", jp: "しんゆう", romaji: "Shinyū", en: "best friend", category: "Noun" },
    { id: 53, kanji: "朝ごはん", jp: "あさごはん", romaji: "Asagohan", en: "breakfast", category: "Noun" },
    { id: 54, kanji: "自分", jp: "じぶん", romaji: "Jibun", en: "myself", category: "Noun" },
    { id: 55, kanji: "朝", jp: "あさ", romaji: "Asa", en: "morning", category: "Noun" },
    { id: 56, kanji: "夜", jp: "よる", romaji: "Yoru", en: "evening", category: "Noun" },
    { id: 57, kanji: "天気", jp: "てんき", romaji: "Tenki", en: "weather", category: "Noun" },
    { id: 58, kanji: "雪", jp: "ゆき", romaji: "Yuki", en: "snow", category: "Noun" },
    { id: 59, kanji: "曇り", jp: "くもり", romaji: "Kumori", en: "cloudy", category: "Noun" },
    { id: 60, kanji: "晴れ", jp: "はれ", romaji: "Hare", en: "sunny", category: "Noun" },
    { id: 61, kanji: "鞄", jp: "かばん", romaji: "Kaban", en: "bag", category: "Noun" },
    { id: 62, kanji: "食べ物", jp: "たべもの", romaji: "Tabemono", en: "food", category: "Noun" },
    { id: 63, kanji: "野菜", jp: "やさい", romaji: "Yasai", en: "vegetables", category: "Noun" },
    { id: 64, kanji: "一番", jp: "いちばん", romaji: "Ichiban", en: "first / favorite", category: "Noun" },
    { id: 65, kanji: "半分", jp: "はんぶん", romaji: "Hanbun", en: "half", category: "Noun" },
    { id: 66, kanji: "完成", jp: "かんせい", romaji: "Kansei", en: "finished/completed", category: "Noun" },
    { id: 67, kanji: "切符", jp: "きっぷ", romaji: "Kippu", en: "ticket", category: "Noun" },
    { id: 68, kanji: "スマホ", jp: "スマホ", romaji: "Sumaho", en: "cellphone", category: "Noun" },
    
    // Others/Phrases
    { id: 69, kanji: "こんにちは", jp: "こんにちは", romaji: "Konnichiwa", en: "hello", category: "Other" },
    { id: 70, kanji: "あんまり", jp: "あんまり", romaji: "Anmari", en: "not much", category: "Other" },
    { id: 71, kanji: "らしい", jp: "らしい", romaji: "Rashii", en: "apparently, it seems", category: "Other" },
    { id: 72, kanji: "欲しい", jp: "ほしい", romaji: "Hoshii", en: "want", category: "Other" },
    { id: 73, kanji: "比べ", jp: "くらべ", romaji: "Kurabe", en: "compare", category: "Other" },
    { id: 74, kanji: "殆ど", jp: "ほとんど", romaji: "Hotondo", en: "almost", category: "Other" },
    { id: 75, kanji: "どうですか", jp: "どうですか", romaji: "Dō desu ka", en: "How about you?", category: "Other" },
    { id: 76, kanji: "だけ", jp: "だけ", romaji: "Dake", en: "only / a little", category: "Other" },
    { id: 77, kanji: "ぐらい", jp: "ぐらい", romaji: "Gurai", en: "(about) time/amount", category: "Other" },
    { id: 78, kanji: "次行きましょう", jp: "つぎ いきましょう", romaji: "Tsugi ikimashō", en: "keep going / let's go next", category: "Other" },
    { id: 79, kanji: "例えば", jp: "たとえば", romaji: "Tatoeba", en: "for example", category: "Other" },
    { id: 80, kanji: "今", jp: "いま", romaji: "Ima", en: "now", category: "Other" },
    { id: 81, kanji: "まだ", jp: "まだ", romaji: "Mada", en: "not yet", category: "Other" },
    { id: 82, kanji: "たまに", jp: "たまに", romaji: "Tamani", en: "sometimes / occasionally", category: "Other" },
    { id: 83, kanji: "かかります", jp: "かかります", romaji: "Kakarimasu", en: "it takes (time/money)", category: "Other" },
    { id: 84, kanji: "昨日", jp: "きのう", romaji: "Kinō", en: "yesterday", category: "Other" },
    { id: 85, kanji: "明日", jp: "あした", romaji: "Ashita", en: "tomorrow", category: "Other" },
    { id: 86, kanji: "ゆっくり", jp: "ゆっくり", romaji: "Yukkuri", en: "slowly", category: "Other" },
  ];

  // --- State ---
  const [cards, setCards] = useState(() => {
    const savedCards = localStorage.getItem('sakura-cards-data');
    if (savedCards) {
      try {
        return JSON.parse(savedCards);
      } catch (e) {
        console.error("Failed to parse saved cards", e);
        return initialData;
      }
    }
    return initialData;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [viewMode, setViewMode] = useState('welcome'); // 'welcome', 'study', 'list', 'add'
  const [filterCategory, setFilterCategory] = useState('All');
  
  // New Card Form State
  const [newCard, setNewCard] = useState({ kanji: '', jp: '', romaji: '', en: '', category: 'Noun' });
  
  // Import State
  const [importText, setImportText] = useState('');
  const [parsedCards, setParsedCards] = useState([]);

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('sakura-cards-data', JSON.stringify(cards));
  }, [cards]);

  // Auto-shuffle on mount to prevent repetition
  useEffect(() => {
    setCards(prev => {
      const shuffled = [...prev];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
  }, []);

  // --- Derived State ---
  const filteredCards = filterCategory === 'All' 
    ? cards 
    : cards.filter(card => card.category === filterCategory);

  const currentCard = filteredCards.length > 0 ? filteredCards[currentIndex] : null;

  // --- Handlers ---
  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }, 200);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 200);
  };

  const handleShuffle = () => {
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleReset = () => {
    if(window.confirm("This will reset your deck to the original words and remove your custom additions. Are you sure?")) {
        setCards(initialData);
        setCurrentIndex(0);
        setIsFlipped(false);
    }
  };
  
  const handleDeleteCard = (id) => {
    if(window.confirm("Delete this card?")) {
      const updatedCards = cards.filter(c => c.id !== id);
      setCards(updatedCards);
    }
  }

  const handleAddCard = (e) => {
    e.preventDefault();
    const cardToAdd = {
      id: Date.now(),
      ...newCard,
      // Fallback kanji to hiragana if not provided
      kanji: newCard.kanji || newCard.jp
    };
    setCards([...cards, cardToAdd]);
    setNewCard({ kanji: '', jp: '', romaji: '', en: '', category: 'Noun' });
    alert('Card Added Successfully!');
  };

  const handleBulkImport = () => {
    if (!importText.trim()) return;
    
    const lines = importText.split('\n');
    const newCards = [];
    
    lines.forEach(line => {
      if (!line.trim()) return;
      // Attempt to parse "Japanese - Romaji - English" or similar
      // Supports separators: " - ", " – ", ": ", "\t", ","
      
      // Try to detect format with Kanji: Kanji - Hiragana - Romaji - English
      let parts = line.split(/[-–:\t,]+/).map(s => s.trim()).filter(s => s.length > 0);
      
      if (parts.length >= 4) {
         newCards.push({
           id: `temp-${Date.now()}-${Math.random()}`,
           kanji: parts[0],
           jp: parts[1],
           romaji: parts[2],
           en: parts.slice(3).join(', '), 
           category: 'Other' 
         });
      } else if (parts.length === 3) {
         // Assume: Hiragana/Kanji - Romaji - English (Standard old format)
         newCards.push({
           id: `temp-${Date.now()}-${Math.random()}`,
           kanji: parts[0], // Set kanji same as input
           jp: parts[0],    // Set reading same as input (user can edit later)
           romaji: parts[1],
           en: parts[2],
           category: 'Other' 
         });
      } else if (parts.length === 2) {
         newCards.push({
           id: `temp-${Date.now()}-${Math.random()}`,
           kanji: parts[0],
           jp: parts[0],
           romaji: '',
           en: parts[1],
           category: 'Other'
         });
      }
    });
    
    setParsedCards(newCards);
  };

  const confirmImport = () => {
    const newCards = parsedCards.map(c => ({ ...c, id: Date.now() + Math.random() }));
    setCards([...cards, ...newCards]);
    setParsedCards([]);
    setImportText('');
    alert(`Successfully imported ${newCards.length} cards!`);
    setViewMode('list');
  };

  // --- Category Change Handler ---
  const changeCategory = (cat) => {
    setFilterCategory(cat);
    setCurrentIndex(0);
    setIsFlipped(false);
    setViewMode('study');
  };

  // --- Main Render Components ---

  const WelcomeView = () => (
    <div className="flex flex-col items-center justify-center min-h-[70vh] animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-pink-100 max-w-lg w-full text-center mx-4">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <img 
              src="/yuvi.jpg" 
              alt="Yuvi" 
              className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-pink-200"
            />
            <div className="absolute -bottom-2 -right-2 bg-pink-500 p-2 rounded-full shadow-md">
              <Book className="text-white w-5 h-5" />
            </div>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-sans tracking-tight">
          Yuvi&apos;s Nihongo
          <span className="block text-pink-500 mt-1">Flash Cards</span>
        </h1>
        
        <p className="text-gray-500 text-lg mb-10 leading-relaxed">
          Your personal space to master Japanese vocabulary. <br/>
          <span className="text-sm font-medium bg-pink-50 text-pink-600 px-3 py-1 rounded-full mt-2 inline-block">
            {cards.length} words in deck
          </span>
        </p>
        
        <div className="space-y-4">
          <button 
            onClick={() => setViewMode('study')}
            className="w-full py-4 bg-pink-600 text-white font-bold rounded-xl shadow-lg hover:bg-pink-700 hover:shadow-pink-300/50 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3 text-lg group"
          >
            <Sparkles className="group-hover:animate-spin-slow" /> Start Studying
          </button>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setViewMode('list')}
              className="py-3 bg-white border-2 border-gray-100 text-gray-600 font-bold rounded-xl hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600 transition-all flex items-center justify-center gap-2"
            >
              <Book size={18} /> Dictionary
            </button>
            <button 
              onClick={() => setViewMode('add')}
              className="py-3 bg-white border-2 border-gray-100 text-gray-600 font-bold rounded-xl hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Words
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const StudyView = () => (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto min-h-[500px]">
      {filteredCards.length === 0 ? (
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
          <p className="text-gray-500 mb-4">No cards found in this category.</p>
          <button 
            onClick={() => setFilterCategory('All')}
            className="text-pink-600 font-bold hover:underline"
          >
            Show All Cards
          </button>
        </div>
      ) : (
        <>
          {/* Progress Bar */}
          <div className="w-full mb-6 flex justify-between items-center text-sm text-gray-500 font-medium">
            <span>Card {currentIndex + 1} of {filteredCards.length}</span>
            <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs">
              {currentCard.category}
            </span>
          </div>

          {/* Flashcard Area */}
          <div className="relative w-full aspect-[4/5] perspective-1000 cursor-pointer group mb-6">
            <div 
              className={`w-full h-full relative preserve-3d transition-all duration-500 ease-in-out transform ${isFlipped ? 'rotate-y-180' : ''}`}
              onClick={handleFlip}
            >
              {/* Front of Card */}
              <div className="absolute inset-0 backface-hidden bg-white border-2 border-pink-100 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center hover:border-pink-300 transition-colors">
                <div className="flex-1 flex flex-col items-center justify-center">
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-sans leading-tight">
                    {/* Display Kanji with Hiragana (Furigana) above */}
                    {currentCard.kanji && currentCard.kanji !== currentCard.jp ? (
                      <div className="flex flex-col items-center">
                        <span className="text-lg md:text-xl text-gray-500 font-medium mb-1">{currentCard.jp}</span>
                        <span>{currentCard.kanji}</span>
                      </div>
                    ) : (
                      <span>{currentCard.jp}</span>
                    )}
                  </h2>
                  <p className="text-lg text-gray-400 font-medium tracking-widest uppercase mt-2">Japanese</p>
                </div>
                <div className="mt-4 text-gray-300 text-sm flex items-center gap-1">
                  <RotateCcw size={14} /> Tap to flip
                </div>
              </div>

              {/* Back of Card */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-pink-50 border-2 border-pink-200 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center">
                <div className="flex-1 flex flex-col items-center justify-center">
                  <h3 className="text-2xl font-bold text-pink-600 mb-2 font-serif">{currentCard.romaji}</h3>
                  <div className="w-16 h-1 bg-pink-200 rounded-full my-4"></div>
                  <p className="text-xl text-gray-700 font-medium">{currentCard.en}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4 justify-center">
            <button 
              onClick={handlePrev}
              className="p-4 bg-white text-gray-600 rounded-full shadow-md hover:bg-gray-50 hover:shadow-lg transition-all active:scale-95"
              aria-label="Previous Card"
            >
              <ChevronLeft size={24} />
            </button>

            <button 
              onClick={handleShuffle}
              className="px-6 py-4 bg-pink-100 text-pink-600 rounded-full shadow-md hover:bg-pink-200 hover:shadow-lg transition-all active:scale-95 flex items-center gap-2 font-bold"
              title="Shuffle Deck"
            >
              <Shuffle size={20} /> Shuffle
            </button>

            <button 
              onClick={handleNext}
              className="p-4 bg-pink-600 text-white rounded-full shadow-lg hover:bg-pink-700 hover:shadow-xl transition-all active:scale-95"
              aria-label="Next Card"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </>
      )}
    </div>
  );

  const AddWordsView = () => {
    const [activeTab, setActiveTab] = useState('form');

    return (
      <div className="w-full max-w-md mx-auto bg-white p-6 rounded-2xl shadow-lg border border-pink-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Plus className="text-pink-500" /> Add New Words
        </h2>
        
        {/* Sub-tabs */}
        <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-xl">
            <button
                onClick={() => setActiveTab('form')}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'form' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                <Type size={16} /> Manual Form
            </button>
            <button
                onClick={() => setActiveTab('import')}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'import' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
                <FileText size={16} /> Bulk Import
            </button>
        </div>

        {activeTab === 'form' ? (
            <form onSubmit={handleAddCard} className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Kanji (Optional)</label>
                <input 
                    type="text" 
                    value={newCard.kanji}
                    onChange={(e) => setNewCard({...newCard, kanji: e.target.value})}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-300 outline-none transition-all"
                    placeholder="e.g. 食べる"
                />
                </div>
                <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Hiragana (Reading)</label>
                <input 
                    required
                    type="text" 
                    value={newCard.jp}
                    onChange={(e) => setNewCard({...newCard, jp: e.target.value})}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-300 outline-none transition-all"
                    placeholder="e.g. たべる"
                />
                </div>
                <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Romaji</label>
                <input 
                    required
                    type="text" 
                    value={newCard.romaji}
                    onChange={(e) => setNewCard({...newCard, romaji: e.target.value})}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-300 outline-none transition-all"
                    placeholder="e.g. Taberu"
                />
                </div>
                <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Meaning (English)</label>
                <input 
                    required
                    type="text" 
                    value={newCard.en}
                    onChange={(e) => setNewCard({...newCard, en: e.target.value})}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-300 outline-none transition-all"
                    placeholder="e.g. To eat"
                />
                </div>
                <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
                <select 
                    value={newCard.category}
                    onChange={(e) => setNewCard({...newCard, category: e.target.value})}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-300 outline-none bg-white"
                >
                    <option value="Noun">Noun</option>
                    <option value="Verb">Verb</option>
                    <option value="Adjective">Adjective</option>
                    <option value="Other">Other</option>
                </select>
                </div>
                <button 
                type="submit" 
                className="w-full py-3 bg-pink-600 text-white font-bold rounded-xl shadow-md hover:bg-pink-700 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                <Save size={18} /> Save Card
                </button>
            </form>
        ) : (
            <div className="animate-in fade-in slide-in-from-bottom-2">
                {parsedCards.length === 0 ? (
                    <>
                    <p className="text-sm text-gray-500 mb-4">
                        Paste a list of words. <br/>
                        Format: <strong>Kanji - Hiragana - Romaji - English</strong> <br/>
                        <span className="text-xs text-gray-400">(Or just Japanese - Romaji - English)</span>
                    </p>
                    <textarea
                        value={importText}
                        onChange={(e) => setImportText(e.target.value)}
                        className="w-full h-40 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-300 focus:border-pink-300 outline-none transition-all mb-4 text-sm font-mono"
                        placeholder={`Example:
食べる - たべる - Taberu - to eat
行く - いく - Iku - to go`}
                    />
                    <button 
                        onClick={handleBulkImport}
                        disabled={!importText.trim()}
                        className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-md hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Upload size={18} /> Parse Text
                    </button>
                    </>
                ) : (
                    <div className="animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-gray-700">Preview ({parsedCards.length} cards)</h3>
                        <button onClick={() => setParsedCards([])} className="text-xs text-gray-400 hover:text-gray-600">Clear</button>
                    </div>
                    
                    <div className="max-h-60 overflow-y-auto border border-gray-100 rounded-xl mb-4 bg-gray-50 p-2">
                        {parsedCards.map((card, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 border-b border-gray-200 last:border-0 text-sm">
                            <div className="flex flex-col">
                                <span className="font-bold text-gray-800">{card.kanji || card.jp}</span>
                                {card.kanji && card.kanji !== card.jp && (
                                    <span className="text-xs text-gray-400">{card.jp}</span>
                                )}
                            </div>
                            <ArrowRight size={12} className="text-gray-400 mx-2"/>
                            <span className="text-gray-600 truncate flex-1">{card.en}</span>
                            <span className="text-[10px] bg-white border px-1 rounded text-gray-400">{card.category}</span>
                        </div>
                        ))}
                    </div>
                    
                    <button 
                        onClick={confirmImport}
                        className="w-full py-3 bg-pink-600 text-white font-bold rounded-xl shadow-md hover:bg-pink-700 transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        <Check size={18} /> Confirm & Add to Deck
                    </button>
                    </div>
                )}
            </div>
        )}
      </div>
    );
  };

  const ListView = () => (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-lg border border-pink-100 overflow-hidden flex flex-col max-h-[600px]">
      <div className="p-4 border-b border-gray-100 bg-pink-50 flex justify-between items-center">
        <div>
            <h2 className="text-xl font-bold text-gray-800">My Vocabulary List</h2>
            <p className="text-sm text-gray-500">{cards.length} words total</p>
        </div>
        <button onClick={handleReset} className="text-xs text-red-400 hover:text-red-600 underline">Reset to Default</button>
      </div>
      <div className="overflow-y-auto p-2">
        {/* Always display List View sorted by ID so it's tidy even if study deck is shuffled */}
        {[...cards].sort((a, b) => a.id - b.id).map((card, idx) => (
          <div key={idx} className="flex justify-between items-center p-3 border-b border-gray-50 hover:bg-pink-50 rounded-lg transition-colors group">
            <div>
              <p className="font-bold text-gray-800 text-lg">{card.kanji || card.jp}</p>
              {card.kanji && card.kanji !== card.jp && (
                  <p className="text-xs text-pink-500">{card.jp}</p>
              )}
              <p className="text-xs text-gray-400">{card.romaji}</p>
            </div>
            <div className="text-right flex items-center gap-3">
              <div>
                <p className="text-sm text-gray-700">{card.en}</p>
                <span className="text-[10px] uppercase font-bold text-pink-400 bg-pink-50 px-2 py-0.5 rounded-full">{card.category}</span>
              </div>
              <button 
                onClick={() => handleDeleteCard(card.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white font-sans text-gray-800 p-4 md:p-8">
      
      {/* Header - Only show when NOT in welcome mode */}
      {viewMode !== 'welcome' && (
        <header className="max-w-2xl mx-auto flex flex-col md:flex-row justify-between items-center mb-8 gap-4 animate-in fade-in slide-in-from-top-4">
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => setViewMode('welcome')}
          >
            <Book className="text-pink-600 group-hover:scale-110 transition-transform" size={32} />
            <div>
              <h1 className="text-xl font-bold text-gray-800 tracking-tight group-hover:text-pink-600 transition-colors">Yuvi&apos;s Nihongo</h1>
              <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wide">Flash Cards</p>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <div className="flex bg-white p-1 rounded-full shadow-sm border border-gray-200 overflow-x-auto max-w-full">
            {['study', 'list', 'add'].map((mode) => (
              <button 
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all capitalize whitespace-nowrap ${viewMode === mode ? 'bg-pink-100 text-pink-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {mode === 'add' ? 'Add Words' : mode}
              </button>
            ))}
          </div>
        </header>
      )}

      {/* Category Filter (Only visible in Study/List mode) */}
      {(viewMode === 'study' || viewMode === 'list') && (
        <div className="max-w-md mx-auto mb-6 flex justify-center gap-2 flex-wrap animate-in fade-in slide-in-from-top-2">
          {['All', 'Verb', 'Adjective', 'Noun', 'Other'].map(cat => (
            <button
              key={cat}
              onClick={() => changeCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${filterCategory === cat ? 'bg-pink-600 text-white border-pink-600' : 'bg-white text-gray-600 border-gray-200 hover:border-pink-300'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Main Content Area */}
      <main className="max-w-2xl mx-auto">
        {viewMode === 'welcome' && <WelcomeView />}
        {viewMode === 'study' && <StudyView />}
        {viewMode === 'list' && <ListView />}
        {viewMode === 'add' && <AddWordsView />}
      </main>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default JapaneseFlashcards;
