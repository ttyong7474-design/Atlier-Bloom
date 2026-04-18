import { motion } from "motion/react";
import { 
  MessageCircle, 
  ChevronDown, 
  Star, 
  Calendar, 
  Flower2, 
  Sparkles, 
  Clock 
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-md flex justify-between items-center px-6 md:px-12 py-6">
      <div className="text-2xl font-bold text-primary font-serif">꽃마루</div>
      <nav className="hidden md:flex items-center gap-10">
        <a className="text-primary font-semibold border-b border-primary font-serif tracking-widest uppercase text-sm" href="#">브랜드 스토리</a>
        <a className="text-secondary hover:text-primary transition-colors duration-300 font-serif tracking-widest uppercase text-sm" href="#">갤러리</a>
        <a className="text-secondary hover:text-primary transition-colors duration-300 font-serif tracking-widest uppercase text-sm" href="#">서비스</a>
        <a className="text-secondary hover:text-primary transition-colors duration-300 font-serif tracking-widest uppercase text-sm" href="#">고객후기</a>
        <a className="text-secondary hover:text-primary transition-colors duration-300 font-serif tracking-widest uppercase text-sm" href="#">오시는 길</a>
      </nav>
      <button className="bg-primary text-on-primary px-6 md:px-8 py-3 text-sm tracking-widest uppercase font-bold hover:scale-95 transition-transform duration-200">
        예약하기
      </button>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative h-[90vh] md:h-[884px] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover brightness-[0.7]" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuABgA2q8NQLfhhg-d2g_sDCtfRDJdIXh8izHGGkgZzKSwFuqmFM0m7qfWLBp6tuSylwZXbQfktrXbBIz0t0knQhtUPf0NElFaBThc-xNOAp5xDYH5qc0GMsNaCP_C0CeJclYPotuQ3z_vNNVNq8Fr5Vb1xvIwiYELqLfJRmBF5tcrvLv4NrbmNw_Aib2RukE6WqehZ0Dh6K9C8owwdxAxp4fuEYX9mWT3MjwBgm_bt_vRYLulPwpA4puWh67u9L3iY5j84oa97VNZk" 
          alt="Luxury botanical atelier"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 z-10" />
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center px-6 flex flex-col items-center"
      >
        <h1 className="text-white mb-12 flex flex-col items-center">
          <span className="text-6xl md:text-[12vw] font-display font-medium tracking-tight leading-[0.85] mb-6">
            Atelier <br className="md:hidden" /> Bloom
          </span>
          <div className="flex items-center gap-6 w-full max-w-xs md:max-w-md">
            <div className="h-px flex-1 bg-white/30" />
            <span className="text-xs md:text-sm font-serif italic tracking-[0.5em] text-white/80 whitespace-nowrap">
              모든 순간이 꽃피는 곳
            </span>
            <div className="h-px flex-1 bg-white/30" />
          </div>
        </h1>
        <button className="bg-primary text-on-primary px-10 md:px-12 py-4 md:py-5 text-sm tracking-[0.2em] font-bold uppercase transition-all hover:bg-white hover:text-primary shadow-2xl">
          바로 주문하기
        </button>
      </motion.div>
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

const BrandStory = () => {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-surface max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="bg-surface-container-high w-full aspect-[4/5] overflow-hidden rounded-sm shadow-xl">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGOclMdKVimoF1DDBNiCkux-HX1LhVExr1e0v3ERR4ITpY2dTOPq5mRMOMbBLaj1a1vug-4wCzSJvicbyb4VmzkYOp54PoSZzyX2FZrtSpzIWjCgRmbGIqX70CVAFiU1dRY2Vjnqg7wzNMquCxH7VDpPY-TloIrTDS8IXcJGgziBSVpjad2hTiSA28DZriE8BPRsedxuzXA3vfpZQMS_zj6xYADGgakS0TG1gD_fiz0tknd4RVB2Vh2BtuZ7ZQDtvn89FiwCP1GSY" 
            alt="Artisan florist at work"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-10 -right-10 bg-tertiary-container/20 w-48 md:w-64 h-48 md:h-64 -z-10 blur-3xl rounded-full" />
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="space-y-6 md:space-y-8"
      >
        <span className="text-primary font-bold tracking-widest uppercase text-sm block">우리의 철학</span>
        <h2 className="text-3xl md:text-4xl font-serif leading-tight tracking-tight">자연의 섬세함을 담아 <br />진심을 전하는 예술이 됩니다. <br /></h2>
        <p className="text-secondary text-lg leading-relaxed max-w-md">
          꽃마루는 단순한 꽃집이 아닌, 자연의 조각을 예술로 승화시키는 보태니컬 아틀리에입니다. 
          우리는 최상급 수입 꽃과 계절의 정취를 담은 소재만을 고집하며, 받는 이의 감성까지 고려한 세심한 큐레이션을 약속합니다.
        </p>
        <div className="pt-4">
          <a className="text-primary font-bold border-b border-primary/30 pb-1 hover:border-primary transition-all inline-block" href="#">
            자세히 보기
          </a>
        </div>
      </motion.div>
    </section>
  );
};

const Collection = () => {
  const items = [
    {
      title: "여름의 뮤즈",
      desc: "계절의 정취가 담긴 추천",
      price: "85,000",
      img: "https://images.pexels.com/photos/36117542/pexels-photo-36117542.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      offset: true
    },
    {
      title: "화이트 사일런스",
      desc: "모던 미니멀 기프트",
      price: "150,000",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-3P0K85O4eDXRzsyJH_wZl5yNWsMzgMZqjDrTMCUg0dW5esSn-bx_WJbJ4gphvrQkiAyTYWxhVUqcRVhu5wjkp6NPCyNN0tCLwFnRVgCVRbrqbcI1LmCBvAd6_eoKScw1Bwk3JErAj0sQ3W_B4sRDLUataN0y67bUHd45H59KWqx6NlPTkWwZjtUBl9AVyvpmTE0cCiYRhIfebp3H2nKX-zOxPt2sBKYgdKaVajzVIxHFaOIbZcTNqkAponUu8mUNGVJeUKEljlY"
    },
    {
      title: "영원한 설렘",
      desc: "시그니처 애니버서리 부케",
      price: "120,000",
      img: "https://i.pinimg.com/1200x/46/55/87/46558722d7fbc0ff42e0a66c40e46a04.jpg",
      offset: true
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-surface-container-low">
      <div className="px-6 md:px-12 mb-16 md:mb-20 text-center">
        <h2 className="text-3xl md:text-4xl font-serif mb-4">기념일 컬렉션</h2>
        <div className="w-12 h-1 bg-primary mx-auto" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 px-6 md:px-12 max-w-7xl mx-auto">
        {items.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className={`group cursor-pointer ${item.offset ? 'md:mt-16' : ''}`}
          >
            <div className="bg-white overflow-hidden aspect-square mb-6 relative shadow-sm group-hover:shadow-xl transition-all duration-500">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src={item.img} 
                alt={item.title}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-xl font-serif text-on-surface">{item.title}</h3>
                <p className="text-secondary text-sm">{item.desc}</p>
              </div>
              <p className="text-primary font-bold">₩{item.price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      id: "01",
      title: "맞춤형 꽃꽂이",
      desc: "단 한 사람만을 위한 맞춤 디자인. 고객님의 취향과 선물하는 목적에 맞추어 세상에 하나뿐인 플라워 디자인을 제안합니다."
    },
    {
      id: "02",
      title: "이벤트 스타일링",
      desc: "웨딩, 기업 행사, 프라이빗 파티 등 공간의 성격에 맞춘 감각적인 공간 연출과 데코레이션 서비스를 제공합니다."
    },
    {
      id: "03",
      title: "정기 꽃 구독",
      desc: "매주 혹은 격주로 신선한 계절 꽃을 집이나 사무실로 배송해 드립니다. 일상에 자연의 생명력을 더해보세요."
    }
  ];

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-20">
        <div className="md:w-1/3">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight md:sticky md:top-32">꽃마루 서비스</h2>
        </div>
        <div className="md:w-2/3 space-y-16 md:space-y-24">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex gap-6 md:gap-10"
            >
              <span className="text-primary text-4xl font-serif opacity-30">{service.id}</span>
              <div>
                <h4 className="text-2xl font-serif mb-4">{service.title}</h4>
                <p className="text-secondary leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reservation = () => {
  const [formData, setFormData] = useState({
    date: "",
    type: "시그니처 부케",
    name: "",
    memo: ""
  });

  return (
    <section className="py-24 md:py-32 bg-surface-container">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">예약 및 주문</h2>
          <p className="text-secondary">정성을 다해 준비해 드립니다. 최소 2-3일 전 예약을 권장합니다.</p>
        </div>
        <form className="space-y-10 md:space-y-12 backdrop-blur-sm bg-white/10 p-2 md:p-8 rounded-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="relative">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary mb-3">
                <Calendar size={14} className="text-primary" /> 픽업 희망 날짜
              </label>
              <input 
                className="w-full bg-transparent border-b border-outline-variant/50 py-3 focus:outline-none focus:border-primary transition-all font-sans" 
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div className="relative">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary mb-3">
                <Flower2 size={14} className="text-primary" /> 상품 종류
              </label>
              <select 
                className="w-full bg-transparent border-b border-outline-variant/50 py-3 focus:outline-none focus:border-primary transition-all font-sans"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option>시그니처 부케</option>
                <option>플라워 박스</option>
                <option>세라믹 어레인지먼트</option>
                <option>커스텀 디자인</option>
              </select>
            </div>
          </div>
          <div className="relative">
            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary mb-3">
              <Sparkles size={14} className="text-primary" /> 성함
            </label>
            <input 
              className="w-full bg-transparent border-b border-outline-variant/50 py-3 focus:outline-none focus:border-primary transition-all font-sans" 
              placeholder="성함을 입력해 주세요" 
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="relative">
            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary mb-3">
              <Clock size={14} className="text-primary" /> 요청 사항
            </label>
            <textarea 
              className="w-full bg-transparent border-b border-outline-variant/50 py-3 focus:outline-none focus:border-primary transition-all font-sans resize-none" 
              placeholder="예: 선호하는 색상, 특정 꽃 요청, 카드 메시지 등" 
              rows={4}
              value={formData.memo}
              onChange={(e) => setFormData({...formData, memo: e.target.value})}
            />
          </div>
          <div className="text-center pt-8">
            <button 
              type="button"
              className="w-full md:w-auto bg-primary text-on-primary px-16 py-5 font-bold tracking-widest uppercase hover:bg-primary/90 transition-all shadow-lg"
            >
              예약 상담 신청하기
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    {
      content: "결혼기념일 선물로 주문했는데 와이프가 너무 좋아했어요. 꽃 구성도 너무 세련되고 포장도 고급스러워요. 매번 만족하고 있습니다.",
      name: "Lee S.Y."
    },
    {
      content: "매장 분위기부터 너무 예뻐요. 원데이 클래스 참여했는데 설명도 친절하시고 결과물도 대만족입니다. 다음엔 지인 선물 사러 올게요!",
      name: "Park J.H."
    },
    {
      content: "중요한 비즈니스 미팅 선물로 샀는데 받는 분이 극찬하셨어요. 센스가 돋보이는 디자인이라 믿고 맡깁니다.",
      name: "Kim D.W."
    }
  ];

  // 더 자연스러운 반복을 위해 목록을 복제합니다.
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section className="py-24 md:py-32 overflow-hidden bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-20">
        <h2 className="text-3xl md:text-4xl font-serif text-center">고객 생생 후기</h2>
      </div>
      
      <div className="relative w-full">
        {/* 그라데이션 마스크로 양 끝을 부드럽게 처리 */}
        <div className="absolute left-0 top-0 w-20 md:w-40 h-full bg-gradient-to-r from-surface to-transparent z-10" />
        <div className="absolute right-0 top-0 w-20 md:w-40 h-full bg-gradient-to-l from-surface to-transparent z-10" />
        
        <motion.div 
          className="flex gap-6 md:gap-8"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{ 
            ease: "linear", 
            duration: 20, 
            repeat: Infinity 
          }}
        >
          {duplicatedReviews.map((review, idx) => (
            <div 
              key={idx}
              className="min-w-[300px] md:min-w-[450px] bg-white p-8 md:p-12 border-t-4 border-primary shadow-md flex-shrink-0"
            >
              <div className="flex text-tertiary-container mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-on-surface mb-8 italic leading-relaxed text-lg">"{review.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary font-bold">
                  {review.name.split(' ')[0][0]}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary mb-0.5 whitespace-nowrap">Verified Customer</span>
                  <span className="text-sm font-medium text-secondary">{review.name}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-surface-container-highest py-16 px-6 md:px-12 border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-2xl font-serif font-bold text-primary mb-6">꽃마루</h3>
          <p className="text-secondary text-sm leading-relaxed max-w-xs">
            당신의 소중한 순간들이 더욱 빛날 수 있도록, <br />
            정성을 다해 꽃을 빚습니다.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-sm tracking-widest uppercase mb-6 text-on-surface">Contact</h4>
          <ul className="space-y-3 text-secondary text-sm">
            <li>T. 02-1234-5678</li>
            <li>E. hello@kkotmaru.com</li>
            <li>A. 서울특별시 강남구 도산대로 어느 꽃길</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm tracking-widest uppercase mb-6 text-on-surface">Opening Hours</h4>
          <ul className="space-y-3 text-secondary text-sm">
            <li>Mon - Sat: 10:00 - 20:00</li>
            <li>Sun: Reserved only</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary/60">
        <p>© 2026 KKOTMARU. All rights reserved.</p>
        <div className="flex gap-6 uppercase tracking-widest">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-surface selection:bg-primary/20">
      <Navbar />
      
      <main>
        <Hero />
        <BrandStory />
        <Collection />
        <Services />
        <Reviews />
        <Reservation />
      </main>

      <Footer />

      {/* FAB */}
      <motion.div 
        className="fixed bottom-8 right-8 z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <button className="flex items-center justify-center bg-primary rounded-full p-4 w-14 h-14 shadow-2xl text-white hover:bg-primary/90 transition-colors">
          <MessageCircle size={28} />
        </button>
      </motion.div>
    </div>
  );
}
