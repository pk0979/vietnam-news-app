import React, { useState, useEffect } from 'react';
import { 
  Search, Menu, Bell, User, ChevronRight, Clock, 
  Share2, Bookmark, ArrowLeft, TrendingUp, Filter,
  Play, Pause, Square, Volume2, ExternalLink, Loader2,
  Settings, Globe
} from 'lucide-react';

// --- CONFIGURATION: ĐA NGUỒN BÁO ---
const SOURCES = {
  'VNExpress': {
    id: 'VNExpress',
    name: 'VNExpress',
    selector: 'p.Normal', // Cấu trúc HTML đặc thù của VNE
    categories: {
      'Trang chủ': 'https://vnexpress.net/rss/tin-moi-nhat.rss',
      'Thời sự': 'https://vnexpress.net/rss/thoi-su.rss',
      'Thế giới': 'https://vnexpress.net/rss/the-gioi.rss',
      'Kinh doanh': 'https://vnexpress.net/rss/kinh-doanh.rss',
      'Thể thao': 'https://vnexpress.net/rss/the-thao.rss',
      'Giải trí': 'https://vnexpress.net/rss/giai-tri.rss'
    }
  },
  'TuoiTre': {
    id: 'TuoiTre',
    name: 'Tuổi Trẻ',
    selector: '.detail-content p, .detail-c p', // Cấu trúc HTML của Tuổi Trẻ
    categories: {
      'Trang chủ': 'https://tuoitre.vn/rss/tin-moi-nhat.rss',
      'Thời sự': 'https://tuoitre.vn/rss/thoi-su.rss',
      'Thế giới': 'https://tuoitre.vn/rss/the-gioi.rss',
      'Kinh doanh': 'https://tuoitre.vn/rss/kinh-doanh.rss',
      'Thể thao': 'https://tuoitre.vn/rss/the-thao.rss',
      'Giải trí': 'https://tuoitre.vn/rss/giai-tri.rss'
    }
  },
  'ThanhNien': {
    id: 'ThanhNien',
    name: 'Thanh Niên',
    selector: '.detail-content p, .cms-body p', // Cấu trúc HTML của Thanh Niên
    categories: {
      'Trang chủ': 'https://thanhnien.vn/rss/home.rss',
      'Thời sự': 'https://thanhnien.vn/rss/thoi-su.rss',
      'Thế giới': 'https://thanhnien.vn/rss/the-gioi.rss',
      'Kinh doanh': 'https://thanhnien.vn/rss/kinh-te.rss',
      'Thể thao': 'https://thanhnien.vn/rss/the-thao.rss',
      'Giải trí': 'https://thanhnien.vn/rss/giai-tri.rss'
    }
  }
};

const COMMON_CATEGORIES = Object.keys(SOURCES['VNExpress'].categories);

const formatTime = (dateString) => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Gần đây";
  return date.toLocaleString('vi-VN', { 
    hour: '2-digit', minute: '2-digit', 
    day: '2-digit', month: '2-digit', year: 'numeric' 
  });
};

// --- COMPONENTS ---

// 1. Header Navigation
const Header = ({ activeTab, setActiveTab, activeSource, setActiveSource, onHomeClick }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="lg:hidden p-2 text-gray-600 hover:text-blue-600">
            <Menu size={24} />
          </button>
          <div 
            className="text-3xl font-black text-blue-700 tracking-tighter cursor-pointer flex items-center gap-1"
            onClick={onHomeClick}
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xl">
              N
            </div>
            NewsVN
          </div>
        </div>
        
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Tìm kiếm tin tức..." 
              className="w-full bg-gray-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          </div>
        </div>

        <div className="flex items-center space-x-3 md:space-x-5">
          {/* Bộ lọc Nguồn Báo */}
          <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-3 py-1.5">
            <Globe size={16} className="text-gray-500 mr-2" />
            <select 
              value={activeSource}
              onChange={(e) => {
                setActiveSource(e.target.value);
                onHomeClick();
              }}
              className="bg-transparent text-sm font-semibold text-gray-700 outline-none cursor-pointer"
            >
              {Object.values(SOURCES).map(src => (
                <option key={src.id} value={src.id}>{src.name}</option>
              ))}
            </select>
          </div>
          
          <button className="text-gray-600 hover:text-blue-600 transition-colors">
            <Bell size={22} />
          </button>
          <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
            <User size={22} />
            <span className="hidden md:inline font-medium text-sm">Đăng nhập</span>
          </button>
        </div>
      </div>

      {/* Hiển thị chọn nguồn báo trên Mobile */}
      <div className="sm:hidden px-4 py-2 border-t border-gray-50 flex items-center justify-between bg-gray-50">
        <span className="text-sm text-gray-600 font-medium">Nguồn báo:</span>
        <select 
          value={activeSource}
          onChange={(e) => {
            setActiveSource(e.target.value);
            onHomeClick();
          }}
          className="bg-white border border-gray-200 rounded px-2 py-1 text-sm font-semibold text-blue-700 outline-none"
        >
          {Object.values(SOURCES).map(src => (
            <option key={src.id} value={src.id}>{src.name}</option>
          ))}
        </select>
      </div>

      <nav className="container mx-auto px-4 overflow-x-auto hide-scrollbar border-t border-gray-100">
        <ul className="flex space-x-8 py-3 whitespace-nowrap">
          {COMMON_CATEGORIES.map(category => (
            <li key={category}>
              <button 
                onClick={() => {
                  setActiveTab(category);
                  onHomeClick();
                }}
                className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                  activeTab === category 
                    ? 'text-blue-700 border-b-2 border-blue-700 pb-1' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

// 2. Article Detail View
const ArticleDetail = ({ article, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [fullContent, setFullContent] = useState([]);
  const [isLoadingContent, setIsLoadingContent] = useState(true);
  
  // Tùy chỉnh AI Voice State
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Tải danh sách giọng đọc từ trình duyệt
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      // Ưu tiên lọc giọng Tiếng Việt
      const viVoices = availableVoices.filter(v => v.lang.includes('vi'));
      const voiceList = viVoices.length > 0 ? viVoices : availableVoices;
      setVoices(voiceList);
      if (voiceList.length > 0 && !selectedVoice) {
        setSelectedVoice(voiceList[0].name);
      }
    };

    loadVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    const fetchFullContent = async () => {
      setIsLoadingContent(true);
      try {
        const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(article.link)}`);
        const data = await response.json();
        
        const parser = new DOMParser();
        const doc = parser.parseFromString(data.contents, 'text/html');
        
        // Sử dụng Selector tương ứng với nguồn báo được chọn
        const paragraphs = doc.querySelectorAll(article.selector);
        const extractedText = Array.from(paragraphs)
          .map(p => p.textContent.trim())
          .filter(text => text.length > 0);

        if (extractedText.length > 0) {
          setFullContent(extractedText);
        } else {
          setFullContent(["Hệ thống không thể bóc tách nội dung chi tiết của bài báo này từ mã nguồn. Vui lòng đọc tại link gốc."]);
        }
      } catch (error) {
        console.error("Lỗi khi bóc tách dữ liệu: ", error);
        setFullContent(["Đã xảy ra lỗi mạng khi trích xuất nội dung chi tiết."]);
      } finally {
        setIsLoadingContent(false);
      }
    };

    if (article) fetchFullContent();

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
    }
  }, [article]);

  const handlePlay = () => {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt của bạn không hỗ trợ chức năng đọc văn bản.');
      return;
    }

    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    window.speechSynthesis.cancel(); 
    
    const textToRead = `${article.title}. ${article.summary}. ${fullContent.join('. ')}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    
    utterance.lang = 'vi-VN';
    utterance.rate = playbackRate;

    // Gán giọng đọc đã chọn
    if (selectedVoice) {
      const voiceObj = voices.find(v => v.name === selectedVoice);
      if (voiceObj) utterance.voice = voiceObj;
    }
    
    utterance.onend = () => { setIsPlaying(false); setIsPaused(false); };
    utterance.onerror = () => { setIsPlaying(false); setIsPaused(false); };

    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
    }
  };

  // Cập nhật tốc độ đọc khi đang phát
  const handleRateChange = (newRate) => {
    setPlaybackRate(newRate);
    if (isPlaying) {
      handleStop();
      setTimeout(() => handlePlay(), 100);
    }
  };

  // Cập nhật giọng đọc khi đang phát
  const handleVoiceChange = (voiceName) => {
    setSelectedVoice(voiceName);
    if (isPlaying) {
      handleStop();
      setTimeout(() => handlePlay(), 100);
    }
  };

  if (!article) return null;

  return (
    <article className="max-w-4xl mx-auto py-8 px-4 bg-white rounded-xl shadow-sm mt-6 mb-12">
      <button 
        onClick={onBack}
        className="flex items-center text-blue-600 hover:text-blue-800 font-medium mb-6 transition-colors"
      >
        <ArrowLeft size={18} className="mr-1" /> Trở về danh sách
      </button>

      <div className="flex items-center space-x-2 mb-4">
        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {article.category}
        </span>
        <span className="text-gray-500 text-sm flex items-center">
          <Clock size={14} className="mr-1" /> {article.time}
        </span>
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
        {article.title}
      </h1>

      <div className="flex items-center justify-between border-y border-gray-100 py-3 mb-6">
        <div className="flex items-center text-sm">
          <span className="font-semibold text-blue-600 mr-4 border border-blue-200 px-2 py-1 rounded bg-blue-50">
            Nguồn: {article.source}
          </span>
          <span className="text-gray-500">Tác giả: {article.author}</span>
        </div>
        <div className="flex space-x-3">
          <button className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 text-gray-600 transition-colors">
            <Bookmark size={18} />
          </button>
          <button className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 text-gray-600 transition-colors">
            <Share2 size={18} />
          </button>
        </div>
      </div>

      {/* AI Voice Player Widget Nâng Cấp */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl mb-8 border border-blue-100 shadow-sm transition-all">
        <div className="flex items-center justify-between">
          <div className="flex items-center text-blue-800 font-medium">
            <div className="bg-blue-200 p-2 rounded-lg mr-3">
              <Volume2 size={20} className="text-blue-700" />
            </div>
            <div>
              <span className="block text-sm font-bold">Trợ lý Đọc Báo AI</span>
              <span className="block text-xs text-blue-600 font-normal">Nghe toàn văn bản tin này</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setShowVoiceSettings(!showVoiceSettings)}
              className="p-2 text-blue-500 hover:bg-blue-100 rounded-full transition-colors"
              title="Cài đặt giọng đọc"
            >
              <Settings size={18} />
            </button>
            <div className="flex space-x-2 border-l border-blue-200 pl-3">
              {!isPlaying ? (
                <button onClick={handlePlay} className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow-md transition-all">
                  <Play size={18} className="ml-1" />
                </button>
              ) : (
                <button onClick={handlePause} className="flex items-center justify-center w-10 h-10 bg-amber-500 text-white rounded-full hover:bg-amber-600 shadow-md transition-all">
                  <Pause size={18} />
                </button>
              )}
              {(isPlaying || isPaused) && (
                <button onClick={handleStop} className="flex items-center justify-center w-10 h-10 bg-red-500 text-white rounded-full hover:bg-red-600 shadow-md transition-all">
                  <Square size={16} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Panel Tùy chỉnh Giọng đọc & Tốc độ */}
        {showVoiceSettings && (
          <div className="mt-4 pt-4 border-t border-blue-100 grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
            <div>
              <label className="block text-xs font-semibold text-blue-800 mb-1">Chọn Giọng Đọc (Phụ thuộc thiết bị):</label>
              <select 
                value={selectedVoice}
                onChange={(e) => handleVoiceChange(e.target.value)}
                className="w-full bg-white border border-blue-200 rounded p-1.5 text-sm outline-none focus:border-blue-500"
              >
                {voices.length > 0 ? (
                  voices.map((v, i) => (
                    <option key={i} value={v.name}>{v.name} ({v.lang})</option>
                  ))
                ) : (
                  <option>Đang tải giọng đọc...</option>
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-blue-800 mb-1">Tốc độ đọc: {playbackRate}x</label>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-blue-600">Chậm</span>
                <input 
                  type="range" 
                  min="0.5" max="2" step="0.1" 
                  value={playbackRate}
                  onChange={(e) => handleRateChange(parseFloat(e.target.value))}
                  className="w-full accent-blue-600"
                />
                <span className="text-xs text-blue-600">Nhanh</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <img 
        src={article.imageUrl} 
        alt={article.title} 
        className="w-full h-auto max-h-[500px] object-cover rounded-xl mb-8 shadow-sm"
      />

      <div className="prose max-w-none text-gray-800 leading-loose text-lg">
        {isLoadingContent ? (
          <div className="flex flex-col items-center justify-center py-12 text-blue-600">
            <Loader2 size={36} className="animate-spin mb-4" />
            <p className="text-sm font-medium text-gray-500">Đang trích xuất nội dung chi tiết từ {article.source}...</p>
          </div>
        ) : (
          <>
            <p className="font-bold mb-6">{article.summary}</p>
            {fullContent.map((paragraph, idx) => (
              <p key={idx} className="mb-4">{paragraph}</p>
            ))}
          </>
        )}
        
        <div className="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-xl text-center">
          <p className="text-gray-600 mb-4">
            Bản quyền bài viết thuộc về {article.source}. Vui lòng truy cập trang gốc để xem các media đi kèm.
          </p>
          <a 
            href={article.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Đọc bài viết trên {article.source} <ExternalLink size={18} className="ml-2" />
          </a >
        </div>
      </div>
    </article>
  );
};

// 3. Main App Component
export default function App() {
  const [activeSource, setActiveSource] = useState('VNExpress'); // Mặc định là VNExpress
  const [activeTab, setActiveTab] = useState('Trang chủ');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const sourceData = SOURCES[activeSource];
        const rssUrl = sourceData.categories[activeTab];
        
        const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`);
        const data = await response.json();
        
        if (data.status === 'ok') {
          const parsedNews = data.items.map((item, index) => {
            // Logic bắt hình ảnh tương thích với nhiều báo
            const imgRegex = /<img[^>]+src="([^">]+)"/;
            const match = item.description.match(imgRegex) || item.content.match(imgRegex);
            const imageUrl = match 
              ? match[1] 
              : 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'; 

            const cleanSummary = item.description.replace(/<[^>]+>/g, '').trim() || "Bấm để đọc chi tiết...";

            return {
              id: item.guid || String(index),
              category: activeTab,
              title: item.title,
              summary: cleanSummary,
              author: item.author || 'Tòa soạn',
              source: sourceData.name, // Lấy tên báo
              selector: sourceData.selector, // Kèm theo bộ nhận diện HTML
              time: formatTime(item.pubDate),
              imageUrl: imageUrl,
              link: item.link,
              isFeatured: index < 2 
            };
          });
          setNewsList(parsedNews);
        }
      } catch (error) {
        console.error("Lỗi khi tải tin tức: ", error);
        setNewsList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [activeTab, activeSource]); // Chạy lại khi đổi nguồn hoặc đổi danh mục

  const featuredNews = newsList.filter(n => n.isFeatured);
  const regularNews = newsList.filter(n => !n.isFeatured);
  const trendingNews = newsList.slice(2, 6); // Lấy tin từ số 3 đến 6 làm trending

  const handleReadArticle = (article) => setSelectedArticle(article);
  const handleGoHome = () => setSelectedArticle(null);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        activeSource={activeSource}
        setActiveSource={setActiveSource}
        onHomeClick={handleGoHome}
      />

      <main className="container mx-auto px-4 py-8">
        {selectedArticle ? (
          <ArticleDetail 
            article={selectedArticle} 
            onBack={() => setSelectedArticle(null)} 
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <div className="lg:col-span-8 xl:col-span-9 space-y-8">
              <div className="flex items-center text-xl font-bold border-l-4 border-blue-600 pl-3">
                Cập nhật: <span className="text-blue-700 ml-2 uppercase">{activeTab}</span>
                <span className="ml-2 text-gray-400 font-medium text-sm">từ báo {SOURCES[activeSource].name}</span>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-32 text-blue-600">
                  <Loader2 size={48} className="animate-spin mb-4" />
                  <p className="text-lg font-medium text-gray-500">Đang kéo tin tức mới nhất từ {SOURCES[activeSource].name}...</p>
                </div>
              ) : (
                <>
                  {featuredNews.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {featuredNews.map((news, index) => (
                        <div 
                          key={news.id} 
                          className={`group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 ${index === 0 && featuredNews.length === 1 ? 'md:col-span-2' : ''}`}
                          onClick={() => handleReadArticle(news)}
                        >
                          <div className="relative overflow-hidden">
                            <img 
                              src={news.imageUrl} 
                              alt={news.title} 
                              className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800' }}
                            />
                            <div className="absolute top-4 left-4">
                              <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase shadow-sm">
                                {news.category}
                              </span>
                            </div>
                          </div>
                          <div className="p-6">
                            <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                              <span className="font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded">{news.source}</span>
                              <span className="flex items-center"><Clock size={12} className="mr-1"/> {news.time}</span>
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors leading-snug mb-3 line-clamp-2">
                              {news.title}
                            </h2>
                            <p className="text-gray-600 line-clamp-3">
                              {news.summary}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="bg-white rounded-xl shadow-sm p-2">
                    <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                      <h3 className="font-bold text-lg text-gray-800">Dòng sự kiện</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {regularNews.length > 0 ? (
                        regularNews.map(news => (
                          <div 
                            key={news.id} 
                            className="p-4 flex flex-col sm:flex-row gap-4 group cursor-pointer hover:bg-gray-50 transition-colors rounded-lg"
                            onClick={() => handleReadArticle(news)}
                          >
                            <div className="w-full sm:w-1/3 xl:w-1/4 flex-shrink-0 overflow-hidden rounded-lg">
                              <img 
                                src={news.imageUrl} 
                                alt={news.title} 
                                className="w-full h-40 sm:h-32 object-cover transform group-hover:scale-105 transition-transform duration-300"
                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800' }}
                              />
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors leading-snug mb-2">
                                  {news.title}
                                </h3>
                                <p className="text-gray-600 text-sm line-clamp-2">
                                  {news.summary}
                                </p>
                              </div>
                              <div className="mt-4 flex items-center justify-between text-xs text-gray-500 font-medium">
                                <span className="bg-gray-100 px-2 py-1 rounded text-gray-600">{news.source}</span>
                                <span className="flex items-center"><Clock size={12} className="mr-1"/> {news.time}</span>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center text-gray-500">
                          Chưa có tin tức mới.
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="lg:col-span-4 xl:col-span-3 space-y-6">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 text-white shadow-md">
                <h3 className="font-bold text-xl mb-2">Bản tin {SOURCES[activeSource].name}</h3>
                <p className="text-blue-100 text-sm mb-4">Đăng ký để nhận thông báo nóng vào email.</p>
                <div className="flex">
                  <input 
                    type="email" 
                    placeholder="Email của bạn..." 
                    className="w-full bg-white/20 border-white/30 text-white placeholder-blue-200 border rounded-l-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-white"
                  />
                  <button className="bg-white text-blue-700 font-bold px-4 py-2 rounded-r-lg hover:bg-blue-50 transition-colors">
                    Gửi
                  </button>
                </div>
              </div>

              {!loading && trendingNews.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="p-4 border-b border-gray-100 flex items-center">
                    <div className="bg-red-100 p-1.5 rounded-lg mr-3 text-red-600">
                      <TrendingUp size={18} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">Đọc nhiều trên {SOURCES[activeSource].name}</h3>
                  </div>
                  <div className="p-4 space-y-4">
                    {trendingNews.map((item, index) => (
                      <div key={item.id} className="flex gap-3 group cursor-pointer" onClick={() => handleReadArticle(item)}>
                        <div className="text-3xl font-black text-gray-200 group-hover:text-blue-200 transition-colors mt-[-4px]">
                          0{index + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800 text-sm group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                            {item.title}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-900 text-white pt-12 pb-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-black text-white tracking-tighter mb-4 flex items-center gap-1">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xl">N</div>
                NewsVN
              </div>
              <p className="text-gray-400 text-sm mb-4 max-w-md leading-relaxed">
                Hệ thống tổng hợp tin tức tự động. Nguồn dữ liệu thời gian thực được tổng hợp qua RSS công khai từ VNExpress, Tuổi Trẻ, Thanh Niên.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 text-gray-200">Được phát triển cho</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Ứng dụng React JS</li>
                <li>Hỗ trợ triển khai Vercel</li>
                <li>Web Scraping Client-side</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 text-gray-200">Liên hệ</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Hệ thống máy chủ cập nhật tự động</li>
                <li>Công nghệ AI Voice HTML5</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex text-center justify-center text-xs text-gray-500">
            <p>&copy; 2026 Hệ thống NewsVN Aggregator. Sẵn sàng Deploy trên Vercel.</p>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .animate-fade-in { animation: fadeIn 0.3s ease-in-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      `}} />
    </div>
  );
}