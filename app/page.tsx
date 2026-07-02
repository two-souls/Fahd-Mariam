/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState, useEffect, useRef } from "react";
import { Heart, Pause, Play, Sparkles, Calendar, Lock } from "lucide-react";

// ============================================================
// 🔧 CONFIG - كل المتغيرات هنا
// ============================================================
const CONFIG = {
  password: "9/8",
  names: "Fahd & Mariam",
  startDate: new Date(2026, 0, 23),

  backgroundUrl:
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",

  songUrl: "/song.mp3",

  loveMessage: `حبيبي 
عارف حسيت إني محتاجه جداً أقولك الكلام ده محتاجه أفكرك وأفكر نفسي بقد إيه انت غالي وعظيم في عيني 
أنا مش بس بحبك أنا ممتنة لربنا كل يوم إنه حطك في طريقي والضحكة اللي بتطلع من قلبي بجد ما بتبقاش غير معاك انت كل حاجه في الدنيا دي بالنسبالي 
وعشان انت كل ده بالنسبالي  أنا عملتلك الحاجة دي مخصوص من كل قلبي عملتها عشان تفضل دايماً معاك وتفكرك بحبي ليك في كل لحظة وتكون شاهده على مكانتك الغالية عندي اللي مفيش أي حاجة في الدنيا تقدر تاخد مكانها 
عايزاك تعرف كمان إني فخورة بيك فوق ما تتخيل بشوف فيك الراجل الناجح و الذكي اللي بيعافر وبيتعب عشان يوصل لطموحه وشخصيتك القوية اللي ما بتهزمهاش الظروف انت قد ايه حاجه في الدنيا دي خليك واثق كدا كويس 
خليك دايماً واثق في نفسك وفي طريقك لأنك تستاهل أحسن وأجمل حاجة في الدنيا دي كلها 
ربنا يخليك ليا ويديمك في حياتي بحبك جدا ❤️`,
  memories: [
    {
      img: "1.jpeg",
      title: "",
      date: "",
      desc: "",
    },
  ],
};

// ============================================================
// HELPERS
// ============================================================
const calcTimeDiff = (startDate: Date) => {
  const now = new Date();
  let diff = now.getTime() - startDate.getTime();

  const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  diff %= 1000 * 60 * 60 * 24 * 365.25;
  const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30.44));
  diff %= 1000 * 60 * 60 * 24 * 30.44;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff %= 1000 * 60 * 60 * 24;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff %= 1000 * 60 * 60;
  const minutes = Math.floor(diff / (1000 * 60));
  const seconds = Math.floor((diff / 1000) % 60);

  return { years, months, days, hours, minutes, seconds };
};

const isVideo = (url: string) =>
  url.endsWith(".mp4") || url.endsWith(".mov") || url.endsWith(".webm");

// ============================================================
// COMPONENTS
// ============================================================
function GlassBox({
  value,
  label,
  highlight,
}: {
  value: number;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center p-3 md:p-4 rounded-2xl border ${
        highlight
          ? "bg-rose-500/40 border-rose-300 shadow-lg"
          : "bg-white/5 border-white/10"
      }`}
    >
      <span className="text-xl md:text-4xl font-bold text-white mb-1">
        {value}
      </span>
      <span className="text-[10px] md:text-xs text-rose-200 uppercase">
        {label}
      </span>
    </div>
  );
}

function MomentCard({
  img,
  title,
  date,
  desc,
}: {
  img: string;
  title: string;
  date: string;
  desc: string;
}) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/20 shadow-xl transition-transform hover:scale-[1.02] active:scale-[0.98]">
      <div className="w-full relative bg-black/20">
        {isVideo(img) ? (
          <video
            src={img}
            className="w-full h-auto max-h-125 object-contain"
            controls
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            src={img}
            className="w-full h-auto max-h-125 object-contain"
            alt={title}
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-4 left-4 right-4 text-white text-right pointer-events-none">
          {date && (
            <div className="flex items-center justify-start gap-2 text-rose-300 text-xs mb-1">
              <Calendar className="w-3 h-3" /> {date}
            </div>
          )}
          {title && <h3 className="text-lg md:text-xl font-bold">{title}</h3>}
        </div>
      </div>
      <div className="p-5 md:p-6 text-left">
        <p className="text-gray-200 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function LoveTimeline() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Check session
  useEffect(() => {
    const saved = sessionStorage.getItem("isLoggedIn");
    if (saved === "true") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAuthenticated(true);
    }
  }, []);

  // Timer
  useEffect(() => {
    if (!isAuthenticated) return;

    const tick = () => setTime(calcTimeDiff(CONFIG.startDate));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [isAuthenticated]);

  // Login handler with auto-play
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CONFIG.password) {
      sessionStorage.setItem("isLoggedIn", "true");
      setIsAuthenticated(true);
      setPassword("");
      window.scrollTo(0, 0);

      // Auto-play music on login
      setTimeout(() => {
        audioRef.current
          ?.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Ignore autoplay errors
          });
      }, 100);
    } else {
      setError(true);
      setPassword("");
      setTimeout(() => setError(false), 500);
    }
  };

  // Toggle music
  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true));
    }
  };

  // Lock screen
  if (!isAuthenticated) {
    return (
      <div
        className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4"
        dir="rtl"
      >
        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] text-center shadow-2xl">
          <div className="w-20 h-20 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock className="w-10 h-10 text-rose-500" />
          </div>
          <h2 className="text-white text-2xl font-bold mb-2">محتوى خاص</h2>
          <p className="text-gray-400 mb-8 text-sm">
            من فضلك أدخل كلمة المرور للمتابعة
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="كلمة المرور..."
              className={`w-full bg-white/5 border ${
                error ? "border-red-500 animate-shake" : "border-white/10"
              } rounded-2xl px-6 py-4 text-white text-center focus:outline-none focus:border-rose-500 transition-all`}
              autoFocus
            />
            {error && (
              <p className="text-red-500 text-xs">
                كلمة المرور غير صحيحة، حاول مجدداً
              </p>
            )}
            <button
              type="submit"
              className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-rose-900/20"
            >
              دخول
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Main content
  return (
    <div className="min-h-screen relative overflow-x-hidden bg-black">
      {/* Optimized Background */}
      <div className="fixed inset-0 z-0">
        <img
          src={CONFIG.backgroundUrl}
          alt="background"
          className="w-full h-full object-cover opacity-35"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center py-12 md:py-20 px-4 max-w-6xl mx-auto">
        {/* Timer Section */}
        <div className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 md:p-12 text-center shadow-2xl mb-12">
          <Heart
            className="w-10 h-10 text-rose-500 mx-auto mb-6 animate-pulse"
            fill="currentColor"
          />
          <h2 className="text-white text-xl md:text-2xl mb-8 tracking-widest font-light uppercase">
            Our Eternal Timeline
          </h2>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            <GlassBox value={time.years} label="سنة" />
            <GlassBox value={time.months} label="شهر" />
            <GlassBox value={time.days} label="يوم" />
            <GlassBox value={time.hours} label="ساعة" />
            <GlassBox value={time.minutes} label="دقيقة" />
            <GlassBox value={time.seconds} label="ثانية" highlight />
          </div>
        </div>

        {/* Memories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-16 px-2">
          {CONFIG.memories.map((memory, idx) => (
            <MomentCard key={idx} {...memory} />
          ))}
        </div>

        {/* Love Message */}
        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 md:p-12 text-right shadow-2xl">
          <Sparkles className="w-10 h-10 text-yellow-400 mx-auto mb-6" />
          <p className="text-white text-sm md:text-base leading-relaxed font-medium whitespace-pre-line">
            {CONFIG.loveMessage}
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 text-rose-300 font-bold text-xl uppercase tracking-widest">
            {CONFIG.names}
          </div>
        </div>
      </div>

      {/* Branding */}
      <div className="my-8 pb-4">
        <a
          href="https://www.tiktok.com/@two_2_souls"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 opacity-30 hover:opacity-100 transition-all"
        >
          <span className="text-[10px] tracking-widest text-gray-400 uppercase font-light">
            Developed by
          </span>
          <span className="text-white text-xs tracking-wider font-light hover:text-rose-400">
            TWO <span className="font-bold">SOULS</span>
          </span>
        </a>
      </div>

      {/* Music Button */}
      <button
        onClick={toggleMusic}
        className={`fixed bottom-8 right-8 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 z-50 border backdrop-blur-md ${
          isPlaying
            ? "bg-rose-500 border-rose-400 shadow-rose-500/50"
            : "bg-white/10 border-white/20 hover:bg-white/20"
        }`}
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 md:w-6 md:h-6" />
        ) : (
          <Play className="w-5 h-5 md:w-6 md:h-6 fill-white ml-1" />
        )}
      </button>

      <audio ref={audioRef} src={CONFIG.songUrl} loop preload="none" />

      <style jsx global>{`
        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-6px);
          }
          75% {
            transform: translateX(6px);
          }
        }
        .animate-shake {
          animation: shake 0.25s ease-in-out 2;
        }
      `}</style>
    </div>
  );
}
