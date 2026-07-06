import React, { useState, useEffect, useRef } from "react";
import { 
  TrendingUp, 
  Users, 
  Activity, 
  Calendar, 
  AlertTriangle, 
  Flame, 
  ArrowRight, 
  ExternalLink,
  ChevronRight,
  Download,
  Share2,
  Bookmark,
  Check,
  Award,
  Maximize2,
  Tag,
  Eye,
  X,
  Sparkles
} from "lucide-react";
import { Product, LaunchItem, Persona } from "../types";
import { INITIAL_PERSONAS } from "../data";
import SneakerVisual from "./SneakerVisual";

// Mini Sneaker Drawing Component using SVG Paths to fit inline visually
const InlineSneakerIcon = ({ colorClass = "text-[#FF6B35]" }: { colorClass?: string }) => (
  <svg viewBox="0 0 100 60" className={`w-8 h-8 ${colorClass} fill-current`}>
    <path d="M15 45c5-1 12-4 18-9 8-6 12-14 18-18s12-7 19-3c7 4 14 11 18 19 3 6 4 11 2 13s-5 1-13-1c-10-3-22-6-30-2-10 4-22 5-26 3s-6-2-8-2v2h3z" />
    <path d="M30 40c4-1 10-3 15-8 5-5 8-11 13-14 4-2 9-5 14-2s11 9 14 16c2 5 2 9 0 11s-5 1-11-1c-8-2-18-5-25-2-9 3-18 4-22 2v-2h2z" opacity="0.3" />
    <path d="M45 42h30v2H45z" />
  </svg>
);

interface AIPortfolioReportProps {
  currentMonth: string;
  currentMarketingNode: string;
  shoes: Product[];
  basketItems: Product[];
  calendarEvents: LaunchItem[];
  activePersonas: string[];
  onProductClick: (id: string) => void;
  onBackToList: () => void;
  reportTitle?: string;
  reportDate?: string;
}

export default function AIPortfolioReport({
  currentMonth,
  currentMarketingNode,
  shoes,
  basketItems,
  calendarEvents,
  activePersonas,
  onProductClick,
  onBackToList,
  reportTitle = "618大促选品排期策略报告",
  reportDate = "2026-05-26"
}: AIPortfolioReportProps) {
  const [activeSection, setActiveSection] = useState<number>(0);
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [showExportSuccess, setShowExportSuccess] = useState<boolean>(false);
  const [selectedLocalShoe, setSelectedLocalShoe] = useState<Product | null>(null);
  
  // Animation state triggers (scrolling into view triggers active effects)
  const [animateProgress, setAnimateProgress] = useState<boolean>(true);

  // References for scrolling
  const sectionRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null)
  ];

  // Derive products from basket or standard selection
  const targetProducts = basketItems.length > 0 ? basketItems : shoes;
  const sortedProducts = [...targetProducts].sort((a, b) => b.matchScore - a.matchScore);
  
  // Rules-based categorization for Chapter 3
  const heroProducts = sortedProducts.slice(0, 3);
  const subProducts = sortedProducts.slice(3, 8);
  const longtailProducts = sortedProducts.slice(8);

  const totalShoesCount = targetProducts.length || 1;
  const naCount = targetProducts.filter(p => p.type === "NA").length;
  const coCount = targetProducts.filter(p => p.type === "CO").length;
  const naPercentage = Math.round((naCount / totalShoesCount) * 100);
  const coPercentage = Math.round((coCount / totalShoesCount) * 100);

  // Active user target personas
  const matchedPersonas: Persona[] = INITIAL_PERSONAS.filter(p => activePersonas.includes(p.id));

  // Auto detect active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      let currentIdx = 0;
      let minDistance = 99999;
      sectionRefs.forEach((ref, idx) => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          const distance = Math.abs(rect.top - 120);
          if (distance < minDistance && rect.top < window.innerHeight / 2) {
            minDistance = distance;
            currentIdx = idx;
          }
        }
      });
      if (currentIdx >= 0) {
        setActiveSection(currentIdx);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (idx: number) => {
    setActiveSection(idx);
    if (sectionRefs[idx]?.current) {
      sectionRefs[idx].current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Helper dynamic sparkline values
  const getSparklineSvg = (seed: number, index: number) => {
    const values = [
      40 + (seed % 20),
      50 + (index * 12) % 30,
      45 + (seed * 7) % 40,
      60 + (seed % 10),
      72 + (index * 5) % 15,
      94 - (seed % 5),
    ];
    let d = `M 0,${60 - values[0]} `;
    for (let i = 1; i < values.length; i++) {
      d += `L ${(i * 24)},${60 - values[i]} `;
    }
    return (
      <svg className="w-24 h-12 text-[#FF6B35]" viewBox="0 0 120 60">
        <path d={d} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`${d} L 120,60 L 0,60 Z`} fill="rgba(255, 107, 53, 0.1)" />
      </svg>
    );
  };

  const getRadarPoints = (shoe: Product) => {
    const seed = shoe.name.charCodeAt(2) || 80;
    // Dimensions: 1. 搜索热度, 2. 人设匹配度, 3. 库存深度, 4. 视觉表现力, 5. 价格竞争力
    const dim1 = 70 + (seed % 25);
    const dim2 = shoe.matchScore;
    const dim3 = 60 + ((seed + 15) % 35);
    const dim4 = 75 + ((seed * 3) % 20);
    const dim5 = 55 + ((seed * 11) % 40);

    const center = 50;
    const size = 45;
    const points = [
      { x: center, y: center - (size * dim1) / 100 }, // Top
      { x: center + (size * dim2) / 100 * 0.95, y: center - (size * dim2) / 100 * 0.31 }, // Right top
      { x: center + (size * dim3) / 100 * 0.59, y: center + (size * dim3) / 100 * 0.81 }, // Right bottom
      { x: center - (size * dim4) / 100 * 0.59, y: center + (size * dim4) / 100 * 0.81 }, // Left bottom
      { x: center - (size * dim5) / 100 * 0.95, y: center - (size * dim5) / 100 * 0.31 }  // Left top
    ];

    return {
      scores: [dim1, dim2, dim3, dim4, dim5],
      ptsStr: points.map(p => `${p.x},${p.y}`).join(" ")
    };
  };

  const triggerExport = () => {
    setShowExportSuccess(true);
    setTimeout(() => {
      setShowExportSuccess(false);
      window.print();
    }, 1500);
  };

  return (
    <div className="relative text-left bg-zinc-50 dark:bg-[#0B0B0C] min-h-screen">
      
      {/* 2. Top Bar Navigation */}
      <nav className="sticky top-0 z-40 flex items-center justify-between px-6 h-14 bg-white/90 dark:bg-zinc-950/90 backdrop-blur border-b border-gray-150 dark:border-neutral-900 shadow-sm print:hidden">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBackToList}
            className="p-1 px-3 text-xs font-black italic uppercase text-gray-500 hover:text-black dark:hover:text-white border border-gray-200 dark:border-neutral-800 rounded-full flex items-center gap-1.5 transition-all"
          >
            ← 返回列表
          </button>
          <div className="h-4 w-[1px] bg-gray-200 dark:bg-neutral-800"></div>
          <span className="text-xs font-black italic uppercase tracking-wider text-[#111] dark:text-white">
            {reportTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={triggerExport}
            className="h-8 px-4 bg-black dark:bg-zinc-100 dark:text-black text-white hover:opacity-90 rounded-full text-[10px] font-black italic uppercase flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 stroke-[3px]" />
            <span>导出 PDF (A4)</span>
          </button>
          <button 
            onClick={() => setShowShareModal(true)}
            className="h-8 px-4 border border-gray-200 dark:border-neutral-800 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-full text-[10px] font-bold flex items-center gap-1.5 text-gray-600 dark:text-gray-300 transition-all cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#FF6B35]" />
            <span>微信长图分享</span>
          </button>
        </div>
      </nav>

      {/* 3. Floating Sidebar Navigation Dots (Magazine Chapter Navigator) */}
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 z-30 print:hidden hidden lg:flex">
        {[
          { num: "00", name: "封面" },
          { num: "01", name: "潮流热点" },
          { num: "02", name: "人群提取" },
          { num: "03", name: "分级匹配" },
          { num: "04", name: "潜力评估" },
          { num: "05", name: "排期策略" },
          { num: "06", name: "建议风险" }
        ].map((sec, idx) => {
          const isSelected = activeSection === idx;
          return (
            <button 
              key={idx}
              onClick={() => scrollToSection(idx)}
              className="group flex items-center gap-2 text-right justify-end cursor-pointer"
            >
              <span className={`text-[9px] font-mono tracking-tighter opacity-0 group-hover:opacity-100 transition-all duration-300 ${isSelected ? 'text-[#FF6B35] font-bold opacity-100' : 'text-gray-400'}`}>
                {sec.name}
              </span>
              <div className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                isSelected 
                  ? "bg-[#FF6B35] border-[#FF6B35] scale-125" 
                  : "bg-transparent border-gray-400 group-hover:bg-gray-300 group-hover:border-gray-500"
              }`} />
            </button>
          );
        })}
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-0 py-6 space-y-16 pb-28">

        {/* ========================================================= */}
        {/* CHAPTER 0: COVER PAGE (杂志封面 - 纯黑/深色封面) */}
        {/* ========================================================= */}
        <section 
          ref={sectionRefs[0]} 
          className="relative bg-[#111112] text-white rounded-[32px] p-8 md:p-14 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[580px] border border-zinc-800 animate-slide-up"
        >
          {/* Cover decorative stripes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FF6B35]/25 to-transparent rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-gradient-to-tr from-zinc-800/40 to-transparent rounded-full blur-3xl pointer-events-none" />

          {/* Core Nike Identity Header */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black italic tracking-tighter">NIKE</span>
              <span className="text-2xl font-black italic tracking-tighter text-[#FF6B35] font-serif">SQUAD</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-black tracking-widest text-[#FF6B35] uppercase block">DECISION ALIGNMENT</span>
              <span className="text-[9px] font-mono text-gray-500 block mt-0.5">EST. 2026 / HIGH STANDARD</span>
            </div>
          </div>

          {/* Cover Title Area */}
          <div className="my-10 space-y-4">
            <span className="bg-[#FF6B35]/10 text-[#FF6B35] text-[10px] font-black italic uppercase px-3 py-1 rounded border border-[#FF6B35]/25 tracking-widest inline-block">
              INTERNAL BOARDROOM DELIBERATIONS
            </span>
            <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter leading-[1.1] text-white">
              618年中狂欢大促<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-400 to-[#FF6B35]">
                选品货盘与每日排期
              </span><br />
              综合谋划决策报告
            </h1>
            <p className="text-gray-400 max-w-lg text-xs leading-relaxed font-normal">
              本篇报告深入剖析 Nike 大中华区線上零售大促热力、主力消费人势偏好与商机，系统化建立 Q2·618 “蓄水期-预售期-爆发期-返场期” 的主推、辅推及长尾配货盘排期机制，供核心操盘会审议决策。
            </p>
          </div>

          {/* Cover Footer Metadata */}
          <div className="pt-6 border-t border-zinc-800 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-[9px] text-gray-500 uppercase tracking-widest block">企划周期范围</span>
              <span className="font-bold text-gray-200 mt-1 block">5月26日 - 6月25日</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-500 uppercase tracking-widest block">决策核心节点</span>
              <span className="font-bold text-[#FF6B35] mt-1 block">6月年中狂欢大促</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-500 uppercase tracking-widest block">生成执行日期</span>
              <span className="font-bold text-gray-200 mt-1 block">{reportDate} (系统生成)</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-500 uppercase tracking-widest block">智能主脑引擎</span>
              <span className="font-bold text-gray-200 mt-1 block flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#FF6B35]" /> Nike 智囊 1.2
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* CHAPTER 1: TRENDS (第一章：潮流热点解析) */}
        {/* ========================================================= */}
        <section 
          ref={sectionRefs[1]} 
          className="bg-white dark:bg-[#151516] rounded-[24px] p-8 shadow-md border border-gray-100 dark:border-neutral-900 relative"
        >
          {/* Chapter header */}
          <div className="flex items-baseline gap-3 mb-6 border-b border-gray-100 dark:border-neutral-900 pb-4">
            <span className="text-3xl font-black text-[#FF6B35] font-mono leading-none">01</span>
            <div className="text-left">
              <h2 className="text-lg font-black text-[#111] dark:text-white">潮流热点解析 · 节点透视</h2>
              <p className="text-[10px] text-gray-400">Q2·618大促 | 5月26日-6月25日 线上搜索情绪精估</p>
            </div>
          </div>

          {/* Hot keyword tag cloud */}
          <div className="mb-8">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block mb-3">
              🔥 趋势关键词热力云 (SIZE REPRESENTS VOLUME)
            </span>
            <div className="flex flex-wrap gap-2 p-5 bg-zinc-50 dark:bg-zinc-900/60 rounded-2xl border border-gray-100 dark:border-neutral-900 items-center justify-center">
              {[
                { name: "复古慢跑鞋", size: "text-lg md:text-2xl font-black text-[#FF6B35]" },
                { name: "Dunk熊猫配色", size: "text-base md:text-xl font-extrabold text-[#FF6B35]/80" },
                { name: "千禧机能老爹鞋", size: "text-base font-bold text-gray-800 dark:text-gray-100" },
                { name: "大学蓝高帮板鞋", size: "text-sm font-bold text-[#FF6B35]/90" },
                { name: "舒适透气华夫", size: "text-xs font-semibold text-gray-500" },
                { name: "户外防风防滑", size: "text-base font-black text-[#111] dark:text-white" },
                { name: "实战缓震碳板", size: "text-xs text-gray-400" },
                { name: "极简百搭通勤", size: "text-sm font-medium text-gray-400" },
                { name: "太空银反光材质", size: "text-xs font-bold text-gray-600 dark:text-gray-300" }
              ].map((wd, i) => (
                <span key={i} className={`px-2.5 py-1 ${wd.size} hover:scale-105 transition-transform duration-200 cursor-default whitespace-nowrap`}>
                  {wd.name}
                </span>
              ))}
            </div>
          </div>

          {/* Core insights */}
          <div className="space-y-4 text-left">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block">
              💡 核心趋势发现与洞察 (AI TREND DISCOVERY)
            </span>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: "复古潮流搜索持续看涨",
                  trend: "环比活跃飙升 +37%",
                  desc: "大促搜索结果反馈，华夫及Vomero等复古休闲、太空金属色元素具有首推心智偏好度，长尾爆发动力充沛。",
                  seed: 45
                },
                {
                  title: "Dunk 系列板鞋极客爆发",
                  trend: "偏好转化高达 TOP 1",
                  desc: "以校园运动党为首的低单价、硬朗色系板鞋搜索频次在端午及618预售前夕攀顶，形成明确蓄水爆款倾向。",
                  seed: 67
                },
                {
                  title: "轻机能户外防滑引流",
                  trend: "户外搜索激增 +42%",
                  desc: "轻越野和高敏城市慢跑交融，兼顾日常通勤与正装替代款型是白领群落近期爆发的最大心智支撑点。",
                  seed: 89
                }
              ].map((ins, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-gray-100 dark:border-neutral-850 bg-zinc-50/20 dark:bg-zinc-900/10 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xs font-black text-gray-900 dark:text-zinc-150">{ins.title}</h4>
                      <span className="text-[9px] bg-orange-50 dark:bg-orange-950/20 text-[#FF6B35] font-bold px-1.5 py-0.5 rounded-md whitespace-nowrap">{ins.trend}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 leading-relaxed font-normal mb-3">{ins.desc}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-100 dark:border-neutral-800 pt-2 shrink-0">
                    <span className="text-[8px] font-mono text-gray-400">近30天搜索趋势</span>
                    {getSparklineSvg(ins.seed, idx)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Overall Trend Metric Box */}
          <div className="mt-6 p-4 bg-orange-50/40 dark:bg-orange-950/10 border border-orange-100 dark:border-[#FF6B35]/15 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF6B35] text-white flex items-center justify-center animate-bounce">
                <Flame className="w-5 h-5 fill-current text-white" />
              </div>
              <div>
                <span className="text-[9px] text-[#FF6B35] font-black uppercase tracking-wider block">CURRENT HEAT COEFFICIENT</span>
                <span className="font-black italic text-lg text-gray-800 dark:text-zinc-150">本季潮流热力综合指数极高 (HIGH CONVERSION RISK)</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-4xl font-extrabold italic text-[#FF6B35]">97.8</span>
              <span className="text-[8px] text-gray-400 block tracking-widest uppercase mt-0.5">ALGORITHM VALUE</span>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* CHAPTER 2: PERSONAS (第二章：核心人群提取) */}
        {/* ========================================================= */}
        <section 
          ref={sectionRefs[2]} 
          className="bg-white dark:bg-[#151516] rounded-[24px] p-8 shadow-md border border-gray-100 dark:border-neutral-900"
        >
          <div className="flex items-baseline gap-3 mb-6 border-b border-gray-100 dark:border-neutral-900 pb-4">
            <span className="text-3xl font-black text-[#FF6B35] font-mono leading-none">02</span>
            <div className="text-left">
              <h2 className="text-lg font-black text-[#111] dark:text-white">高敏核心人群提取</h2>
              <p className="text-[10px] text-gray-400">4位核心 AI 推荐主力人势卡片定位及自选辅助</p>
            </div>
          </div>

          {/* Persona Card Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {INITIAL_PERSONAS.slice(0, 4).map((p) => {
              const matched = matchedPersonas.some(mp => mp.id === p.id);
              return (
                <div 
                  key={p.id}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                    matched 
                      ? "border-[#FF6B35] bg-orange-50/10 dark:bg-orange-950/5 ring-1 ring-[#FF6B35]/25" 
                      : "border-gray-100 dark:border-neutral-850 opacity-60 bg-gray-50/50"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-black ${p.avatarColor}`}>
                        {p.name[0]}
                      </div>
                      <h4 className="text-xs font-black text-[#111] dark:text-white uppercase truncate">{p.name}</h4>
                    </div>

                    <span className="text-[8px] font-extrabold uppercase bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-gray-500 inline-block tracking-tight">
                      {p.cycle}
                    </span>

                    <p className="text-[10px] text-gray-500 leading-relaxed font-normal">
                      {p.id === 'campus' && "开学季及618预售备货搜索飙升63%，Dunk品类偏好度绝对占据TOP1。"}
                      {p.id === 'retro' && "街头极客最爱千禧银反光跑鞋，得物及小红书安度极高，具有爆品潜力。"}
                      {p.id === 'runner' && "端午户外潮带动碳板日常及越野鞋搜索上升35%，是高端品销售保障。"}
                      {p.id === 'office' && "都市白领及正装过渡需求，追求透气、软弹，主控千元轻中端华夫爆款。"}
                    </p>
                  </div>

                  <div className="mt-4 pt-2 border-t border-gray-100 dark:border-neutral-800 shrink-0">
                    <div className="flex justify-between items-center text-[9px] text-[#FF6B35] font-bold mb-1">
                      <span>潮流热力值</span>
                      <span>{p.id === 'campus' ? '92%' : p.id === 'retro' ? '88%' : p.id === 'runner' ? '76%' : '82%'}</span>
                    </div>
                    <div className="w-full h-1 bg-gray-100 dark:bg-zinc-850 rounded-full overflow-hidden">
                      <div 
                        style={{ width: p.id === 'campus' ? '92%' : p.id === 'retro' ? '88%' : p.id === 'runner' ? '76%' : '82%' }}
                        className="h-full bg-[#FF6B35]" 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* User selected auxiliary list */}
          <div className="p-4 bg-zinc-50 dark:bg-zinc-900/40 rounded-2xl border border-gray-100 dark:border-neutral-900 text-left">
            <span className="text-[9.5px] font-extrabold text-gray-400 uppercase tracking-wider block mb-2">
              👤 操盘人手自选輔助定位标签 (AUXILIARY AUDIENCES)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {matchedPersonas.filter(mp => !['campus', 'retro', 'runner', 'office'].includes(mp.id)).length > 0 ? (
                matchedPersonas.filter(mp => !['campus', 'retro', 'runner', 'office'].includes(mp.id)).map(mp => (
                  <span key={mp.id} className="text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 border border-emerald-500/20 px-2.5 py-1 rounded-full whitespace-nowrap">
                    👤 {mp.name} (辅助重塑)
                  </span>
                ))
              ) : (
                <span className="text-[10px] text-gray-400 italic font-normal">暂无选定辅助人设，以四大主推人设（校园/复古/跑者/白领）进行双核驱动。</span>
              )}
            </div>
            
            <div className="mt-3.5 pt-3 border-t border-gray-200/50 dark:border-neutral-800/60 flex items-center justify-between text-[11px] text-gray-600 dark:text-gray-300">
              <span className="font-extrabold text-black dark:text-white uppercase shrink-0">人群策略总论：</span>
              <p className="text-right text-[10px] italic leading-normal text-gray-400">
                "本季大促以 <b>复古潮人</b> 与 <b>校园运动青年</b> 为双核心破局，<b>都市轻运动</b> 与 <b>硬核竞速跑者</b> 辅助两翼实现阶梯流量变现。"
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* CHAPTER 3: GOODS LISTING (第三章：选品匹配与分级) */}
        {/* ========================================================= */}
        <section 
          ref={sectionRefs[3]} 
          className="bg-white dark:bg-[#151516] rounded-[24px] p-8 shadow-md border border-gray-100 dark:border-neutral-900"
        >
          <div className="flex items-baseline gap-3 mb-6 border-b border-gray-100 dark:border-neutral-900 pb-4">
            <span className="text-3xl font-black text-[#FF6B35] font-mono leading-none">03</span>
            <div className="text-left">
              <h2 className="text-lg font-black text-[#111] dark:text-white">选品匹配与分级定产表</h2>
              <p className="text-[10px] text-gray-400">基于AI算法主推/副推/长尾分区，多维商品类别占比分析</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Split Grade Table Column (Left 2 columns) */}
            <div className="md:col-span-2 space-y-4">
              
              {/* HERO (主推级 - Left Orange Frame) */}
              <div className="border-l-4 border-[#FF6B35] pl-3.5 bg-orange-50/5 dark:bg-orange-950/2 p-3 rounded-r-2xl border border-gray-100 dark:border-neutral-850">
                <span className="text-[10px] font-black text-[#FF6B35] uppercase tracking-wider block mb-2 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-[#FF6B35]" /> HERO 主推货盘 (HIGH ATTENTION - 3 SKU MAX)
                </span>
                
                <div className="space-y-2">
                  {heroProducts.map((p, idx) => (
                    <div 
                      key={p.id}
                      onClick={() => setSelectedLocalShoe(p)}
                      className="flex items-center justify-between p-2 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 rounded-xl cursor-pointer transition text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <InlineSneakerIcon />
                        <div className="text-left">
                          <span className="font-extrabold text-[#111] dark:text-white line-clamp-1">{p.name}</span>
                          <span className="text-[8.5px] font-bold text-gray-400">匹配人涉: {INITIAL_PERSONAS.find(per => per.id === p.primaryPersonaId)?.name || "主力圈层"}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[9px] bg-black text-white px-1.5 py-0.5 rounded font-bold uppercase">{p.type === 'NA' ? '新品' : '重塑'}</span>
                        <div className="text-right">
                          <strong className="text-[#FF6B35] font-black">{p.matchScore}%</strong>
                          <span className="block text-[7.5px] text-gray-400 uppercase tracking-widest mt-0.5 leading-none">MATCH</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {heroProducts.length === 0 && <p className="text-[10px] text-gray-450 italic py-2">暂无主推品，请至「智能选品」添加产品到选品库。</p>}
                </div>
              </div>

              {/* SUPPORTIVE (辅推级 - Left Blue Frame) */}
              <div className="border-l-4 border-blue-500 pl-3.5 bg-blue-50/5 dark:bg-transparent p-3 rounded-r-2xl border border-gray-100 dark:border-neutral-850">
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-wider block mb-2 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-blue-500" /> SUPPORTIVE 辅推精品 (INTERMEDIATE ROLE)
                </span>
                
                <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                  {subProducts.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => setSelectedLocalShoe(p)}
                      className="flex items-center justify-between p-1.5 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50 rounded-xl cursor-pointer transition text-[11px]"
                    >
                      <div className="flex items-center gap-2">
                        <InlineSneakerIcon colorClass="text-blue-500" />
                        <div className="text-left font-normal">
                          <span className="font-bold text-[#111] dark:text-white">{p.name}</span>
                          <span className="text-[8px] text-gray-400 block">人设: {INITIAL_PERSONAS.find(per => per.id === p.primaryPersonaId)?.name || p.primaryPersonaId}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-[8px] border border-gray-200.5 px-1 py-0.5 rounded text-gray-500 uppercase">{p.type}</span>
                        <strong className="text-blue-500 font-extrabold">{p.matchScore}%</strong>
                      </div>
                    </div>
                  ))}
                  {subProducts.length === 0 && <p className="text-[10px] text-gray-450 italic py-2">暂无辅推精品。</p>}
                </div>
              </div>

              {/* LONGTAIL (长尾级 - Left Gray Frame) */}
              <div className="border-l-4 border-gray-300 pl-3.5 bg-gray-50/10 p-3 rounded-r-2xl border border-gray-100 dark:border-neutral-850">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-2">
                  長尾常规货盘 LONGTAIL STABLE (LIQUIDATION SHIELD)
                </span>
                
                <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto pr-1 text-left text-[10px]">
                  {longtailProducts.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => setSelectedLocalShoe(p)}
                      className="p-2 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/40 rounded-lg border border-dashed border-gray-100 dark:border-neutral-800 cursor-pointer flex justify-between items-center"
                    >
                      <span className="font-semibold text-gray-600 dark:text-gray-300 truncate max-w-[120px]">{p.name}</span>
                      <span className="text-[8px] text-gray-400 font-mono italic">{p.matchScore}%</span>
                    </div>
                  ))}
                  {longtailProducts.length === 0 && <p className="text-[10px] text-gray-450 italic col-span-2 py-1">暂无长尾库商品。</p>}
                </div>
              </div>

            </div>

            {/* NA vs CO Pie Chart Column (Right 1 column) */}
            <div className="md:col-span-1 p-5 rounded-3xl border border-gray-100 dark:border-neutral-850 bg-zinc-50/25 dark:bg-zinc-800/10 flex flex-col items-center justify-between">
              <div className="text-center w-full">
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block mb-1">
                  货盘构成比率 (NA/CO RATIO)
                </span>
                <span className="text-[8px] text-gray-400 block mb-4">新品(NA) VS 经典款配色复刻(CO)</span>
              </div>

              {/* Custom SVG Pie Chart */}
              <div className="relative w-32 h-32 my-2 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#111" strokeWidth="20" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    fill="transparent" 
                    stroke="#FF6B35" 
                    strokeWidth="20" 
                    strokeDasharray={`${2 * Math.PI * 40 * naPercentage / 100} ${2 * Math.PI * 40}`} 
                  />
                </svg>
                {/* Center text representing dynamic total Count */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-black italic text-[#111] dark:text-white">{targetProducts.length}</span>
                  <span className="text-[8px] font-bold text-gray-400 tracking-widest uppercase">SKU 货盘</span>
                </div>
              </div>

              {/* Pie details indicator */}
              <div className="w-full space-y-1.5 pt-4 text-xs">
                <div className="flex justify-between items-center text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
                    <span>新品 (NA款型)</span>
                  </div>
                  <strong className="text-[#FF6B35] font-black">{naCount}款 | {naPercentage}%</strong>
                </div>
                <div className="flex justify-between items-center text-gray-600 dark:text-gray-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#111111] dark:bg-white" />
                    <span>续作 (CO经典款)</span>
                  </div>
                  <strong className="text-[#111] dark:text-white font-black">{coCount}款 | {coPercentage}%</strong>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* CHAPTER 4: CORE PRODUCTS RADAR (第四章：爆款潜力分析与五维图) */}
        {/* ========================================================= */}
        <section 
          ref={sectionRefs[4]} 
          className="bg-white dark:bg-[#151516] rounded-[24px] p-8 shadow-md border border-gray-100 dark:border-neutral-900"
        >
          <div className="flex items-baseline gap-3 mb-6 border-b border-gray-100 dark:border-neutral-900 pb-4">
            <span className="text-3xl font-black text-[#FF6B35] font-mono leading-none">04</span>
            <div className="text-left">
              <h2 className="text-lg font-black text-[#111] dark:text-white">爆款潜力诊断五维分析</h2>
              <p className="text-[10px] text-gray-400">针对最强主推款和辅推款，采用多维雷达与AI综合评价诊断机制</p>
            </div>
          </div>

          <div className="space-y-6">
            
            {/* 1. Main Hero larger section cards */}
            <div className="space-y-4 text-left">
              <span className="text-[10px] font-black text-[#FF6B35] tracking-widest uppercase block mb-3">
                ⭐ HERO 主推单品深度分析评估 (DETAILED SCORES & RADAR)
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {heroProducts.map((p, pIdx) => {
                  const radar = getRadarPoints(p);
                  // Calculate dynamic potential overall index
                  const sumScores = radar.scores.reduce((a, b) => a + b, 0);
                  const potScore = Math.round(sumScores / 5);

                  return (
                    <div 
                      key={p.id}
                      className="bg-zinc-50/30 dark:bg-zinc-900/10 rounded-3xl p-5 border border-gray-100 dark:border-neutral-850 flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between">
                        <div className="font-black text-xs text-black dark:text-zinc-150 text-left">
                          <span className="text-[9px] bg-[#FF6B35]/10 border border-[#FF6B35]/30 text-[#FF6B35] px-1.5 py-0.5 rounded tracking-tighter uppercase font-bold mr-1.5 inline-block">
                            主推-{pIdx + 1}
                          </span>
                          <span className="text-xs font-black uppercase text-gray-900 dark:text-white leading-tight block mt-1 hover:text-[#FF6B35] cursor-pointer" onClick={() => setSelectedLocalShoe(p)}>
                            {p.name}
                          </span>
                        </div>
                        
                        <div className="text-right">
                          <span className="block text-[8px] text-gray-400 tracking-wider">潜力评分</span>
                          <strong className="text-3xl font-black italic text-[#FF6B35]">{potScore}</strong>
                          <span className="text-[8.5px] text-gray-400">/100</span>
                        </div>
                      </div>

                      {/* Score line bar */}
                      <div className="w-full h-1 bg-gray-100 dark:bg-zinc-850 rounded-full overflow-hidden mt-2">
                        <div 
                          style={{ width: `${potScore}%` }}
                          className="h-full bg-[#FF6B35]" 
                        />
                      </div>

                      {/* Radar & Dimensions visualization */}
                      <div className="grid grid-cols-2 gap-4 items-center mt-4">
                        
                        {/* Custom SVG Radar drawing */}
                        <div className="w-28 h-28 mx-auto relative">
                          <svg viewBox="0 0 100 100" className="w-full h-full text-zinc-300 dark:text-zinc-700">
                            {/* Inner web lines */}
                            <polygon points="50,5 95,39 77,93 23,93 5,39" fill="none" stroke="currentColor" strokeWidth="0.5" />
                            <polygon points="50,18 83,43 70,80 30,80 17,43" fill="none" stroke="currentColor" strokeWidth="0.5" />
                            <polygon points="50,32 68,48 60,68 40,68 32,48" fill="none" stroke="currentColor" strokeWidth="0.5" />
                            {/* Cross lines */}
                            <line x1="50" y1="50" x2="50" y2="5" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2" />
                            <line x1="50" y1="50" x2="95" y2="39" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2" />
                            <line x1="50" y1="50" x2="77" y2="93" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2" />
                            <line x1="50" y1="50" x2="23" y2="93" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2" />
                            <line x1="50" y1="50" x2="5" y2="39" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2" />
                            
                            {/* Score filled area in Nike Orange with outline */}
                            <polygon 
                              points={radar.ptsStr} 
                              fill="rgba(255, 107, 53, 0.25)" 
                              stroke="#FF6B35" 
                              strokeWidth="2" 
                            />
                          </svg>
                        </div>

                        {/* Dimensions text mapping list */}
                        <div className="text-[9px] text-gray-500 space-y-1">
                          <div className="flex justify-between">
                            <span>1. 搜索热度</span>
                            <span className="font-extrabold text-gray-800 dark:text-zinc-300">{radar.scores[0]}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>2. 人设匹配</span>
                            <span className="font-extrabold text-[#FF6B35]">{p.matchScore}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>3. 库存深度</span>
                            <span className="font-extrabold text-gray-800 dark:text-zinc-300">{radar.scores[2]}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>4. 视觉表现</span>
                            <span className="font-extrabold text-gray-800 dark:text-zinc-300">{radar.scores[3]}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>5. 价格竞争</span>
                            <span className="font-extrabold text-gray-800 dark:text-zinc-300">{radar.scores[4]}</span>
                          </div>
                        </div>

                      </div>

                      {/* AI Audit summary */}
                      <div className="mt-4 p-3 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-neutral-850 text-[10px] text-gray-400 font-normal leading-relaxed text-left">
                        <b>AI 研判建议</b>：该品极契合受众群体。{p.type === 'NA' ? '作为首发新品，核心在于前期蓄水心智铺垫及高潮期直播间倾斜投放。' : '作为经典配色改良，转化确定性极强，主力规避爆发黄金期恶意同质竞争竞品即可。'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Lower-profile auxiliary grid list for Supportive products */}
            <div className="pt-4 border-t border-gray-100 dark:border-neutral-900">
              <span className="text-[10px] font-black text-gray-400 tracking-wider uppercase block mb-3">
                精品辅推及余款综合潜力诊断摘要 (SUPPORTIVE POTENTIALS)
              </span>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-left">
                {subProducts.map((p, sIdx) => {
                  const radar = getRadarPoints(p);
                  const sumScores = radar.scores.reduce((a, b) => a + b, 0);
                  const potScore = Math.round(sumScores / 5);

                  return (
                    <div 
                      key={p.id}
                      onClick={() => setSelectedLocalShoe(p)}
                      className="p-3 rounded-2xl bg-zinc-50/20 dark:bg-zinc-900/10 border border-gray-100 dark:border-neutral-850 hover:border-blue-500/40 cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-1 text-[9px] font-extrabold">
                          <span className="text-blue-500">辅推-{sIdx + 1}</span>
                          <span className="text-gray-400">{potScore}分</span>
                        </div>
                        <h4 className="text-[10px] font-extrabold text-gray-800 dark:text-white line-clamp-2 h-7 leading-tight mb-1.5">{p.name}</h4>
                      </div>

                      <div className="w-full bg-gray-100 dark:bg-zinc-850 h-1.5 rounded-full overflow-hidden mt-1 grow-0 shrink-0">
                        <div style={{ width: `${potScore}%` }} className="h-full bg-blue-500" />
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-4 p-3 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl border border-gray-100 dark:border-neutral-950 text-[10px] text-gray-500 font-normal">
                💬 <b>长尾款综合提示说明</b>：后续长尾常规款式，无需单款消耗重度宣发，系统已设定置于爆发期底部作自然轮播并排产至大促尾端的返场甩货清库环节，保障平稳资金安全流转。
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* CHAPTER 5: TIMELINE & CALENDAR (第五章：排期策略与日历) */}
        {/* ========================================================= */}
        <section 
          ref={sectionRefs[5]} 
          className="bg-white dark:bg-[#151516] rounded-[24px] p-8 shadow-md border border-gray-100 dark:border-neutral-900"
        >
          <div className="flex items-baseline gap-3 mb-6 border-b border-gray-100 dark:border-neutral-900 pb-4">
            <span className="text-3xl font-black text-[#FF6B35] font-mono leading-none">05</span>
            <div className="text-left">
              <h2 className="text-lg font-black text-[#111] dark:text-white">上新排期每日日历全案</h2>
              <p className="text-[10px] text-gray-400">基于“蓄水期-预售期-爆发期-返场期”四段大促机制动态编织全盘日历</p>
            </div>
          </div>

          <div className="space-y-6">
            
            {/* 1. Schedule Summary banner */}
            <div className="p-4 bg-orange-50/20 dark:bg-orange-950/2 border border-orange-100/45 dark:border-[#FF6B35]/20 rounded-2xl text-left text-xs text-gray-700 dark:text-gray-300">
              <span className="text-[10px] font-black text-[#FF6B35] uppercase tracking-wider block mb-1">
                📅 大促排期核心指导策略 (SCHEDULING RULE ENGINE)
              </span>
              <p className="font-normal text-[11px] leading-relaxed">
                "首发新品（主推1）于<b>蓄水首日（5.26）</b>抢跑种草；第2主推间隔7天接棒<b>（6.02）</b>；大牌主推3卡点<b>预售中期（6.08）</b>加倍拉踩；匹配的精品辅推款紧跟其后<b>2-3天</b>打交叉中继配置发售，普通及常规货架爆发高潮期集中倾泻出清，实现大中华流转完美落日。"
              </p>
            </div>

            {/* 2. Four Phases Matrix Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-left text-xs">
              {[
                {
                  phase: "蓄水期 (WIND-UP)",
                  range: "5.26 - 6.03",
                  bg: "bg-blue-50/30 border-blue-200 text-blue-600 dark:bg-blue-950/10 dark:border-blue-900/30 dark:text-blue-400",
                  badge: "bg-blue-500",
                  goal: "打响第1爆款首轮心智种草",
                  items: heroProducts.slice(0, 2),
                  channel: "直播间蓄水预热 & 首页卡位"
                },
                {
                  phase: "预售期 (PRESALE)",
                  range: "6.04 - 6.13",
                  bg: "bg-amber-50/30 border-amber-200 text-amber-600 dark:bg-amber-950/10 dark:border-amber-900/30 dark:text-amber-400",
                  badge: "bg-amber-500",
                  goal: "冲刺加购，第3主推顶峰拦截",
                  items: heroProducts.slice(2, 3).concat(subProducts.slice(0, 1)),
                  channel: "首页明星专属 & 会员日抢跑"
                },
                {
                  phase: "爆发期 (BURST CAMPAIGN)",
                  range: "6.14 - 6.18",
                  bg: "bg-orange-50/40 border-[#FF6B35]/30 text-[#FF6B35] dark:bg-orange-950/10 dark:border-[#FF6B35]/20",
                  badge: "bg-[#FF6B35]",
                  goal: "全量轮播，自然倾泻爆发盛典",
                  items: subProducts.slice(1, 4),
                  channel: "24H 连续直播 & 跨店满减满赠"
                },
                {
                  phase: "返场期 (RETURN SALE)",
                  range: "6.19 - 6.25",
                  bg: "bg-gray-50 dark:bg-zinc-900/40 border-gray-200 dark:border-neutral-800 text-gray-500 dark:text-gray-400",
                  badge: "bg-gray-450",
                  goal: "甩尾收割，集中仓储快速甩货",
                  items: longtailProducts.slice(0, 2),
                  channel: "会员返场加赠机制 / 清货老店"
                }
              ].map((ph, pi) => (
                <div key={pi} className={`p-4 rounded-2xl border ${ph.bg} flex flex-col justify-between h-[230px]`}>
                  <div>
                    <div className="flex items-center justify-between font-black uppercase tracking-tight mb-1 shrink-0">
                      <span>{ph.phase}</span>
                      <span className="text-[8px] font-mono text-gray-450">{ph.range}</span>
                    </div>
                    <span className="text-[9px] text-gray-500 leading-normal block mb-2 mt-0.5">关键目标：{ph.goal}</span>
                    
                    <div className="space-y-1.5 mt-2">
                      <span className="text-[8px] font-bold text-gray-405 block uppercase">配置货架商品</span>
                      <div className="flex gap-1 overflow-x-auto max-w-[190px] scrollbar-none py-1.5 shrink-0">
                        {ph.items.map((it, idx) => (
                          <div 
                            key={idx} 
                            onClick={() => setSelectedLocalShoe(it)}
                            className="bg-white/70 dark:bg-zinc-900/60 p-1 rounded-lg border border-gray-150 dark:border-neutral-800 text-left cursor-pointer w-20 shrink-0 select-none group"
                            title={it.name}
                          >
                            <InlineSneakerIcon />
                            <p className="text-[8px] font-extrabold text-gray-800 dark:text-gray-200 truncate mt-1">{it.name}</p>
                          </div>
                        ))}
                        {ph.items.length === 0 && <span className="text-[8.5px] text-gray-400 italic">空载轮替中</span>}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-gray-200 dark:border-neutral-800/80 pt-2 shrink-0">
                    <span className="text-[8.5px] font-mono text-gray-400 block truncate">露出渠道: {ph.channel}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 3. Immersive Calendar Section (Full calendar matrix preview representation) */}
            <div className="border border-gray-150 dark:border-neutral-900 rounded-3xl p-5 bg-zinc-50/20 dark:bg-[#1A1A1B] text-left text-xs overflow-hidden">
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block mb-4">
                📊 全景智能日历每日定产甘特图 (618 DYNAMIC TIMELINE MATRIX - JUN 2026)
              </span>

              {/* Grid block representation of major dates */}
              <div className="grid grid-cols-4 md:grid-cols-7 gap-1.5 font-mono text-[9px] text-zinc-400">
                {[
                  // Reservoir Phase (蓄水期)
                  { d: "26", m: "5", label: "主推①蓄水种草", shoe: heroProducts[0], col: "border-blue-500 bg-blue-50/20" },
                  { d: "27", m: "5", label: "常规蓄存", col: "border-gray-200" },
                  { d: "28", m: "5", label: "辅推①配投", shoe: subProducts[0], col: "border-blue-300 bg-blue-50/10" },
                  { d: "29", m: "5", label: "辅推②配投", shoe: subProducts[1], col: "border-blue-300 bg-blue-50/10" },
                  { d: "30", m: "5", label: "常规中继", col: "border-gray-200" },
                  { d: "31", m: "5", label: "常规中继", col: "border-gray-200" },
                  { d: "01", m: "6", label: "周首蓄水", col: "border-gray-200" },
                  // Presale Phase (预售期)
                  { d: "02", m: "6", label: "主推②接力", shoe: heroProducts[1], col: "border-amber-400 bg-amber-50/20" },
                  { d: "03", m: "6", label: "预留缓冲", col: "border-gray-250" },
                  { d: "04", m: "6", label: "辅推③中继", shoe: subProducts[2], col: "border-amber-300 bg-amber-50/10" },
                  { d: "05", m: "6", label: "辅推④中继", shoe: subProducts[3], col: "border-amber-300 bg-amber-50/10" },
                  { d: "06", m: "6", label: "预告引流", col: "border-gray-200" },
                  { d: "07", m: "6", label: "预售中点", col: "border-gray-200" },
                  { d: "08", m: "6", label: "主推③抢顶", shoe: heroProducts[2], col: "border-[#FF6B35] bg-orange-50/20" },
                  // Peak Burst (爆发高潮)
                  { d: "09", m: "6", label: "预高潮拉票", col: "border-gray-200" },
                  { d: "10", m: "6", label: "辅推⑤协同", shoe: subProducts[4], col: "border-[#FF6B35]/60 bg-orange-50/10" },
                  { d: "11", m: "6", label: "大促引力", col: "border-gray-200" },
                  { d: "12", m: "6", label: "大促引力", col: "border-gray-200" },
                  { d: "13", m: "6", label: "大促前夜", col: "border-gray-200" },
                  { d: "14", m: "6", label: "爆发首夜", shoe: subProducts[1] || longtailProducts[0], col: "border-[#FF6B35]/80 bg-orange-50/25" },
                  { d: "15", m: "6", label: "爆发爆发", col: "border-[#FF6B35] bg-orange-50/25" },
                  { d: "16", m: "6", label: "爆发阶段", col: "border-[#FF6B35] bg-orange-50/25" },
                  { d: "17", m: "6", label: "爆发阶段", col: "border-[#FF6B35] bg-orange-50/25" },
                  { d: "18", m: "6", label: "618狂战", shoe: heroProducts[0], col: "border-[#FF6B35] bg-orange-50/30 font-black text-[#FF6B35]" },
                  // Return (返场)
                  { d: "19", m: "6", label: "返场甩库", shoe: longtailProducts[0], col: "border-gray-300 bg-gray-50/30" },
                  { d: "20", m: "6", label: "库存清仓", col: "border-gray-200" },
                  { d: "21", m: "6", label: "返场甩库", shoe: longtailProducts[1], col: "border-gray-300 bg-gray-50/30" },
                  { d: "22", m: "6", label: "收盘盘点", col: "border-gray-250" }
                ].map((cd, ci) => (
                  <div 
                    key={ci} 
                    className={`p-2 border rounded-xl flex flex-col justify-between h-[80px] bg-white dark:bg-zinc-900 transition-all ${cd.col} text-left`}
                  >
                    <div className="flex justify-between items-center shrink-0">
                      <span className="font-bold text-gray-500">{cd.m}/{cd.d}</span>
                      {cd.shoe && <span className="w-1.5 h-1.5 bg-[#FF6B35] rounded-full" />}
                    </div>
                    {cd.shoe ? (
                      <div className="cursor-pointer select-none grow flex flex-col justify-end" onClick={() => setSelectedLocalShoe(cd.shoe!)}>
                        <p className="text-[7.5px] font-extrabold text-gray-800 dark:text-zinc-200 truncate leading-none mb-0.5">{cd.shoe.name}</p>
                        <p className="text-[6.5px] text-[#FF6B35] font-semibold truncate leading-none">{cd.label}</p>
                      </div>
                    ) : (
                      <div className="grow flex flex-col justify-end">
                        <p className="text-[7px] text-gray-400 font-normal truncate leading-none">{cd.label}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-4 flex items-center justify-between text-[10px] text-gray-400">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 border border-[#FF6B35] bg-orange-50/15 rounded" /> 特约主推卡位标记</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 border border-blue-400 bg-blue-50/10 rounded" /> 蓄水中继辅推卡位</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 border border-dashed border-gray-200 rounded" /> 常规不限制露出</span>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* CHAPTER 6: RISKS & ACTION (第六章：风险提示与最终建议) */}
        {/* ========================================================= */}
        <section 
          ref={sectionRefs[6]} 
          className="bg-white dark:bg-[#151516] rounded-[24px] p-8 shadow-md border border-gray-100 dark:border-neutral-900"
        >
          <div className="flex items-baseline gap-3 mb-6 border-b border-gray-100 dark:border-neutral-900 pb-4">
            <span className="text-3xl font-black text-[#FF6B35] font-mono leading-none">06</span>
            <div className="text-left">
              <h2 className="text-lg font-black text-[#111] dark:text-white">风险预备清单与总结建议</h2>
              <p className="text-[10px] text-gray-400">大中华区货压盘估值，预售中继截流概率及物流运力补货替补预案</p>
            </div>
          </div>

          <div className="space-y-6 text-left">
            
            {/* Risk Warnings List */}
            <div className="space-y-3">
              {[
                {
                  risk: "高风险: 主推货盘库存不足 ⚠",
                  desc: "主推款-1 (Dunk/熊猫色等) 预案销售极为激进，由于近期全网种草热度极高，现有一方库房存量预计仅支持前段12-14天释放。",
                  advice: "【应对准备】：商品运营部准备 KOBE经典款 / Blazer 改良作为同等第二梯队替补备货，视预售中期比例实时进行满减定向机制切换。",
                  color: "bg-red-500",
                  text: "text-red-500",
                  bg: "bg-red-50/30 border-red-100 dark:bg-red-950/10 dark:border-red-900/40"
                },
                {
                  risk: "中风险: 渠道承载过度拥堵 ⚠",
                  desc: "第2、3主推发售及匹配的4款精品辅推集中在爆发高潮周（6月14至6月18日）同一店铺首页展示位露出，造成流量过度竞争并拉低单一品转化率。",
                  advice: "【应对准备】：拉大直播间露出错落比例，首页轮置每隔12小时自动进行卡片换流，保障辅推长尾等款拥有不低于9%的基础曝光度。",
                  color: "bg-orange-500",
                  text: "text-orange-500",
                  bg: "bg-orange-50/20 border-orange-100 dark:bg-orange-950/5 dark:border-orange-900/30"
                },
                {
                  risk: "低风险: 人社定向发生局部偏差 ⚠",
                  desc: "大都市白领偏好受潮人分流，Office 轻机能型慢跑鞋在大促前夕被金属机能老爹鞋小幅度截流。",
                  advice: "【应对准备】：后台自动将华夫漫跑标签在投流阶段按3:7划入“复古/极客潮流人群”中投放，避免死守单一都市职业通勤心智。",
                  color: "bg-yellow-500",
                  text: "text-yellow-600 dark:text-yellow-400",
                  bg: "bg-yellow-50/30 border-yellow-100 dark:bg-yellow-950/5 dark:border-yellow-900/20"
                }
              ].map((rk, ri) => (
                <div key={ri} className={`p-4 rounded-2xl border ${rk.bg} text-xs leading-relaxed space-y-1.5`}>
                  <div className="flex items-center justify-between font-black">
                    <span className={rk.text}>{rk.risk}</span>
                    <span className={`w-2.5 h-2.5 rounded-full ${rk.color} animate-pulse`} />
                  </div>
                  <p className="text-gray-500 font-normal">{rk.desc}</p>
                  <p className="text-gray-800 dark:text-gray-300 font-semibold">{rk.advice}</p>
                </div>
              ))}
            </div>

            {/* Strategic Remarks Closing Block */}
            <div className="border-t border-gray-150 dark:border-neutral-900 pt-5">
              <span className="text-[10px] font-black text-gray-400 tracking-wider block mb-2 uppercase">
                AI 操盘总论最后批注说明 (FINAL DECISION STATEMENTS)
              </span>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-normal italic">
                “综上所述，当前编订的618狂欢货盘全案符合大中华区最高操盘标准：人群覆盖双核推进，定产等级分工明晰，月度甘特精准踩点。只要牢牢把控蓄水第一主打曝光、主辅中继传切与高阶爆仓物流替补红线，本月度销售指标及ROI将大获全盘成功。”
              </p>
            </div>

            {/* Footer Signature Block */}
            <div className="flex flex-col md:flex-row md:items-center justify-between border-t border-gray-100 dark:border-zinc-900 pt-6 mt-6">
              <div className="text-left text-[9px] text-gray-400 font-mono">
                <span>RETAIL DIGITAL OPERATION CENTER — SHANGHAI</span><br />
                <span>CONFIDENTIAL • FOR INTERNAL COMPILATION STUDY ONLY</span>
              </div>
              <div className="text-right text-[10px] text-zinc-400 font-black italic mt-3 md:mt-0 uppercase">
                NIKE RETAIL SQUAD INTEL CORP.
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* ========================================================= */}
      {/* EXPORT SUCCESS LIGHTBOX (导出模拟成功信息) */}
      {/* ========================================================= */}
      {showExportSuccess && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 max-w-sm text-center shadow-2xl border border-gray-100 dark:border-neutral-800">
            <Check className="w-10 h-10 text-emerald-500 mx-auto animate-bounce mb-3 stroke-[3px]" />
            <span className="text-xs font-black italic text-[#FF6B35] tracking-widest block uppercase">EXPORT IN PROGRESS</span>
            <h4 className="text-sm font-black text-black dark:text-white mt-1.5">正在为您调用系统高级排版打印组件...</h4>
            <p className="text-[10px] text-gray-400 mt-1 leading-normal font-normal">
              已对齐 A4 高度尺寸边界。请在接着弹出的打印预览框中设置「另存为 PDF」并勾写「背景图形/图像」以获得顶级完美的报告体验！
            </p>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SHARE TO CHAT APPS LIGHTBOX (分享长图模拟窗口) */}
      {/* ========================================================= */}
      {showShareModal && (
        <div 
          onClick={() => setShowShareModal(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-zinc-900 rounded-3xl p-6 max-w-md w-full border border-zinc-800 flex flex-col space-y-4 max-h-[90vh] overflow-y-auto cursor-default"
          >
            <div className="flex justify-between items-center pb-3 border-b border-zinc-800 shrink-0">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-[#FF6B35]" />
                <h4 className="text-xs font-black italic uppercase text-white tracking-widest">
                  微信/钉钉精美长图预览 (STITCHED IMAGE)
                </h4>
              </div>
              <button onClick={() => setShowShareModal(false)} className="text-gray-400 hover:text-white font-bold">✕</button>
            </div>

            <p className="text-[10px] text-zinc-400 leading-normal text-left font-normal shrink-0">
              💡 <b>小提示</b>：我们已经自动将该报告所有6个章节的长版面进行像素对齐并拼接成了一张高清无损长图。长按或右键下方图片即可保存到相册并分享给各区域副总、商品主管。
            </p>

            {/* Generated Simulated Stitched Image Card */}
            <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 flex flex-col items-center select-none shadow-inner space-y-3 min-h-[300px]">
              
              {/* Mini Long Image Preview Wrapper */}
              <div className="w-44 border border-zinc-800 bg-[#111] p-2 rounded shadow-2xl relative flex flex-col space-y-1 transform hover:scale-105 transition-all outline outline-1 outline-orange-500/20">
                <span className="text-[4px] text-orange-500 font-bold block uppercase scale-90">618 DECISION PORTFOLIO REPORT</span>
                
                {/* Simulated segments representing full image page columns */}
                <div className="h-6 bg-zinc-900 rounded-sm border-b border-zinc-950 flex items-center justify-center"><span className="text-[3px] text-zinc-500 font-bold font-serif scale-75">CHAPTER 0</span></div>
                <div className="h-10 bg-zinc-900 rounded-sm border-b border-zinc-950 flex flex-col justify-center p-1"><div className="w-6 h-0.5 bg-orange-500 rounded-full" /><div className="w-10 h-0.5 bg-zinc-700 rounded-full mt-1" /></div>
                <div className="h-10 bg-zinc-900 rounded-sm border-b border-zinc-950 flex items-center justify-center"><div className="w-4 h-4 rounded-full border border-emerald-500" /></div>
                <div className="h-14 bg-zinc-900 rounded-sm border-b border-zinc-950 flex flex-col justify-center p-1"><div className="w-8 h-[2px] bg-sky-500 rounded-full" /><div className="w-12 h-1 bg-zinc-800 rounded mt-1" /></div>
                <div className="h-14 bg-zinc-900 rounded-sm border-b border-zinc-950 flex flex-col justify-end p-1"><div className="w-13 h-2 bg-orange-500/10 border border-orange-500/30 rounded" /></div>
                <div className="h-10 bg-[#FF6B35]/20 rounded-sm flex items-center justify-center"><span className="text-[5px] text-[#FF6B35] font-black scale-90">NIKE SQUAD AI</span></div>
              </div>

              <div className="text-center">
                <span className="text-[9px] text-[#FF6B35] font-black tracking-widest uppercase block animate-pulse">TAP AND HOLD TO DOWNLOAD</span>
                <span className="text-[8px] text-zinc-500 block leading-tight mt-1">Stitched_618_Decision_Report_{reportDate}.png (4.8MB)</span>
              </div>
            </div>

            <button 
              onClick={() => {
                alert("已将长图分享链接复制到剪贴板！可立即粘贴分享。");
                setShowShareModal(false);
              }}
              className="w-full py-2 bg-[#FF6B35] text-white hover:bg-orange-600 rounded-xl font-black italic uppercase text-xs transition cursor-pointer"
            >
              复制分享链接
            </button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SNEAKER DETAIL POPUP OVERLAY (商品详情弹出卡片浮层) */}
      {/* ========================================================= */}
      {selectedLocalShoe && (
        <div 
          onClick={() => setSelectedLocalShoe(null)}
          className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#151516] border border-gray-100 dark:border-neutral-800 rounded-[28px] max-w-md w-full overflow-hidden shadow-2xl relative text-left p-6 space-y-5 cursor-default"
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedLocalShoe(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition text-gray-500 hover:text-black dark:hover:text-white cursor-pointer"
              title="Close"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            {/* Header Identity */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <span className="bg-[#FF6B35]/15 border border-[#FF6B35]/25 text-[#FF6B35] text-[9px] font-black italic uppercase px-2 py-0.5 rounded tracking-widest">
                  {selectedLocalShoe.type === "NA" ? "新品发售 (NA)" : "经典配色复刻 (CO)"}
                </span>
                <span className="text-gray-400 text-[8.5px] font-mono tracking-wider">SKID #{selectedLocalShoe.id}</span>
              </div>
              <h3 className="text-base font-black uppercase text-gray-900 dark:text-white leading-tight pr-6">
                {selectedLocalShoe.name}
              </h3>
            </div>

            {/* Visual Frame */}
            <div className="bg-zinc-50 dark:bg-zinc-950 rounded-2xl p-6 flex flex-col items-center justify-center relative border border-gray-100 dark:border-neutral-900 shadow-inner group">
              <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[#FF6B35] font-black text-xs italic">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>AI MATCH: {selectedLocalShoe.matchScore}%</span>
              </div>
              <div className="transform scale-125 my-4 transition duration-500 group-hover:scale-135 drop-shadow-2xl">
                <SneakerVisual shoeId={selectedLocalShoe.id} size={150} />
              </div>
            </div>

            {/* Financial & Matching KPI Row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl border border-gray-100 dark:border-neutral-850">
                <span className="text-[8.5px] font-mono text-gray-400 block uppercase tracking-widest">操盘定价 (RMB)</span>
                <strong className="text-lg font-black text-[#FF6B35] italic mt-0.5 block">¥{selectedLocalShoe.price}</strong>
              </div>
              <div className="p-3 bg-zinc-50 dark:bg-zinc-900/60 rounded-xl border border-gray-100 dark:border-neutral-850">
                <span className="text-[8.5px] font-mono text-gray-400 block uppercase tracking-widest">精准适配人群</span>
                <strong className="text-xs font-extrabold text-gray-800 dark:text-zinc-200 truncate mt-1 block">
                  👤 {INITIAL_PERSONAS.find(p => p.id === selectedLocalShoe.primaryPersonaId)?.name || selectedLocalShoe.primaryPersonaId}
                </strong>
              </div>
            </div>

            {/* Recommendation Analysis */}
            <div className="space-y-1">
              <span className="text-[9px] font-black uppercase text-gray-400 tracking-wider block">
                🧠 商品运营决策深度研判 (RECOMMENDATION INSIGHTS)
              </span>
              <p className="text-[11px] text-gray-500 leading-normal font-normal bg-zinc-50 dark:bg-zinc-900/40 p-3 rounded-xl border border-gray-100 dark:border-neutral-900">
                {selectedLocalShoe.recommendReason}
              </p>
            </div>

            {/* Bottom Actions footer */}
            <div className="pt-2 flex gap-2">
              <button 
                onClick={() => setSelectedLocalShoe(null)}
                className="flex-1 py-2 bg-black dark:bg-zinc-100 text-white dark:text-black hover:opacity-90 rounded-xl text-xs font-black italic uppercase tracking-wider transition cursor-pointer"
              >
                我知道了
              </button>
              <button 
                onClick={() => {
                  alert(`已成功针对「${selectedLocalShoe.name}」将操盘决策共识对齐至企划协作系统！`);
                  setSelectedLocalShoe(null);
                }}
                className="px-4 py-2 border border-gray-200 dark:border-zinc-850 text-gray-500 hover:text-black dark:text-gray-300 dark:hover:text-white rounded-xl text-xs font-bold transition cursor-pointer"
              >
                同步决策识意
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
