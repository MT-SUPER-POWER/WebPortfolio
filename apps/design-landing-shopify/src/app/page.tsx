"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Play, ShoppingCart, CreditCard, BarChart2, Search, ChevronDown, CheckCircle2 } from 'lucide-react';

// ===== Figma Assets (2026 最新云端无损图源) =====
const imgS1Bg = "https://www.figma.com/api/mcp/asset/d50c9d64-a656-4bac-90c0-26a53c62b863";
const imgS1Right = "https://www.figma.com/api/mcp/asset/8857407d-4aaa-4dda-b3bc-9c2502765fd4";
const imgS1Left = "https://www.figma.com/api/mcp/asset/37282547-a47f-4e8b-8c44-fd05d46dfec0";
const imgS2Bg = "https://www.figma.com/api/mcp/asset/60d01b80-aed4-4473-9cff-a15297916bfc";
const imgS2Venus = "https://www.figma.com/api/mcp/asset/b5a4e687-5a9b-4a9a-b1f8-991f54a40b18";
const imgS2Angel = "https://www.figma.com/api/mcp/asset/d2f227d2-867d-4b53-9567-6a15f8815cd0";
const imgS3Bg = "https://www.figma.com/api/mcp/asset/54623382-3e1b-4f40-baa0-9eea40ad665b";
const imgS4Bg = "https://www.figma.com/api/mcp/asset/bc6d2c5f-c2e4-4690-8687-39305bfc5f1d";
const imgS4Island1 = "/landings/section4/island 1.png";
const imgS4Island2 = "/landings/section4/island 2.png";
const imgS4Island3 = "/landings/section4/island 3.png";
const imgS4Island4 = "/landings/section4/island 4.png";
const imgS5Bg = "https://www.figma.com/api/mcp/asset/8ed26fc0-da69-4de3-81a3-fda51d1d8a76";
const imgS5Main = "https://www.figma.com/api/mcp/asset/04cd5b03-6ba7-4f64-8018-3cd2df44f4d5";

// ===== Configs & Data =====
const NAV_LINKS = ['Editions', 'Solutions', 'Resources', 'Developers', 'Company', 'Pricing'];
const SIDEBAR_ITEMS = [
  { label: 'Hero', id: 'section-hero' },
  { label: 'Platform', id: 'section-venus' },
  { label: 'Stories', id: 'section-archway' },
  { label: 'Solutions', id: 'section-islands' },
  { label: 'Begin', id: 'section-cta' },
];
const FEATURES = [
  { img: imgS4Island1, title: 'Design without limits', desc: 'Build beautiful storefronts with total creative freedom.' },
  { img: imgS4Island2, title: 'Work together in real time', desc: 'Collaborate seamlessly with your team or community.' },
  { img: imgS4Island3, title: 'Automate what matters', desc: 'Save time with smart automation and integrations.' },
  { img: imgS4Island4, title: 'Scale with confidence', desc: "From side projects to enterprises, we've got you." },
];

const ISLANDS_CONFIG = [
  { img: imgS4Island1, left: '2.7%', top: '35.6%', w: '19.1%', h: '41.3%' },
  { img: imgS4Island2, left: '26.2%', top: '36.5%', w: '21.7%', h: '39.5%' },
  { img: imgS4Island3, left: '52.2%', top: '35.6%', w: '23%', h: '41.2%' },
  { img: imgS4Island4, left: '79.8%', top: '35.5%', w: '19.2%', h: '41.3%' },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('section-hero');
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      document.documentElement.style.setProperty('--mx', String(x));
      document.documentElement.style.setProperty('--my', String(y));
    };

    // 入场动画 observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal-section').forEach((el) => revealObserver.observe(el));

    // 右侧导航 active 状态 observer
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.4, rootMargin: "-10% 0px -10% 0px" });

    SIDEBAR_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const getParallax = (xMove: number, yMove: number, baseScale = 1) => ({
    transform: `scale(${baseScale}) translate(calc(var(--mx, 0) * ${xMove}px), calc(var(--my, 0) * ${yMove}px))`,
    transition: 'transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)'
  });

  const get3DCardStyle = (xMove: number, yMove: number, tiltZ: number, tiltX: number, tiltY: number, rotXMouse = 0, rotYMouse = 0) => ({
    transform: `
      translate(calc(var(--mx, 0) * ${xMove}px), calc(var(--my, 0) * ${yMove}px))
      rotateZ(${tiltZ}deg)
      rotateX(calc(${tiltX}deg + var(--my, 0) * ${rotXMouse}deg))
      rotateY(calc(${tiltY}deg + var(--mx, 0) * ${rotYMouse}deg))
    `,
    transition: 'transform 0.15s ease-out',
  });

  return (
    <div className="bg-[#151210] text-[#f4f0e8] font-sans selection:bg-amber-500/50 selection:text-white overflow-x-hidden">

      {/* 注入属于这件艺术品的自定义美学字体与动画 */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@200;300;400;500;600&display=swap');

        .font-serif {
          font-family: 'Cormorant Garamond', serif;
        }
        .font-sans {
          font-family: 'Inter', sans-serif;
        }

        @keyframes orbit-cw {
          100% { transform: rotate(360deg); }
        }
        @keyframes orbit-ccw {
          100% { transform: rotate(-360deg); }
        }
        @keyframes divine-pulse {
          0%, 100% { opacity: 0.25; transform: scale(1); filter: blur(50px); }
          50% { opacity: 0.5; transform: scale(1.25); filter: blur(65px); }
        }
        /* Section 5 雕像破土而出 + 神性降临 */
        @keyframes emerge-divine {
          0%   { transform: translateY(100px) scale(0.92); filter: brightness(0.35) blur(4px); opacity: 0; }
          40%  { transform: translateY(-8px) scale(1.02); filter: brightness(1.2) blur(0px); opacity: 1; }
          70%  { transform: translateY(4px) scale(0.99); filter: brightness(1.1) blur(0px); opacity: 1; }
          100% { transform: translateY(0px) scale(1); filter: brightness(1) blur(0px); opacity: 1; }
        }
        @keyframes emerge-glow {
          0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.6); }
          30%  { opacity: 0.7; transform: translate(-50%, -50%) scale(1.3); }
          60%  { opacity: 0.3; transform: translate(-50%, -50%) scale(0.9); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1); }
        }
        .animate-emerge-divine {
          animation: emerge-divine 1.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-play-state: paused;
        }
        .animate-emerge-glow {
          animation: emerge-glow 1.8s ease-out forwards;
          animation-play-state: paused;
        }
        .reveal-section.is-revealed .animate-emerge-divine,
        .reveal-section.is-revealed .animate-emerge-glow {
          animation-play-state: running;
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px) rotate(90deg); }
          50% { transform: translateY(8px) rotate(90deg); }
        }

        /* 1屏左滑板人呼吸 + 轻微旋转 */
        @keyframes float-rotate-left {
          0%, 100% { transform: translateY(0px) rotate(-1.5deg); }
          50% { transform: translateY(-16px) rotate(1.5deg); }
        }

        /* 1屏右滑板人呼吸 + 轻微旋转 */
        @keyframes float-rotate-right {
          0%, 100% { transform: translateY(0px) rotate(2deg); }
          50% { transform: translateY(-20px) rotate(-1.5deg); }
        }

        .animate-divine { animation: divine-pulse 12s ease-in-out infinite; }
        .animate-orbit-cw { animation: orbit-cw 70s linear infinite; }
        .animate-orbit-ccw { animation: orbit-ccw 90s linear infinite; }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        .animate-float-rotate-left { animation: float-rotate-left 6s ease-in-out infinite; }
        .animate-float-rotate-right { animation: float-rotate-right 7.5s ease-in-out infinite; }

        /* 高级毛玻璃材质 */
        .glass-panel {
          background: linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.005) 100%);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid rgba(255,255,255,0.06);
          box-shadow: 0 40px 80px -20px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.1);
        }

        /* 电影级交错入场动画 */
        .reveal-section .reveal-item {
          opacity: 0;
          transition: opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1), transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: opacity, transform;
        }
        .reveal-section:not(.is-revealed) .reveal-up { transform: translateY(50px); }
        .reveal-section:not(.is-revealed) .reveal-down { transform: translateY(-50px); }
        .reveal-section:not(.is-revealed) .reveal-left { transform: translateX(-120px); }
        .reveal-section:not(.is-revealed) .reveal-right { transform: translateX(120px); }
        .reveal-section:not(.is-revealed) .reveal-scale-up { transform: scale(1.04); }

        .reveal-section.is-revealed .reveal-item {
          opacity: 1;
          transform: translate(0, 0) scale(1) !important;
        }

        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }
        .delay-400 { transition-delay: 400ms; }
        .delay-500 { transition-delay: 500ms; }
        .delay-600 { transition-delay: 600ms; }
        .delay-700 { transition-delay: 700ms; }
        .delay-800 { transition-delay: 800ms; }
        .delay-900 { transition-delay: 900ms; }
      `}} />

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'py-4' : 'py-8'} px-10 flex justify-between items-center`}>
        <div className="flex items-center space-x-12">
          <div className="cursor-pointer group">
            <span className="font-serif text-xl tracking-[0.06em] text-[#f4f0e8] italic font-bold">
              Aegean <span className="not-italic font-extrabold">Editions</span>
            </span>
            <span className="text-amber-200/40 text-[11px] font-light ml-2 font-sans tracking-[0.25em] uppercase">Summer '26</span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-xs tracking-[0.15em] uppercase font-semibold">
            <button className="flex items-center text-amber-50/60 hover:text-white transition-colors">
              Editions <ChevronDown size={12} className="ml-1 opacity-50" />
            </button>
            <button className="flex items-center text-amber-50/40 hover:text-white transition-colors">
              Search <Search size={12} className="ml-1.5 opacity-40" />
            </button>
          </div>
        </div>
        <div className="flex items-center space-x-8">
          <span className="hidden md:inline-block tracking-[0.1em] text-xs uppercase text-amber-50/60 hover:text-white cursor-pointer transition-colors">aegeanpicks.com</span>
          <button className="bg-[#f4f0e8] text-black tracking-[0.15em] uppercase text-xs font-bold px-6 py-3 rounded-full hover:bg-amber-100 transition-all duration-300 hover:scale-105 shadow-md">
            Start the edit
          </button>
        </div>
      </nav>

      {/* ===== Section 1: Hero ===== */}
      <section id="section-hero" className="relative w-full min-h-[100svh] overflow-hidden flex items-center reveal-section snap-start snap-always bg-[#0d0f0d]">
        {/* 背景静止图 */}
        <div className="absolute inset-0">
          <img
            src={imgS1Bg}
            alt=""
            className="h-full w-full object-cover"
            style={{ objectPosition: "center center" }}
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#090807]/90 via-[#090807]/30 to-transparent pointer-events-none z-0" />
        <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/50 to-transparent pointer-events-none z-0" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-0" />

        {/* 雕塑滑板青年 - 入场从左右滑入，后续呈现上下浮动+微旋 */}
        <div className="absolute top-1/2 left-1/2 z-10 aspect-[1625/936] w-full min-w-[1080px] max-w-[1920px] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          {/* 左人物：从左滑入(reveal-left)，无视差，呼吸+慢速旋转(animate-float-rotate-left) */}
          <div className="absolute left-[18.6%] top-[12%] w-[34.1%] reveal-item reveal-left delay-400">
            <img
              src={imgS1Left}
              alt=""
              className="w-full object-contain brightness-[1.16] contrast-[1.04] drop-shadow-[0_28px_42px_rgba(0,0,0,0.35)] animate-float-rotate-left"
            />
          </div>
          {/* 右人物：从右滑入(reveal-right)，无视差，呼吸+慢速旋转(animate-float-rotate-right) */}
          <div className="absolute left-[51.7%] top-[30%] w-[46.4%] reveal-item reveal-right delay-600">
            <img
              src={imgS1Right}
              alt=""
              className="w-full object-contain brightness-[1.13] contrast-[1.05] drop-shadow-[0_32px_52px_rgba(0,0,0,0.42)] animate-float-rotate-right"
            />
          </div>
          <div className="absolute left-[45%] top-[13%] h-[42%] w-[36%] rounded-full bg-white/12 blur-3xl mix-blend-screen reveal-item reveal-scale delay-700" />
          <div className="absolute left-[86%] top-[39%] h-[18%] w-[13%] rounded-full bg-[#ff2f7a]/20 blur-2xl mix-blend-screen reveal-item reveal-scale delay-700" />
        </div>

        {/* 极致排版：左对齐 */}
        <div className="absolute inset-0 z-20 pointer-events-none container mx-auto px-10 md:px-14 flex items-center">
          <div className="max-w-[26rem] flex flex-col justify-between h-[82svh] pt-[12svh] pb-[16svh] pointer-events-auto">

            {/* 标题与描述 */}
            <div className="reveal-item reveal-up delay-200">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-sans text-[9px] font-bold tracking-[0.35em] uppercase text-amber-500/50">Summer 2026</span>
                <span className="h-px flex-1 bg-gradient-to-r from-amber-500/20 to-transparent" />
              </div>
              <h1
                className="font-serif text-[clamp(4.25rem,6.2vw,7.25rem)] leading-[0.82] text-[#fff8ea] drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)] select-none"
                style={{ letterSpacing: '-0.04em' }}
              >
                <span className="italic font-light">The</span><br />
                Hellenic<br />
                <span className="italic font-light">Edit</span>
              </h1>
              <div className="flex items-center gap-3 mt-8 mb-4">
                <span className="w-8 h-px bg-amber-400/40" />
                <span className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase text-amber-200/60">Edition N°1</span>
              </div>
              <p className="max-w-[16rem] text-sm md:text-[15px] font-light leading-relaxed text-[#f4e8d3]/70 tracking-wide">
                Timeless taste meets<br />modern discovery.
              </p>
            </div>

            {/* 探索按钮 */}
            <div className="reveal-item reveal-up delay-300">
              <button
                type="button"
                className="group flex items-center gap-3.5 rounded-full border border-white/20 bg-black/15 py-2 pl-2 pr-6 text-xs font-semibold text-white/90 shadow-[0_15px_40px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-500 hover:border-white/40 hover:bg-white/10 hover:text-white hover:scale-105 active:scale-95"
              >
                <span className="flex size-8 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-transform duration-500 group-hover:scale-110">
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
                <span className="tracking-[0.18em] uppercase text-[10px]">Explore the Edit</span>
              </button>
            </div>

          </div>
        </div>

        {/* 屏幕底部正中央滚动提示器 */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-[0.25em] font-bold uppercase text-white/40 reveal-item reveal-up delay-500 z-30 pointer-events-none">
          <span className="font-sans">Scroll to explore</span>
          <ArrowRight size={12} className="animate-bounce-slow" />
        </div>
      </section>

      {/* 右侧浮动段导航 */}
      <nav className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-5">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-3 transition-all duration-500"
            >
              <span className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ${isActive ? 'text-amber-200 opacity-100' : 'text-white/30 opacity-0 group-hover:opacity-100'}`}>
                {item.label}
              </span>
              <span className={`block w-2 h-2 rounded-full transition-all duration-500 ${isActive ? 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)] scale-125' : 'bg-white/20 group-hover:bg-white/50'}`} />
            </button>
          );
        })}
      </nav>

      {/* ===== Section 2: Venus ===== */}
      <section id="section-venus" className="relative w-full min-h-[100svh] overflow-hidden flex items-center reveal-section snap-start snap-always bg-[#110e0c]">
        <div className="absolute inset-0 reveal-item reveal-scale-up">
          <img src={imgS2Bg} alt="" className="w-full h-full object-cover opacity-80" style={getParallax(12, 12, 1.05)} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#110e0c]/90 via-[#110e0c]/50 to-transparent pointer-events-none z-0" />

        {/* 等比安全框：存放神像与天使 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full min-w-[1000px] max-w-[1920px] pointer-events-none z-10" style={{ aspectRatio: '1625/907' }}>
          <div className="absolute w-[51.8%] top-[28.9%] left-[31.5%] reveal-item reveal-up delay-300">
            <img src={imgS2Venus} alt="" className="w-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" style={getParallax(-30, -20)} />
          </div>
          <div className="absolute w-[24.5%] top-[13.3%] left-[75.5%] reveal-item reveal-right delay-500">
            <img src={imgS2Angel} alt="" className="w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]" style={getParallax(-45, -30)} />
          </div>

          {/* ----- 希腊星轨连线系统 (Astrolabe Orbit Rings) ----- */}
          <div className="absolute top-[50%] left-[68%] w-[850px] h-[850px] -translate-x-1/2 -translate-y-1/2 pointer-events-none reveal-item reveal-scale delay-700 z-0 hidden md:block">
            <div className="absolute inset-0" style={{ transform: 'rotateX(68deg) rotateY(-18deg)', transformStyle: 'preserve-3d' }}>
              <div className="w-full h-full rounded-full border-[1.5px] border-amber-400/20 animate-orbit-cw relative shadow-[0_0_20px_rgba(251,191,36,0.05)]">
                <div className="absolute top-[12%] right-[12%] w-2 h-2 bg-amber-400 rounded-full shadow-[0_0_12px_rgba(251,191,36,1)]" />
              </div>
            </div>
            <div className="absolute inset-[12%]" style={{ transform: 'rotateX(72deg) rotateY(15deg)', transformStyle: 'preserve-3d' }}>
              <div className="w-full h-full rounded-full border-[1px] border-white/10 animate-orbit-ccw relative">
                <div className="absolute bottom-[25%] left-[8%] w-1.5 h-1.5 bg-amber-100 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                <div className="absolute top-[40%] right-[5%] w-1 h-1 bg-amber-300/40 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 container mx-auto px-10 flex flex-col md:flex-row items-center z-20 pointer-events-none">
          <div className="w-full md:w-5/12 pr-0 relative pointer-events-auto reveal-item reveal-left delay-200">
            <div className="flex items-center gap-5 mb-10">
              <span className="font-sans text-[80px] font-light leading-none text-white/5 select-none">02</span>
              <span className="h-px flex-1 bg-gradient-to-r from-amber-500/20 to-transparent mt-4" />
            </div>
            <h2 className="text-5xl md:text-[80px] font-serif leading-[1.05] mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-amber-100/70">
              Built for<br /><span className="italic font-light">a new era</span><br />of creators.
            </h2>
            <p className="text-base md:text-lg text-amber-100/50 mb-12 max-w-md font-light leading-relaxed tracking-wide">
              Design, build, and grow your business with the most versatile commerce platform in the world.
            </p>
            <button className="flex items-center space-x-4 border border-white/10 rounded-full pl-2 pr-8 py-2 hover:bg-white/5 transition-all duration-500 group backdrop-blur-md">
              <span className="bg-white/10 text-white rounded-full p-3 group-hover:bg-white group-hover:text-black transition-all duration-500">
                <ArrowRight size={18} />
              </span>
              <span className="text-sm font-medium tracking-wide">See what's possible</span>
            </button>
          </div>

          {/* 侧翻 3D 卡片 (面向雕塑中心) */}
          <div className="w-full md:w-7/12 relative self-stretch perspective-[800px] [transform-style:preserve-3d] hidden md:block pointer-events-auto">
            {/* Chart Card */}
            <div className="absolute top-[18%] right-[15%] w-52 z-20 reveal-item reveal-scale delay-700">
              <div className="glass-panel p-5 rounded-3xl" style={get3DCardStyle(-25, -35, -8, 10, 24, 18, 22)}>
                <div className="flex justify-between items-center mb-5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-200/20 to-transparent border border-white/10 flex items-center justify-center shadow-inner"><BarChart2 size={18} className="text-amber-100" /></div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded-md border border-amber-400/20 shadow-[0_0_10px_rgba(251,191,36,0.2)]">+14%</span>
                </div>
                <div className="h-20 w-full bg-gradient-to-t from-amber-100/10 to-transparent rounded-xl relative overflow-hidden border border-white/5">
                  <svg className="absolute bottom-0 w-full drop-shadow-[0_-5px_10px_rgba(252,211,77,0.3)]" viewBox="0 0 100 30" preserveAspectRatio="none" aria-labelledby="revenue-chart-title">
                    <title id="revenue-chart-title">Revenue trend</title>
                    <path d="M0 30 L10 15 L30 22 L50 8 L70 12 L100 2 L100 30 Z" fill="rgba(252,211,77,0.25)" />
                    <path d="M0 30 L10 15 L30 22 L50 8 L70 12 L100 2" fill="none" stroke="rgba(252,211,77,0.8)" strokeWidth="1" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Product Card */}
            <div className="absolute bottom-[45%] -left-[8%] w-64 z-30 reveal-item reveal-scale delay-900">
              <div className="glass-panel p-4 rounded-3xl" style={get3DCardStyle(45, 45, 7, -12, -28, -25, -28)}>
                <div className="h-40 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden shadow-inner">
                  <div className="absolute inset-0 bg-cover bg-center opacity-70 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" style={{ backgroundImage: `url("${imgS3Bg}")` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="flex justify-between items-center px-2 pb-1">
                  <span className="font-serif text-xl tracking-tight drop-shadow-md">$145.00</span>
                  <button className="bg-white text-black text-xs font-bold px-5 py-2 rounded-full hover:bg-amber-100 hover:scale-105 transition-all shadow-[0_5px_15px_rgba(255,255,255,0.2)]">Buy</button>
                </div>
              </div>
            </div>

            {/* Payment Card */}
            <div className="absolute bottom-[10%] right-[10%] w-72 z-10 reveal-item reveal-scale delay-1100">
              <div className="glass-panel p-6 rounded-3xl" style={get3DCardStyle(-60, -60, -5, 15, 20, 30, -32)}>
                <div className="flex justify-between items-center mb-8">
                  <CreditCard size={28} className="text-white/40 drop-shadow-lg" />
                  <span className="italic font-serif font-black text-2xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">VISA</span>
                </div>
                <div className="flex items-center space-x-3 bg-white/5 p-3 rounded-2xl border border-white/5 backdrop-blur-sm">
                  <CheckCircle2 size={20} className="text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                  <span className="text-sm font-medium text-white/90 tracking-wide">Payment approved</span>
                </div>
              </div>
            </div>

            {/* 发光商城图表节点 */}
            <div className="absolute top-[45%] right-0 w-16 h-16 glass-panel rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.1)] reveal-item reveal-right delay-1200">
              <div className="animate-float-2" style={getParallax(-15, -15)}>
                <ShoppingCart size={22} className="text-amber-100" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 3: Archway ===== */}
      <section id="section-archway" className="relative w-full min-h-[100svh] overflow-hidden flex items-center reveal-section snap-start snap-always bg-[#0a0807] border-y border-white/5">
        <div className="absolute inset-0 reveal-item reveal-scale-up">
          <video
            ref={videoRef}
            muted
            playsInline
            onEnded={() => setVideoPlaying(false)}
            className={`w-full h-full object-cover transition-all duration-1000 ${videoPlaying ? 'opacity-90 mix-blend-lighten' : 'opacity-40 mix-blend-darken grayscale-[30%]'}`}
          >
            <source src="/landings/section3/video.mp4" type="video/mp4" />
          </video>
        </div>
        {!videoPlaying && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0807] via-transparent to-[#0a0807]/80 z-[1]" />
        )}

        <div className="absolute inset-0 container mx-auto px-10 flex items-center pointer-events-none z-20">
          <div className="pointer-events-auto reveal-item reveal-right delay-200 max-w-lg">
            <div className="flex items-center gap-4 mb-16">
              <span className="font-sans text-[140px] font-light leading-none text-white/[0.04] select-none -ml-3">03</span>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-6 h-px bg-amber-500/40" />
              <span className="text-[10px] font-bold tracking-[0.3em] text-amber-400/60 uppercase">Stories</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-serif mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-[#d4cfc5] leading-[1.05]">
              Commerce<br /><span className="italic font-light">as art.</span>
            </h2>
            <p className="text-base md:text-lg text-amber-50/40 mb-12 font-light max-w-sm tracking-wide leading-relaxed">
              Watch how brands are turning<br />ideas into impact.
            </p>
            {!videoPlaying ? (
              <button
                onClick={() => { const v = videoRef.current; if (v) { v.play(); setVideoPlaying(true); } }}
                className="flex items-center space-x-4 group"
              >
                <span className="border border-white/20 rounded-full p-4 group-hover:bg-white group-hover:text-black group-hover:scale-110 transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0)] group-hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                  <Play size={16} fill="currentColor" className="ml-0.5" />
                </span>
                <span className="text-sm font-medium tracking-widest uppercase text-white/80 group-hover:text-white transition-colors">Watch the film</span>
              </button>
            ) : (
              <button
                onClick={() => { const v = videoRef.current; if (v) { v.pause(); setVideoPlaying(false); } }}
                className="flex items-center space-x-4 group"
              >
                <span className="border border-white/30 rounded-full p-4 group-hover:bg-white/10 group-hover:border-white/50 transition-all duration-500">
                  <span className="block w-3.5 h-3.5 bg-white/70 rounded-sm group-hover:bg-white transition-colors" />
                </span>
                <span className="text-sm font-medium tracking-widest uppercase text-white/60 group-hover:text-white/90 transition-colors">Pause the film</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ===== Section 4: Islands ===== */}
      <section id="section-islands" className="relative w-full min-h-[100svh] overflow-hidden reveal-section snap-start snap-always bg-[#110e0c]">
        <div className="absolute inset-0 reveal-item reveal-scale-up">
          <img src={imgS4Bg} alt="" className="w-full h-full object-cover opacity-20 mix-blend-screen" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#110e0c] via-transparent to-[#110e0c] pointer-events-none z-0" />
        <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(251,191,36,0.4) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        {/* 悬浮岛屿群 (等比定位，每座岛屿使用独立图片) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full min-w-[1000px] max-w-[1920px] pointer-events-none z-10" style={{ aspectRatio: '1625/907' }}>
          {ISLANDS_CONFIG.map((pos, i) => (
            <div key={i} className="absolute overflow-hidden hidden md:block reveal-item reveal-up" style={{ left: pos.left, top: pos.top, width: pos.w, height: pos.h, transitionDelay: `${300 + i * 150}ms` }}>
              <img src={pos.img} alt="" className="w-full h-full object-contain opacity-80 mix-blend-luminosity animate-float-1" style={{ animationDelay: `${i}s` }} />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 container mx-auto px-10 flex flex-col justify-center z-20 pt-24 md:pt-0 pointer-events-none">
          <div className="pointer-events-auto reveal-item reveal-down delay-200">
            <div className="flex items-center gap-5 mb-10">
              <span className="font-sans text-[80px] font-light leading-none text-white/5 select-none">04</span>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-6 h-px bg-amber-500/40" />
              <span className="text-[10px] font-bold tracking-[0.3em] text-amber-400/60 uppercase">Everything in one place</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif mb-16 md:mb-24 text-white max-w-3xl leading-[1.05] drop-shadow-xl">
              Create.<br /><span className="italic font-light">Collaborate.</span><br />Scale without limits.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 pointer-events-auto">
            {FEATURES.map((feature, j) => (
              <div key={j} className="group cursor-pointer reveal-item reveal-up flex flex-col" style={{ transitionDelay: `${600 + j * 150}ms` }}>
                <div className="h-48 mb-6 rounded-2xl overflow-hidden relative shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-white/5 group-hover:border-white/15 transition-all duration-500">
                  <span className="absolute top-4 left-4 z-10 font-sans text-[11px] font-bold text-white/20 tracking-wider">0{j + 1}</span>
                  <img src={feature.img} alt="" className="absolute inset-0 w-full h-full object-contain object-top transition-transform duration-1000 group-hover:scale-110 ease-out" />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-amber-900/10 transition-colors duration-700" />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#110e0c] via-[#110e0c]/70 to-transparent" />
                </div>
                <div className="flex flex-col flex-1">
                  <h3 className="text-xl font-serif mb-2.5 text-[#f4f0e8] group-hover:text-amber-200 transition-colors duration-300 drop-shadow-sm leading-tight">{feature.title}</h3>
                  <p className="text-sm text-amber-50/50 mb-5 font-light leading-relaxed flex-1">{feature.desc}</p>
                  <div className="flex items-center text-[11px] font-bold uppercase tracking-[0.2em] text-amber-50/40 group-hover:text-amber-300 transition-colors duration-300 mt-auto">
                    Explore <ArrowRight size={14} className="ml-3 group-hover:translate-x-2 transition-transform duration-500 ease-out" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section 5: CTA (保留 3D 鼠标视差) ===== */}
      <section id="section-cta" className="relative w-full min-h-[100svh] overflow-hidden flex items-end reveal-section snap-start snap-always bg-[#0a0807]">
        {/* 背景大图：带微幅鼠标同向视差 */}
        <div className="absolute inset-0 reveal-item reveal-scale-up">
          <img
            src={imgS5Bg}
            alt=""
            className="w-full h-full object-cover opacity-90"
            style={{ ...getParallax(14, 10, 1.05), objectPosition: 'center bottom' }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0807] via-[#0a0807]/60 to-transparent pointer-events-none z-0" />

        {/* 悬浮人物：破土而出 + 神性辉光 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full min-w-[1000px] max-w-[1920px] h-full pointer-events-none z-10" style={{ aspectRatio: '1625/907' }}>
          <div className="absolute w-[60.6%] top-[42.7%] left-[21.5%]">
            {/* 金色辉光层 — 出场时收敛 */}
            <div className="absolute top-1/2 left-1/2 w-[120%] h-[120%] rounded-full bg-[radial-gradient(ellipse,_rgba(251,191,36,0.25)_0%,_transparent_70%)] blur-xl mix-blend-screen animate-emerge-glow pointer-events-none" />
            <img
              src={imgS5Main}
              alt=""
              className="w-full object-contain drop-shadow-[0_-20px_50px_rgba(0,0,0,0.5)] animate-emerge-divine"
              style={getParallax(-16, -26)}
            />
          </div>
        </div>

        <div className="absolute inset-0 container mx-auto px-10 flex flex-col justify-end pb-24 md:pb-32 z-20 pointer-events-none">
          <div className="pointer-events-auto reveal-item reveal-up delay-200">
            <div className="flex items-center gap-4 mb-10">
              <span className="w-8 h-px bg-amber-400/30" />
              <span className="font-sans text-[10px] font-bold tracking-[0.3em] uppercase text-amber-300/50">Get started</span>
            </div>
            <h2 className="text-6xl md:text-[100px] font-serif leading-[0.9] mb-12 text-transparent bg-clip-text bg-gradient-to-t from-[#d4cfc5] to-white max-w-4xl drop-shadow-2xl">
              The future<br />is yours<br /><span className="italic font-light">to shape.</span>
            </h2>
            <button className="flex items-center space-x-4 border border-white/30 rounded-full pl-2 pr-8 py-2.5 hover:bg-white hover:text-black transition-all duration-500 group w-fit shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.3)]">
              <span className="bg-white/20 text-white rounded-full p-3 group-hover:bg-black group-hover:text-white transition-all duration-500">
                <ArrowRight size={18} />
              </span>
              <span className="text-sm font-bold tracking-widest uppercase">Start for free</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0807] py-12 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-10 flex flex-col md:flex-row justify-between items-center text-xs font-medium text-white/40">
          <div className="mb-8 md:mb-0 cursor-pointer group">
            <span className="font-serif text-lg text-white/80 italic font-bold tracking-[0.06em]">
              Aegean <span className="not-italic font-extrabold text-white/60">Editions</span>
            </span>
            <span className="ml-2 text-white/25 text-[10px] font-sans tracking-[0.25em] uppercase">Summer '26</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-6 mb-8 md:mb-0 tracking-widest uppercase text-[10px]">
            {NAV_LINKS.map(link => (
              <button key={link} type="button" className="hover:text-white transition-colors duration-300">{link}</button>
            ))}
          </div>
          <div className="flex items-center space-x-8">
            <span className="cursor-pointer hover:text-white transition-colors duration-300 font-semibold tracking-wide">shopify.com</span>
            <button className="bg-white/10 border border-white/10 text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-white hover:text-black transition-all duration-300 tracking-widest uppercase">
              Start for free
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
