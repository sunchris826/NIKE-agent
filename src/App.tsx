import React, { useState, useEffect } from "react";
import { 
  ChevronRight, 
  Calendar, 
  User, 
  TrendingUp, 
  FileText, 
  Bookmark, 
  Settings, 
  ArrowRight, 
  Plus, 
  Trash2, 
  Download, 
  Loader2, 
  Sparkles, 
  Search, 
  Filter, 
  Grid, 
  Check, 
  Eye, 
  X, 
  Monitor, 
  Sun, 
  Moon, 
  Clock,
  ArrowRightLeft,
  RefreshCw,
  Sliders,
  Bell,
  Zap
} from "lucide-react";
import { MONTHS, INITIAL_PERSONAS } from "./data";
import { Persona, Product, LaunchItem, ForecastData, MerchReport } from "./types";
import SneakerVisual from "./components/SneakerVisual";
import AIPortfolioReport from "./components/AIPortfolioReport";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'persona' | 'selection' | 'calendar' | 'forecast' | 'reports'>('dashboard');
  
  // Theme State
  const [isDark, setIsDark] = useState<boolean>(false);

  // Month & Node State
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number>(8); // September by default "9月"
  const currentMonth = MONTHS[selectedMonthIdx].value;
  const currentMarketingNode = MONTHS[selectedMonthIdx].node;

  // Selected Personas for filtering or multi-choice
  const [activePersonas, setActivePersonas] = useState<string[]>(["campus", "retro", "runner", "office"]);
  const [selectedPersonaDetail, setSelectedPersonaDetail] = useState<Persona | null>(null);

  // Expanded Persona library tracking states
  const [recommendedPersonaIds, setRecommendedPersonaIds] = useState<string[]>(['campus', 'retro', 'runner', 'office']);
  const [cooldownCountdown, setCooldownCountdown] = useState<number>(0);
  const [isMorePersonasExpanded, setIsMorePersonasExpanded] = useState<boolean>(false);

  // Core Product Data State
  const [shoes, setShoes] = useState<Product[]>([]);
  const [isRecommending, setIsRecommending] = useState<boolean>(false);
  const [batchActionSelected, setBatchActionSelected] = useState<string[]>([]);

  // Selection Basket (购物车) States - Added for user requested features
  const [basketItems, setBasketItems] = useState<Product[]>([]);
  const [basketSelectedIds, setBasketSelectedIds] = useState<string[]>([]);

  // Helper functions for selection basket management
  const addToBasket = (shoe: Product) => {
    if (basketItems.some(item => item.id === shoe.id)) {
      setNotifications(prev => [`【选品库】「${shoe.name}」已存在于选品库中。`, ...prev]);
      return;
    }
    setBasketItems(prev => [...prev, shoe]);
    setNotifications(prev => [`【选品库】已成功把「${shoe.name}」加入选品库中！`, ...prev]);
  };

  const removeFromBasket = (shoeId: string) => {
    setBasketItems(prev => prev.filter(item => item.id !== shoeId));
    setBasketSelectedIds(prev => prev.filter(id => id !== shoeId));
  };

  const handleBatchDeleteFromBasket = () => {
    if (basketSelectedIds.length === 0) return;
    setBasketItems(prev => prev.filter(item => !basketSelectedIds.includes(item.id)));
    setBasketSelectedIds([]);
    setNotifications(prev => ["【选品操作】已批量移出选品库。", ...prev]);
  };

  const toggleSelectBasketItem = (shoeId: string) => {
    setBasketSelectedIds(prev => 
      prev.includes(shoeId) ? prev.filter(id => id !== shoeId) : [...prev, shoeId]
    );
  };

  const handleManualScheduleToSelectedDate = (channel: '店铺首页' | '直播间' | '会员日' = '店铺首页') => {
    if (basketSelectedIds.length === 0) {
      alert("请先在左侧选品库勾选需要排期的单品！");
      return;
    }
    const newEvents: LaunchItem[] = [];
    basketSelectedIds.forEach(id => {
      const item = basketItems.find(s => s.id === id);
      if (!item) return;
      const copywriting = `【${channel}手动排期】适配「${pName(item.primaryPersonaId)}」人设，本季关键上新发车。`;
      newEvents.push({
        id: `manual-sched-${id}-${Date.now()}-${Math.round(Math.random() * 1000)}`,
        shoeId: id,
        shoeName: item.name,
        date: selectedDate,
        channel: channel,
        copywriting: copywriting
      });
    });

    setCalendarEvents(prev => [...prev, ...newEvents]);
    setShoes(prev => prev.map(s => basketSelectedIds.includes(s.id) ? { ...s, status: 'scheduled' } : s));
    setBasketSelectedIds([]);
    setNotifications(prev => [
      `【手动排期】成功将 ${newEvents.length} 款商品排入 ${selectedDate} (发布渠道: ${channel})。`,
      ...prev
    ]);
  };

  const handleAIOneClickSchedule = () => {
    const itemsToSchedule = basketItems.length > 0 ? basketItems : shoes;
    if (itemsToSchedule.length === 0) {
      setNotifications(prev => ["【AI排期警告】选品库及候选品均为空，无法排期！", ...prev]);
      return;
    }

    // Sort items by matchScore descending (Highest MATCH is Main, next Next is Sub, rest are General)
    const sorted = [...itemsToSchedule].sort((a, b) => b.matchScore - a.matchScore);
    
    // 3 Hero main items
    const heroes = sorted.slice(0, 3);
    // 5 Sub items
    const subs = sorted.slice(3, 8);
    // Ordinary items (the rest)
    const regulars = sorted.slice(8);

    const newEvents: LaunchItem[] = [];
    const scheduledIds = new Set<string>();

    const addEvent = (shoe: Product, dateStr: string, channel: string, desc: string, badge: string) => {
      scheduledIds.add(shoe.id);
      newEvents.push({
        id: `ai-sched-${shoe.id}-${Date.now()}-${Math.round(Math.random() * 1000)}`,
        shoeId: shoe.id,
        shoeName: shoe.name,
        date: dateStr,
        channel: channel as any,
        copywriting: `【${badge}】${desc} (匹配度 ${shoe.matchScore}%)`
      });
    };

    // 1. Schedule 3 heroes using absolute calendar dates mapped around June 18
    if (heroes[0]) {
      addEvent(
        heroes[0], 
        "2026-05-26", 
        "店铺首页", 
        `6.18大促第1主推（主推1）。于蓄水期首日上架启动，打响爆款首轮心智种草。`, 
        "主推①-蓄水种草"
      );
    }
    if (heroes[1]) {
      addEvent(
        heroes[1], 
        "2026-06-02", 
        "会员日", 
        `6.18大促第2主推（主推2）。间隔一周接力上架，热力循光前行。`, 
        "主推②-蓄水接力"
      );
    }
    if (heroes[2]) {
      addEvent(
        heroes[2], 
        "2026-06-08", 
        "店铺首页", 
        `6.18大促第3主推（主推3）。预售期中期核心上架，冲刺拉动千万加购。`, 
        "主推③-预售冲刺"
      );
    }

    // 2. Schedule 5 subs following their respective hero items by 2-3 days
    if (subs[0]) {
      addEvent(
        subs[0], 
        "2026-05-28", 
        "直播间", 
        `搭配主推①（主推+2天），首波次推承接蓄水。`, 
        "次推-蓄水承接"
      );
    }
    if (subs[1]) {
      addEvent(
        subs[1], 
        "2026-05-29", 
        "直播间", 
        `搭配主推①（主推+3天），周末预热蓄水引流。`, 
        "次推-蓄水承接"
      );
    }
    if (subs[2]) {
      addEvent(
        subs[2], 
        "2026-06-04", 
        "直播间", 
        `搭配主推②（主推+2天），周中中继接力引爆。`, 
        "次推-蓄水接力"
      );
    }
    if (subs[3]) {
      addEvent(
        subs[3], 
        "2026-06-05", 
        "直播间", 
        `搭配主推②（主推+3天），周末前沿助推发售。`, 
        "次推-蓄水接力"
      );
    }
    if (subs[4]) {
      addEvent(
        subs[4], 
        "2026-06-10", 
        "直播间", 
        `搭配主推③（主推+2天），预售高潮段落协同拉新。`, 
        "次推-预售协同"
      );
    }

    // 3. Schedule remaining items in either Campaign Peak (爆发期: June 14 to 18) or Return Sale (返场期: June 19 to 25)
    regulars.forEach((shoe, idx) => {
      if (idx % 2 === 0) {
        const dayOffset = Math.min(Math.floor(idx / 2), 4); 
        const day = 14 + dayOffset;
        const dateStr = `2026-06-${day < 10 ? '0' + day : day}`;
        addEvent(
          shoe, 
          dateStr, 
          "直播间", 
          `普通款大促爆发期自然上架，大水冲客。`, 
          "普通品-爆发盛典"
        );
      } else {
        const dayOffset = Math.min(Math.floor(idx / 2), 6);
        const day = 19 + dayOffset;
        const dateStr = `2026-06-${day}`;
        addEvent(
          shoe, 
          dateStr, 
          "会员日", 
          `普通款大促返场，清仓甩库存。`, 
          "普通品-返场清仓"
        );
      }
    });

    setCalendarEvents(newEvents);
    setSelectedMonthIdx(5); // Switch to 6月 which is 618年中电商狂欢战役
    setActiveTab('calendar');
    setSelectedDate("2026-06-18");

    const idsToMark = new Set(itemsToSchedule.map(s => s.id));
    setShoes(prev => prev.map(s => idsToMark.has(s.id) ? { ...s, status: 'scheduled' } : s));

    setNotifications(prev => [
      `🔥 [AI一键排期成功] 精算配置了 ${newEvents.length} 款货盘至「618年中狂欢大促日历」！3款核心主推、5款精品次推、其余普通品均已完美落日发货。`,
      ...prev
    ]);
  };

  // Autoload or sync initial items to selection basket once shoes are loaded
  useEffect(() => {
    if (shoes.length > 0 && basketItems.length === 0) {
      setBasketItems(shoes.slice(0, 4));
    }
  }, [shoes]);

  // Schedule Calendar State
  const [calendarEvents, setCalendarEvents] = useState<LaunchItem[]>([]);
  const [isScheduling, setIsScheduling] = useState<boolean>(false);
  const [calendarView, setCalendarView] = useState<'month' | 'week'>('month');
  const [selectedDate, setSelectedDate] = useState<string>("2026-09-07");
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  // AI Document Upload & Schedule Parser States
  const [isSchedModalOpen, setIsSchedModalOpen] = useState<boolean>(false);
  const [uploadedFileName, setUploadedFileName] = useState<string>("");
  const [planDraftText, setPlanDraftText] = useState<string>("");
  const [localParsedPreview, setLocalParsedPreview] = useState<LaunchItem[]>([]);
  const [isParsingDoc, setIsParsingDoc] = useState<boolean>(false);

  // AI Dialogue Chatbot & Left Sidebar states
  const [showLeftSidebar, setShowLeftSidebar] = useState<boolean>(true);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; file?: string }>>([
    { 
      sender: 'ai', 
      text: "您好！我是您的 Nike GC 辅助操盘 AI 主脑。您可以直接在此向我发送控制指令，或者点击下方上传/拖入本地企划书文件（.docx, .xlsx, .txt, .csv 等）。\n我将精算大中华区潮流心智，自动判断并同步勾选“主力人设库”、“AI智能选品”列表中的主推，并重构“上新日历排期”的发售部署！" 
    }
  ]);
  const [chatInputText, setChatInputText] = useState<string>("");
  const [isChatSending, setIsChatSending] = useState<boolean>(false);
  const [chatUploadedFileName, setChatUploadedFileName] = useState<string>("");
  const [chatPlanDraftText, setChatPlanDraftText] = useState<string>("");

  // Trend Forecast State
  const [forecastCategory, setForecastCategory] = useState<string>("复古慢跑");
  const [forecastPersonaId, setForecastPersonaId] = useState<string>("retro");
  const [forecastData, setForecastData] = useState<ForecastData | null>(null);
  const [isForecasting, setIsForecasting] = useState<boolean>(false);

  // Report Center State
  const [reports, setReports] = useState<MerchReport[]>([
    {
      id: "rep-1",
      title: "《9月高校开学黄金季：复古与街头货盘企划规划书》",
      type: "monthly",
      createdAt: "2026-05-26 11:30",
      status: "completed",
      progress: 100,
      markdownContent: `
# 📝 《9月高校开学黄金季：复古与街头货盘企划规划书》
> **Nike GC Digital Commerce Operations - Confidential**

---

### 一、 行政综述 (Executive Summary)
本季聚焦于**高校新生返校**心智，整体大盘成交极重泛潮流复刻方向。建议以Dunk Low及Zoom Vomero 5作为爆款吸顶矩阵，配合Air Max DN作为科技新品溢价极客心智。

### 二、 主力货盘调配
- **回校主力盘**：Dunk Low (熊猫) 以日均20%以上的曝光流量，主导全店核心加购。
- **慢跑复古盘**：Zoom Vomero 5 全新金属银配色，承接年轻女性“机能松弛感”穿搭潮流。
- **科技爆燃新品**：Air Max DN 荧光黄在九月初会员日抢跑，首星期预计释放五千双抢购配额。

### 三、 渠道规划
- **店铺首页首轮推荐（第1周）**：主推新品Air Max DN。
- **淘宝、抖音直播爆发（第2-3周）**：Dunk Low 搭配“返校穿搭挑战赛”进行多色彩搭配直降运营。
- **会员特权专场（第4周）**：Vomero 5 小众银白配色内购，保障尾盘溢价。
`
    }
  ]);
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);
  const [reportGenSteps, setReportGenSteps] = useState<string[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [viewingReport, setViewingReport] = useState<MerchReport | null>(null);

  // Notification Feed
  const [notifications, setNotifications] = useState<string[]>([
    "【趋势预混】Zoom Vomero 5 大中华区近7天线上搜索量激增42%！",
    "【排期提示】您已为 2026-09-07 分配了店铺首页爆红排期。"
  ]);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);

  // Touch/left-swipe mockup state for action list
  const [swipedShoeId, setSwipedShoeId] = useState<string | null>(null);

  // Load initial shoes from recommendation endpoint
  const loadRecommendations = async () => {
    setIsRecommending(true);
    try {
      const res = await fetch("/api/gemini/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          month: currentMonth, 
          node: currentMarketingNode, 
          selectedPersonas: activePersonas 
        })
      });
      const data = await res.json();
      if (data.success) {
        setShoes(data.list);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsRecommending(false);
    }
  };

  const getRecommendedPersonasForMonth = (monthIdx: number): string[] => {
    switch (monthIdx) {
      case 0: return ['classic', 'hoops', 'collector', 'hypegirl'];
      case 1: return ['hypegirl', 'casual', 'office', 'yoga'];
      case 2: return ['yoga', 'office', 'fitness', 'hypegirl'];
      case 3: return ['outdoor', 'runner', 'climber', 'camper'];
      case 4: return ['frisbee', 'skater', 'retro', 'casual'];
      case 5: return ['collector', 'hoops', 'hypegirl', 'campus'];
      case 6: return ['frisbee', 'skater', 'cyclist', 'tennis'];
      case 7: return ['runner', 'fitness', 'casual', 'office'];
      case 8: return ['campus', 'retro', 'runner', 'office']; // September (default node)
      case 9: return ['climber', 'outdoor', 'camper', 'cyberpunk'];
      case 10: return ['collector', 'hoops', 'retro', 'cyberpunk'];
      case 11: return ['snowboard', 'outdoor', 'casual', 'classic'];
      default: return ['campus', 'retro', 'runner', 'office'];
    }
  };

  // Sync recommended personas on month change
  useEffect(() => {
    const recommended = getRecommendedPersonasForMonth(selectedMonthIdx);
    setRecommendedPersonaIds(recommended);
    // 4 AI recommended are selected by default.
    setActivePersonas(recommended);
  }, [selectedMonthIdx]);

  // Cooldown timer handler for 换一批
  useEffect(() => {
    if (cooldownCountdown <= 0) return;
    const timer = setTimeout(() => {
      setCooldownCountdown(prev => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [cooldownCountdown]);

  const handleRefreshBatch = () => {
    if (cooldownCountdown > 0) return;
    const allIds = INITIAL_PERSONAS.map(p => p.id);
    const shuffled = [...allIds].sort(() => 0.5 - Math.random());
    const selectedBatch = shuffled.slice(0, 4);

    setRecommendedPersonaIds(selectedBatch);
    setActivePersonas(selectedBatch);
    setCooldownCountdown(3);
  };

  // Autoload recommendations on Month or Target Persona toggle
  useEffect(() => {
    loadRecommendations();
  }, [selectedMonthIdx, activePersonas]);

  // Load Forecast data
  const loadForecast = async () => {
    setIsForecasting(true);
    try {
      const res = await fetch("/api/gemini/forecast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: forecastCategory, personaId: forecastPersonaId })
      });
      const resJson = await res.json();
      if (resJson.success) {
        setForecastData(resJson.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsForecasting(false);
    }
  };

  useEffect(() => {
    loadForecast();
  }, [forecastCategory, forecastPersonaId]);

  // Drag-and-drop or prompt-based "One-click layout AI generation"
  const handleAiAutoSchedule = async () => {
    setIsScheduling(true);
    try {
      const res = await fetch("/api/gemini/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          shoes: shoes.slice(0, 8), 
          node: currentMarketingNode,
          month: currentMonth 
        })
      });
      const resJson = await res.json();
      if (resJson.success && resJson.plan) {
        const events: LaunchItem[] = resJson.plan.map((p: any, idx: number) => ({
          id: `ai-sched-${idx}-${Date.now()}`,
          shoeId: p.shoeId,
          shoeName: shoes.find(s => s.id === p.shoeId)?.name || p.shoeId,
          date: p.date,
          channel: p.channel,
          copywriting: p.copywriting
        }));
        setCalendarEvents(events);
        
        // Push notification
        setNotifications(prev => [
          `【智能排期】AI已根据「${currentMarketingNode}」成功分配 ${events.length} 项发售渠道。`,
          ...prev
        ]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsScheduling(false);
    }
  };

  // Parse and match schedule drafts compiled from file uploads
  const handleParseScheduleDocument = async () => {
    if (!planDraftText.trim()) return;
    setIsParsingDoc(true);
    setLocalParsedPreview([]);
    try {
      const res = await fetch("/api/gemini/parse-schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planText: planDraftText,
          planFilename: uploadedFileName || "custom_draft.txt",
          shoes: shoes,
          month: currentMonth,
          node: currentMarketingNode
        })
      });
      const data = await res.json();
      if (data.success && data.plan) {
        const events: LaunchItem[] = data.plan.map((p: any, idx: number) => ({
          id: `doc-parsed-${idx}-${Date.now()}`,
          shoeId: p.shoeId,
          shoeName: shoes.find(s => s.id === p.shoeId)?.name || p.shoeId,
          date: p.date,
          channel: p.channel,
          copywriting: p.copywriting
        }));
        setLocalParsedPreview(events);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsParsingDoc(false);
    }
  };

  // AI Dialogue Chat handler
  const handleSendChatMessage = async (textToSend?: string, fileTextContent?: string, fileName?: string) => {
    const text = textToSend !== undefined ? textToSend : chatInputText;
    const hasFile = !!fileTextContent;
    
    if (!text.trim() && !hasFile) return;

    let userMsgText = text;
    if (hasFile) {
      userMsgText = `【📁 文件上传导入: ${fileName}】\n${text || "根据此企划简报，自动提炼并布局发售排期系统。"}`;
    }

    // Add User query to chat
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsgText, file: fileName }]);
    setChatInputText("");
    setIsChatSending(true);

    try {
      const payloadPromptText = hasFile 
        ? `企划文件名: ${fileName}\n企划内容:\n"${fileTextContent}"\n\n用户附加指令/话语: ${text || "分析并自动配置主力人设库、ai智能选品、上新排期日历为默认勾选项"}`
        : text;

      const res = await fetch("/api/gemini/parse-dialogue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptText: payloadPromptText,
          month: currentMonth,
          node: currentMarketingNode
        })
      });
      
      const data = await res.json();
      if (data.success) {
        // Add AI reply to chat window
        setChatMessages(prev => [...prev, { sender: 'ai', text: data.replyText }]);
        
        // 1. Update Target Personas default checkboxes ("主力人设库")
        if (data.selectedPersonaIds && data.selectedPersonaIds.length > 0) {
          setActivePersonas(data.selectedPersonaIds);
        }

        // 2. Update checked items in selection ("ai智能选品")
        if (data.selectedShoeIds && data.selectedShoeIds.length > 0) {
          setBatchActionSelected(data.selectedShoeIds);
        }

        // 3. Update Launch Schedule Calendar events ("上新排期日历")
        if (data.calendarEvents && data.calendarEvents.length > 0) {
          const events: LaunchItem[] = data.calendarEvents.map((evt: any, idx: number) => ({
            id: `dialog-parsed-${idx}-${Date.now()}`,
            shoeId: evt.shoeId,
            shoeName: shoes.find(s => s.id === evt.shoeId)?.name || evt.shoeId,
            date: evt.date,
            channel: evt.channel,
            copywriting: evt.copywriting
          }));
          setCalendarEvents(events);

          // Mark shoes as scheduled
          const mappedIds = events.map(p => p.shoeId);
          setShoes(prev => prev.map(s => mappedIds.includes(s.id) ? { ...s, status: 'scheduled' } : s));
        }

        setNotifications(prev => [
          `💡 [AI智能同域] 操盘参谋为您自动对齐勾选了「主力人设」、「智能货盘选品」和「${currentMonth}排期日历」！`,
          ...prev
        ]);
      } else {
        setChatMessages(prev => [...prev, { sender: 'ai', text: "⚠️ AI 联合参谋解析失败，请精炼您的提示语后重试。" }]);
      }
    } catch (e) {
      console.error(e);
      setChatMessages(prev => [...prev, { sender: 'ai', text: "⚠️ 遭遇请求中断。已连通本地模拟决策智库，为您配置首选策略方案。" }]);
    } finally {
      setIsChatSending(false);
      setChatUploadedFileName("");
      setChatPlanDraftText("");
    }
  };

  // Generate Reports Flow with stepping simulation
  const handleGenerateReport = async (type: 'monthly' | 'culture') => {
    setIsGeneratingReport(true);
    setCurrentStepIndex(0);
    const steps = [
      "正在调取Nike大中华线上事业部历史流转数据...",
      "正在聚合多源社交网络及高德运动轨迹地图热力走势...",
      "正在精算人设匹配指数及渠道排期漏斗期望收益...",
      "正在排版并润色最终运营规划书..."
    ];
    setReportGenSteps(steps);

    // Step animation interval simulation
    const interval = setInterval(() => {
      setCurrentStepIndex(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 1200);

    try {
      const selectedShoes = shoes.filter(s => s.status === 'scheduled' || Math.random() > 0.4);
      const res = await fetch("/api/gemini/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportType: type,
          month: currentMonth,
          node: currentMarketingNode,
          selectedShoes,
          activePersonas
        })
      });
      const data = await res.json();
      clearInterval(interval);
      if (data.success) {
        const newReport: MerchReport = {
          id: `rep-${Date.now()}`,
          title: type === 'monthly' ? `《${currentMonth}主推选品与上新排期规划报告》` : `《经典款复刻与${currentMonth}配色上新机会洞察报告》`,
          type,
          createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
          status: 'completed',
          progress: 100,
          markdownContent: data.markdown
        };
        setReports(prev => [newReport, ...prev]);
        setViewingReport(newReport);
        setActiveTab('reports');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  // Persona targeting toggle
  const handleTargetPersonaToggle = (id: string) => {
    setActivePersonas(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleLocatePersona = (id: string) => {
    const isRecommended = recommendedPersonaIds.includes(id);
    if (!isRecommended) {
      setIsMorePersonasExpanded(true);
    }
    
    setTimeout(() => {
      const el = document.getElementById(`persona-card-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Brief elastic flash animation
        el.classList.add('ring-4', 'ring-[#FF6B35]/50', 'scale-105', 'shadow-2xl', 'z-40');
        setTimeout(() => {
          el.classList.remove('ring-4', 'ring-[#FF6B35]/50', 'scale-105', 'shadow-2xl', 'z-40');
        }, 1500);
      }
    }, 150);
  };

  // Change individual shoe schedule settings
  const handleAddDirectToCalendar = (shoe: Product, channel: '店铺首页' | '直播间' | '会员日') => {
    const defaultDay = "07";
    const monthNumStr = currentMonth.replace("月", "");
    const baseMonth = parseInt(monthNumStr) || 9;
    const dateStr = `2026-${String(baseMonth).padStart(2, '0')}-${defaultDay}`;

    const newEvent: LaunchItem = {
      id: `manual-sched-${Date.now()}`,
      shoeId: shoe.id,
      shoeName: shoe.name,
      date: dateStr,
      channel,
      copywriting: `🔥 爆款重磅空降：${shoe.name}专区限量特惠，直击本月${currentMarketingNode}心智！`
    };

    setCalendarEvents(prev => [...prev, newEvent]);
    setShoes(prev => prev.map(s => s.id === shoe.id ? { ...s, status: 'scheduled' } : s));
    
    setNotifications(prev => [
      `已添加「${shoe.name}」到 ${dateStr} [${channel}]。`,
      ...prev
    ]);
  };

  const handleUpdateEventField = (eventId: string, key: keyof LaunchItem, val: any) => {
    setCalendarEvents(prev => prev.map(item => item.id === eventId ? { ...item, [key]: val } : item));
  };

  // Batch actions
  const handleToggleBatchSelect = (shoeId: string) => {
    setBatchActionSelected(prev => 
      prev.includes(shoeId) ? prev.filter(id => id !== shoeId) : [...prev, shoeId]
    );
  };

  const handleBatchSchedule = (channel: '店铺首页' | '直播间' | '会员日') => {
    if (batchActionSelected.length === 0) return;
    const baseMonthStr = String(parseInt(currentMonth.replace("月", "")) || 9).padStart(2, '0');
    
    const newEvents: LaunchItem[] = batchActionSelected.map((id, index) => {
      const s = shoes.find(item => item.id === id);
      const day = String((index * 3) + 7).padStart(2, '0');
      const eventDate = `2026-${baseMonthStr}-${day}`;
      return {
        id: `batch-sched-${index}-${Date.now()}`,
        shoeId: id,
        shoeName: s?.name || id,
        date: eventDate,
        channel,
        copywriting: `🔥 「${s?.name}」全新配色上市！热望不减，畅享天猫直播首发机制。`
      };
    });

    setCalendarEvents(prev => [...prev, ...newEvents]);
    setShoes(prev => prev.map(s => batchActionSelected.includes(s.id) ? { ...s, status: 'scheduled' } : s));
    setBatchActionSelected([]);
    
    // Notification
    setNotifications(prev => [
      `批量排期成功：已将 ${newEvents.length} 款产品排期上新日历。`,
      ...prev
    ]);
  };

  // Calendar Day Rendering Data Helper
  const getEventsForDate = (dateStr: string) => {
    return calendarEvents.filter(e => e.date === dateStr);
  };

  // Sample static Calendar Month Builder
  const buildCalendarDays = () => {
    const list = [];
    // Say we display September 2026/relevant month (e.g. 1st to 30th)
    const monthNumStr = currentMonth.replace("月", "");
    const baseMonth = parseInt(monthNumStr) || 9;
    const baseMonthStr = String(baseMonth).padStart(2, '0');
    
    for (let i = 1; i <= 30; i++) {
      const dayStr = String(i).padStart(2, '0');
      list.push(`2026-${baseMonthStr}-${dayStr}`);
    }
    return list;
  };

  const calendarDays = buildCalendarDays();

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDark ? 'bg-[#121212] text-[#E5E5E5]' : 'bg-[#F4F4F4] text-[#111111]'}`}>
      
      {/* Editorial Header */}
      <header className={`sticky top-0 z-40 flex items-center justify-between px-6 h-16 border-b z-50 ${isDark ? 'bg-[#1A1A1A] border-neutral-800' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black italic tracking-tighter uppercase">NIKE</span>
            <span className="text-xl font-black italic tracking-tighter text-[#FF6B35] font-serif">SQUAD</span>
          </div>
          <div className="h-4 w-[1px] bg-gray-300"></div>
          <div className="hidden sm:block text-xs font-bold text-gray-400 uppercase tracking-widest">
            商品运营参谋 <span className="text-[#FF6B35]">v1.2</span>
          </div>
        </div>

        {/* Global Controller in Header */}
        <div className="flex items-center gap-3">
          
          {/* Month selector UI removed per second image request */}

          {/* Theme switcher */}
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 bg-gray-100 dark:bg-zinc-800 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-700 transition"
            title="切换深海运动/极简质感白主题"
          >
            {isDark ? <Sun className="w-4 h-4 text-[#FF6B35]" /> : <Moon className="w-4 h-4 text-gray-600" />}
          </button>

          {/* AI Advisor Insight Bell */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 bg-gray-100 dark:bg-zinc-800 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-700 transition relative"
            >
              <Bell className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              {notifications.length > 0 && (
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#FF6B35] rounded-full ring-2 ring-white" />
              )}
            </button>

            {/* Notification Pane block */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-4 shadow-xl z-50 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-neutral-800 mb-2">
                  <span className="font-bold text-[#111] dark:text-white uppercase tracking-wider">商参智囊播报</span>
                  <button onClick={() => setShowNotifications(false)} className="text-gray-400 hover:text-black">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2.5 max-h-56 overflow-y-auto">
                  {notifications.map((n, i) => (
                    <div key={i} className="flex gap-2 p-2 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-[#FF6B35] rounded-full mt-1.5 shrink-0" />
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-normal">{n}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Interactive User Persona */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF6B35] to-[#111111] border border-white flex items-center justify-center text-[10px] text-white font-bold leading-none select-none">
              OP
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">主操盘官</span>
              <span className="text-xs font-semibold leading-none truncate dark:text-gray-300">sunchris826@gmail.com</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Body Grid */}
      <main className="max-w-[1400px] mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Hand Rail - Context & Target Personas */}
        {showLeftSidebar && (
          <div className="lg:col-span-1 flex flex-col gap-6">
            
            {activeTab === 'dashboard' ? (
              <>
                {/* Segment 1: AI Intelligent Conversation Chat box */}
                <section className={`rounded-3xl p-5 shadow-sm border ${isDark ? 'bg-[#1C1C1C] border-[#2A2A2A]' : 'bg-white border-gray-100'} flex flex-col h-[520px] justify-between`}>
                  <div className="flex flex-col h-full min-h-0">
                    <div className="flex justify-between items-center mb-2 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[#FF6B35]" />
                        <h2 className="text-xs font-black uppercase tracking-widest text-[#111] dark:text-white">AI 智能参谋对话</h2>
                      </div>
                      <span className="text-[8px] bg-[#FF6B35]/11 text-[#FF6B35] px-1.5 py-0.5 rounded font-black tracking-wider uppercase scale-90">
                        LLM REAL-TIME
                      </span>
                    </div>
                    
                    {/* Chat Messages List Log */}
                    <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs mb-3 scrollbar-none text-left">
                      {chatMessages.map((msg, idx) => (
                        <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                          <div className={`p-3 rounded-2xl max-w-[90%] leading-relaxed ${
                            msg.sender === 'user' 
                              ? 'bg-black text-white dark:bg-zinc-100 dark:text-black font-semibold rounded-tr-none' 
                              : 'bg-zinc-50 dark:bg-zinc-800 text-gray-800 dark:text-zinc-200 border border-gray-100 dark:border-zinc-700 rounded-tl-none whitespace-pre-wrap'
                          }`}>
                            {msg.text}
                          </div>
                          <span className="text-[8px] text-gray-400 mt-1 uppercase tracking-tight scale-90">
                            {msg.sender === 'user' ? 'OPERATOR' : 'NIKE AI CONSULTANT'}
                          </span>
                        </div>
                      ))}
                      {isChatSending && (
                        <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FF6B35]" />
                          <span>AI智能参谋分析中...</span>
                        </div>
                      )}
                    </div>

                    {/* Integrated file drag/drop or click uploading section inside chatbot */}
                    <div className="border-t border-gray-100 dark:border-neutral-800 pt-3 shrink-0">
                      
                      {/* Upload status or trigger */}
                      <div className="flex items-center justify-between gap-2 mb-2 bg-gray-50 dark:bg-zinc-900 px-2.5 py-1.5 rounded-xl border border-gray-200/50 dark:border-neutral-800">
                        {chatUploadedFileName ? (
                          <div className="flex items-center justify-between w-full min-w-0">
                            <span className="text-[10px] font-bold text-[#FF6B35] uppercase truncate flex items-center gap-1">
                              📂 {chatUploadedFileName}
                            </span>
                            <button 
                              type="button"
                              onClick={() => {
                                setChatUploadedFileName("");
                                setChatPlanDraftText("");
                              }}
                              className="text-gray-400 hover:text-red-500 font-bold text-xs"
                            >
                              ✕
                            </button>
                          </div>
                        ) : (
                          <label className="flex items-center gap-1 text-[10px] font-black text-gray-500 hover:text-[#FF6B35] cursor-pointer transition uppercase">
                            <Download className="w-3.5 h-3.5 text-[#FF6B35]" />
                            <span>上传企划大纲文档</span>
                            <input
                              type="file"
                              accept=".txt,.csv,.doc,.docx,.xls,.xlsx"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                setChatUploadedFileName(file.name);
                                const reader = new FileReader();
                                reader.onload = (evt) => {
                                  const textVal = evt.target?.result as string || "";
                                  setChatPlanDraftText(textVal);
                                  // Prompt user they uploaded it
                                  setChatMessages(prev => [
                                    ...prev, 
                                    { sender: 'ai', text: `📁 [企划文档就绪] 您成功读取了「${file.name}」。可点击右下方发送按钮或留言要求，我将自动帮您同步人设、智选爆款并导入日历排期！` }
                                  ]);
                                };
                                reader.readAsText(file);
                              }}
                            />
                          </label>
                        )}
                        <span className="text-[8px] text-gray-400 font-bold uppercase tracking-wide">IMPORT</span>
                      </div>

                      {/* Chat text box input */}
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleSendChatMessage(chatInputText, chatPlanDraftText, chatUploadedFileName);
                        }}
                        className="flex gap-1.5"
                      >
                        <input
                          type="text"
                          value={chatInputText}
                          onChange={(e) => setChatInputText(e.target.value)}
                          placeholder={chatUploadedFileName ? "附加要求或直接点击发送导入此企划..." : "和AI对话，配置本轮货盘与日历..."}
                          className="flex-1 bg-gray-50 dark:bg-zinc-900 border border-gray-150 dark:border-neutral-800 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-[#FF6B35] focus:outline-none placeholder-gray-400 dark:text-zinc-250"
                        />
                        <button
                          type="submit"
                          disabled={isChatSending || (!chatInputText.trim() && !chatPlanDraftText)}
                          className="px-3 py-1.5 bg-[#FF6B35] text-white hover:opacity-90 text-xs font-black uppercase rounded-xl transition cursor-pointer disabled:opacity-40"
                        >
                          发送
                        </button>
                      </form>

                    </div>
                  </div>
                </section>

                {/* Segment 2: Nike Trend Pulse Card (潮流热力 - repositioned below AI Chat dialog) */}
                <section className={`rounded-3xl p-5 shadow-sm border ${isDark ? 'bg-[#1C1C1C] border-[#2A2A2A]' : 'bg-white border-gray-100'} flex flex-col justify-between`}>
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h2 className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">潮流热力</h2>
                      <span className="text-[9px] bg-red-500 text-white px-1.5 py-0.5 rounded font-black uppercase tracking-wider scale-90">
                        REAL-TIME
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-relaxed font-normal mb-3 text-left">
                      千禧流派网格银近期在Z世代、青年通勤搜索中具有极佳的声浪转化乘数。
                    </p>
                  </div>

                  {/* Custom mini bar representation */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[8px] font-extrabold uppercase text-gray-400">
                      <span>VOMERO (复古慢跑)</span>
                      <span className="text-red-500">+124%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-150 dark:bg-zinc-850 rounded-full overflow-hidden">
                      <div className="w-[88%] h-full bg-[#FF6B35]" />
                    </div>

                    <div className="flex justify-between items-center text-[8px] font-extrabold uppercase text-gray-400 pt-2">
                      <span>DUNK (复古黑白)</span>
                      <span className="text-zinc-650 dark:text-zinc-350">稳定高位</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-150 dark:bg-zinc-850 rounded-full overflow-hidden">
                      <div className="w-[74%] h-full bg-black dark:bg-zinc-400" />
                    </div>

                    <div className="flex justify-between items-center text-[8px] font-extrabold uppercase text-gray-400 pt-2">
                      <span>PEGASUS (竞跑训练)</span>
                      <span className="text-zinc-400">持平</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-150 dark:bg-zinc-850 rounded-full overflow-hidden">
                      <div className="w-[45%] h-full bg-zinc-400" />
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-150 dark:border-neutral-800">
                    <span className="text-[9px] font-extrabold text-[#FF6B35] uppercase tracking-wide italic block mb-0.5 text-left">
                      主推心智对齐建议
                    </span>
                    <p className="text-[10px] text-gray-400 leading-relaxed font-normal text-left">
                      本月返校/换季核心发车应当安排在第3周（2026-09-15至09-22），此时校园加购热度最高，转化最佳。
                    </p>
                  </div>
                </section>
              </>
            ) : activeTab === 'persona' ? (
              <>
                {/* Segment 3: Consumer Persona Selector Card (主力人设定向 ONLY) */}
                <section className={`rounded-3xl p-5 shadow-sm border ${isDark ? 'bg-[#1C1C1C] border-[#2A2A2A]' : 'bg-white border-gray-100'}`}>
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">主力人设定向</h2>
                    <span className="text-[9px] bg-black text-white px-1.5 py-0.5 rounded font-black uppercase tracking-wider scale-95">
                      ACTIVE
                    </span>
                  </div>

                  <p className="text-[10px] text-gray-400 leading-relaxed mb-4 text-left">
                    勾选主力推荐人设或点击下方进入全案，系统将自动对齐重配相匹配的潮流货盘。
                  </p>

                  <div className="space-y-2 mb-4 scrollbar-none max-h-[420px] overflow-y-auto pr-1">
                    {INITIAL_PERSONAS.map(p => {
                      const isSelected = activePersonas.includes(p.id);
                      return (
                        <div 
                          key={p.id} 
                          onClick={() => handleTargetPersonaToggle(p.id)}
                          className={`flex items-center justify-between p-2.5 rounded-xl border text-left cursor-pointer transition-all duration-200 ${
                            isSelected 
                              ? 'bg-black dark:bg-zinc-950 border-black text-white border-l-4 border-l-[#FF6B35] pl-2 shadow-sm' 
                              : 'bg-gray-50/80 dark:bg-zinc-800/60 rounded-xl border border-gray-100 dark:border-neutral-800 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-2 font-semibold">
                            <span className={`w-2 h-2 rounded-full ${p.avatarColor}`} />
                            <span className={`text-[11px] font-bold truncate max-w-[120px] ${isSelected ? 'text-white' : 'text-gray-800 dark:text-gray-250'}`}>{p.name}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-[8px] text-[#FF6B35] font-extrabold">{p.cycle.replace("更新", "").replace("置换", "").replace("周期", "").replace("尝新", "")}</span>
                            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[9px] transition-all duration-200 ${
                              isSelected 
                                ? 'bg-white text-black border-white' 
                                : 'border-gray-300 dark:border-zinc-700 bg-transparent text-transparent'
                            }`}>
                              {isSelected && <Check className="w-2.5 h-2.5 text-black" strokeWidth={4} />}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="text-[9px] text-gray-400 leading-normal mb-1 text-center bg-zinc-50 dark:bg-zinc-900/40 p-2 rounded-lg">
                    💡 提示：您可以在左侧随时勾选激活/关闭人设特征。
                  </div>
                </section>
              </>
            ) : activeTab === 'selection' || activeTab === 'calendar' ? (
              <>
                {/* Reusable selection basket component (选品库 ONLY for selection & calendar) */}
                <section className={`rounded-3xl p-5 shadow-sm border ${isDark ? 'bg-[#1C1C1C] border-[#2A2A2A]' : 'bg-white border-gray-100'} flex flex-col h-[520px] justify-between`}>
                  <div className="flex flex-col h-full min-h-0">
                    <div className="flex justify-between items-center mb-3 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Bookmark className="w-4 h-4 text-[#FF6B35]" />
                        <h2 className="text-xs font-black uppercase tracking-widest text-[#111] dark:text-white">选品库</h2>
                      </div>
                      <span className="text-[9px] bg-[#FF6B35]/11 text-[#FF6B35] px-2 py-0.5 rounded font-black tracking-widest uppercase">
                        {basketItems.length} SKUs
                      </span>
                    </div>

                    {/* Batch Control Bar */}
                    {basketItems.length > 0 && (
                      <div className="flex items-center justify-between py-1 px-1.5 mb-2 bg-gray-50 dark:bg-zinc-900 rounded-xl border border-gray-150 dark:border-neutral-800 shrink-0 text-[10px]">
                        <label className="flex items-center gap-1.5 font-bold text-gray-500 cursor-pointer select-none">
                          <input 
                            type="checkbox"
                            checked={basketItems.length > 0 && basketSelectedIds.length === basketItems.length}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setBasketSelectedIds(basketItems.map(item => item.id));
                              } else {
                                setBasketSelectedIds([]);
                              }
                            }}
                            className="w-3.5 h-3.5 rounded border-gray-300 text-[#FF6B35] focus:ring-[#FF6B35] cursor-pointer"
                          />
                          <span>全选 ({basketSelectedIds.length})</span>
                        </label>
                        
                        {basketSelectedIds.length > 0 ? (
                          <button
                            onClick={handleBatchDeleteFromBasket}
                            className="text-red-500 font-extrabold hover:underline uppercase flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>批量移出</span>
                          </button>
                        ) : (
                          <span className="text-[9.5px] text-zinc-400 font-bold uppercase">默认存储箱</span>
                        )}
                      </div>
                    )}

                    {/* Scrollable list of cart items */}
                    <div className="flex-1 overflow-y-auto space-y-2 pr-1 text-xs scrollbar-none">
                      {basketItems.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-4 space-y-2 text-zinc-400 dark:text-zinc-600 bg-zinc-50 dark:bg-zinc-900/40 rounded-2xl">
                          <Bookmark className="w-8 h-8 text-zinc-300 dark:text-zinc-750 stroke-[1.5]" />
                          <p className="text-[10px] font-bold uppercase tracking-wider">选品库暂无内容</p>
                          <p className="text-[9px] text-zinc-400 leading-normal max-w-[150px]">
                            在右侧「AI推荐货盘」点击<b>「加入选品库」</b>把心仪潮鞋放入购物车吧！
                          </p>
                          {activeTab === 'calendar' && (
                            <button 
                              onClick={() => {
                                setBasketSelectedIds([]);
                                setActiveTab('selection');
                              }}
                              className="text-[9px] text-[#FF6B35] font-extrabold uppercase hover:underline mt-1 cursor-pointer"
                            >
                              去选品页面 →
                            </button>
                          )}
                        </div>
                      ) : (
                        basketItems.map(item => {
                          const isSelected = basketSelectedIds.includes(item.id);
                          return (
                            <div 
                              key={item.id}
                              className={`p-2 bg-gray-50 dark:bg-zinc-900 rounded-xl border transition-all duration-200 flex items-center justify-between text-left ${
                                isSelected ? 'border-[#FF6B35] bg-orange-50/10' : 'border-gray-200/50 dark:border-neutral-800'
                              }`}
                            >
                              <div className="flex gap-2 items-center min-w-0">
                                {/* Checkbox for batch select */}
                                <input 
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => toggleSelectBasketItem(item.id)}
                                  className="w-3.5 h-3.5 rounded border-gray-300 text-[#FF6B35] focus:ring-[#FF6B35] cursor-pointer shrink-0"
                                />
                                
                                {/* Thumbnail */}
                                <div className="bg-white dark:bg-zinc-800 p-0.5 rounded shrink-0 border border-gray-100 dark:border-neutral-800">
                                  <SneakerVisual shoeId={item.id} size={32} className="w-8 h-8" />
                                </div>
                                
                                {/* Details */}
                                <div className="min-w-0">
                                  <span className="text-[10px] font-bold uppercase tracking-tight line-clamp-1 block text-black dark:text-white leading-none">
                                    {item.name}
                                  </span>
                                  <div className="flex items-center gap-1.5 mt-1">
                                    <span className="text-[8px] text-[#FF6B35] font-extrabold leading-none">¥{item.price}</span>
                                    <span className="text-[7.5px] bg-zinc-200 dark:bg-zinc-855 text-gray-500 px-1 rounded leading-none shrink-0 font-bold border border-transparent">
                                      MATCH {item.matchScore}%
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Individual Delete icon */}
                              <button 
                                onClick={() => removeFromBasket(item.id)}
                                className="text-gray-400 hover:text-red-500 p-1 transition shrink-0 cursor-pointer"
                                title="移出选品库"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* Bottom summary / contextual guide when inside Calendar view */}
                    {activeTab === 'calendar' && basketItems.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-150 dark:border-neutral-800 shrink-0 text-left bg-orange-50/15 dark:bg-zinc-900/40 p-2.5 rounded-xl">
                        <span className="text-[9px] font-extrabold text-[#FF6B35] uppercase tracking-wider block mb-1">
                          📅 极智手动排期法
                        </span>
                        <p className="text-[9px] text-gray-400 leading-normal">
                          1️⃣ 在右侧日历中点击选定日期 (当前已选: <b>{selectedDate}</b>)<br/>
                          2️⃣ 在左侧选品库中勾选一个或多个单品<br/>
                          3️⃣ 回到右侧手动确认排期栏一键手动排产!
                        </p>
                      </div>
                    )}

                    {/* AI一键排期 Button when inside Selection view */}
                    {activeTab === 'selection' && (
                      <div className="mt-3 pt-3 border-t border-gray-150 dark:border-neutral-800 shrink-0">
                        <button
                          onClick={handleAIOneClickSchedule}
                          className="w-full py-2.5 bg-[#FF6B35] hover:bg-orange-600 text-white font-black italic uppercase text-xs rounded-xl flex items-center justify-center gap-2 transition shadow-md cursor-pointer text-center"
                        >
                          <Zap className="w-4 h-4 text-white fill-white animate-pulse" />
                          <span>AI 一键日历排期</span>
                        </button>
                        <p className="text-[8.5px] text-gray-400 mt-1.5 leading-normal text-center font-normal">
                          * 匹配最高的3品为主推，接续5品为次推，其余为普通品。全网链遵循6.18大促蓄水/预售/爆发/返场排期。
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              </>
            ) : (
              <>
                {/* Fallback & Reports: Segment 2: Nike Trend Pulse Card (潮流热力) */}
                <section className={`rounded-3xl p-5 shadow-sm border ${isDark ? 'bg-[#1C1C1C] border-[#2A2A2A]' : 'bg-white border-gray-100'} flex flex-col justify-between`}>
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h2 className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">潮流热力</h2>
                      <span className="text-[9px] bg-red-500 text-white px-1.5 py-0.5 rounded font-black uppercase tracking-wider scale-95">
                        REAL-TIME
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-relaxed font-normal mb-3 text-left">
                      千禧流派网格银近期在Z世代、青年通勤搜索中具有极佳的声浪转化乘数。
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[8px] font-extrabold uppercase text-gray-400">
                      <span>VOMERO (复古慢跑)</span>
                      <span className="text-red-500">+124%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-150 dark:bg-zinc-850 rounded-full overflow-hidden">
                      <div className="w-[88%] h-full bg-[#FF6B35]" />
                    </div>

                    <div className="flex justify-between items-center text-[8px] font-extrabold uppercase text-gray-400 pt-2">
                      <span>DUNK (复古黑白)</span>
                      <span className="text-zinc-650 dark:text-zinc-350">稳定高位</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-150 dark:bg-zinc-850 rounded-full overflow-hidden">
                      <div className="w-[74%] h-full bg-black dark:bg-zinc-400" />
                    </div>

                    <div className="flex justify-between items-center text-[8px] font-extrabold uppercase text-gray-400 pt-2">
                      <span>PEGASUS (竞跑训练)</span>
                      <span className="text-zinc-400">持平</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-150 dark:bg-zinc-850 rounded-full overflow-hidden">
                      <div className="w-[45%] h-full bg-zinc-400" />
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-150 dark:border-neutral-800">
                    <span className="text-[9px] font-extrabold text-[#FF6B35] uppercase tracking-wide italic block mb-0.5 text-left">
                      主推心智对齐建议
                    </span>
                    <p className="text-[10px] text-gray-400 leading-relaxed font-normal text-left">
                      本月返校/换季核心发车应当安排在第3周（2026-09-15至09-22），此时校园加购热度最高，转化最佳。
                    </p>
                  </div>
                </section>
              </>
            )}

          </div>
        )}

        {/* Center Canvas Area (Spans 2 Columns in desktop) */}
        <div className={`${showLeftSidebar ? 'lg:col-span-2' : 'lg:col-span-3'} flex flex-col gap-6`}>
          
          {/* Main Top Header Block controls the sub-view selection */}
          <div className="flex items-center justify-between bg-white dark:bg-[#1C1C1C] p-2 rounded-2xl border border-gray-100 dark:border-[#2A2A2A] overflow-x-auto scrollbar-none">
            <div className="flex gap-1.5">
              {[
                { id: 'dashboard', label: '仪表主板', icon: Grid },
                { id: 'persona', label: '主力人设库', icon: User },
                { id: 'selection', label: 'AI 智能选品', icon: Sliders },
                { id: 'calendar', label: '上新排期日历', icon: Calendar },
                { id: 'reports', label: '商参决策报告', icon: FileText }
              ].map(tab => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black italic uppercase transition-all whitespace-nowrap ${
                      active 
                        ? 'bg-[#111111] dark:bg-zinc-900 text-white' 
                        : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0 text-[#FF6B35]" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* VIEW: PERSONAS (主力人设库) */}
          {activeTab === 'persona' && (
            <div className="space-y-6 pb-28">
              
              {/* Header Title with Refresh Button */}
              <div className="bg-white dark:bg-[#1C1C1C] p-5 rounded-3xl border border-gray-100 dark:border-[#2A2A2A] flex items-center justify-between shadow-sm">
                <div className="space-y-1">
                  <h3 className="text-sm font-black uppercase tracking-wider text-[#FF6B35] flex items-center gap-1.5">
                    <User className="w-4 h-4 shrink-0 text-[#FF6B35]" /> 本季主力人设
                  </h3>
                  <p className="text-[11px] text-gray-400 font-normal leading-relaxed">
                    AI根据当前时间节点<strong>「{currentMonth}·{currentMarketingNode}」</strong>及高敏趋势热力精算推荐的4个核心主力人设。
                  </p>
                </div>
                
                <button 
                  onClick={handleRefreshBatch}
                  disabled={cooldownCountdown > 0}
                  className={`px-4 py-2 font-black italic uppercase text-[10px] tracking-wider rounded-full transition flex items-center gap-1.5 cursor-pointer origin-right ${
                    cooldownCountdown > 0 
                      ? 'bg-gray-100 dark:bg-zinc-800 text-gray-400 cursor-not-allowed scale-95' 
                      : 'bg-black dark:bg-zinc-900 border border-neutral-850 hover:opacity-90 text-white'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#FF6B35] ${cooldownCountdown > 0 ? 'animate-spin' : ''}`} />
                  {cooldownCountdown > 0 ? `换一批 (${cooldownCountdown}s)` : '换一批'}
                </button>
              </div>

              {/* Staggered Cards (横向排列4张卡片) */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {recommendedPersonaIds.map((id, idx) => {
                  const p = INITIAL_PERSONAS.find(persona => persona.id === id);
                  if (!p) return null;
                  const isSelected = activePersonas.includes(p.id);
                  const trendValue = p.heatHistory.find(pt => pt.month.includes(currentMonth.replace("月","")))?.value || 92;

                  return (
                    <motion.div
                      id={`persona-card-${p.id}`}
                      key={p.id}
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => handleTargetPersonaToggle(p.id)}
                      className={`p-4 rounded-2xl border text-left cursor-pointer transition-all relative select-none flex flex-col justify-between h-[180px] group ${
                        isSelected 
                          ? 'bg-black dark:bg-zinc-950 border-black dark:border-neutral-850 text-white shadow-xl' 
                          : 'bg-white dark:bg-[#1C1C1C] border-gray-150 dark:border-[#2A2A2A] hover:border-gray-300 dark:hover:border-zinc-700 hover:shadow-md'
                      }`}
                    >
                      {/* Fixed AI推荐 Badge */}
                      <div className="absolute top-3.5 left-3.5 flex items-center">
                        <span className="bg-black text-[8px] font-black uppercase text-white px-2 py-0.5 rounded tracking-widest border border-zinc-850">
                          AI推荐
                        </span>
                      </div>

                      {/* Detail eye button */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPersonaDetail(p);
                        }}
                        className="absolute top-3.5 right-3.5 text-gray-400 hover:text-[#FF6B35] p-0.5 z-10"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* Title & color tag indicator */}
                      <div className="mt-8">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${p.avatarColor}`} />
                          <h4 className={`text-sm font-black italic tracking-wide uppercase ${isSelected ? 'text-white' : 'text-[#111] dark:text-white'}`}>
                            {p.name}
                          </h4>
                        </div>
                        <p className={`text-[9.5px] leading-relaxed line-clamp-2 ${isSelected ? 'text-zinc-400' : 'text-gray-400'}`}>
                          {p.target}
                        </p>
                      </div>

                      {/* Capsule tags */}
                      <div className="flex flex-wrap gap-1 mt-1">
                        {p.tags.slice(0, 2).map(t => (
                          <span 
                            key={t}
                            className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase leading-none ${
                              isSelected ? 'bg-zinc-900 text-zinc-400' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Trend Heat progression block */}
                      <div className="space-y-0.5 pt-1 mt-3">
                        <div className="flex justify-between items-center text-[8.5px] font-extrabold text-gray-400 uppercase tracking-wider">
                          <span>潮流热力</span>
                          <span className="text-[#FF6B35]">{trendValue}%</span>
                        </div>
                        <div className="w-full h-1 bg-gray-100 dark:bg-zinc-855 rounded-full overflow-hidden">
                          <div 
                            style={{ width: `${trendValue}%` }}
                            className="h-full bg-[#FF6B35] rounded-full"
                          />
                        </div>
                      </div>

                      {/* Check indication overlay */}
                      <div className="absolute bottom-4 right-4">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border text-xs transition-all ${
                          isSelected 
                            ? 'bg-[#FF6B35] border-[#FF6B35] text-white scale-110' 
                            : 'border-gray-250 dark:border-zinc-800 bg-transparent text-transparent'
                        }`}>
                          <Check className="w-3.5 h-3.5" strokeWidth={3.5} />
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </div>

              {/* Collapsible panel representing remaining 20 personas */}
              <div className="bg-white dark:bg-[#1C1C1C] rounded-3xl border border-gray-100 dark:border-[#2A2A2A] overflow-hidden shadow-sm">
                <div 
                  onClick={() => setIsMorePersonasExpanded(prev => !prev)}
                  className="p-5 flex items-center justify-between cursor-pointer select-none hover:bg-gray-50/50 dark:hover:bg-zinc-900/30 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 bg-orange-50 dark:bg-zinc-900 rounded-lg flex items-center justify-center text-[#FF6B35]">
                      <Sliders className="w-4 h-4 text-[#FF6B35]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black italic uppercase tracking-wider text-[#111] dark:text-white">更多辅助人设</h4>
                      <p className="text-[10px] text-gray-400">用户可自主勾选加入全量决策链，共计 20 个备选人设</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-black italic text-[#FF6B35] bg-orange-50 dark:bg-zinc-900/80 px-3 py-1.5 rounded-full">
                    <span>还有 20 个备选</span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isMorePersonasExpanded ? 'rotate-90 text-black' : 'rotate-0 text-[#FF6B35]'}`} />
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isMorePersonasExpanded && (
                    <motion.div
                      id="more-personas-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="border-t border-gray-100 dark:border-[#2A2A2A] bg-gray-50/30 dark:bg-zinc-900/10 p-5"
                    >
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {INITIAL_PERSONAS.map(p => {
                          if (recommendedPersonaIds.includes(p.id)) return null;
                          const isSelected = activePersonas.includes(p.id);

                          return (
                            <motion.div
                              id={`persona-card-${p.id}`}
                              key={p.id}
                              whileTap={{ scale: 0.95 }}
                              transition={{ duration: 0.2 }}
                              onClick={() => handleTargetPersonaToggle(p.id)}
                              className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all relative select-none flex flex-col justify-between h-[86px] ${
                                isSelected 
                                  ? 'bg-black dark:bg-zinc-950 border-black dark:border-neutral-850 text-white border-l-4 border-l-[#FF6B35] pl-3 shadow-md' 
                                  : 'bg-white dark:bg-[#1C1C1C] border-gray-150 dark:border-zinc-850 hover:border-gray-300 dark:hover:border-zinc-750 text-zinc-700 dark:text-gray-300 font-normal shadow-none'
                              }`}
                            >
                              <div className="space-y-0.5">
                                <div className="flex items-center justify-between pr-5">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    {/* Orange dot decoration for identifying chosen auxiliaries */}
                                    {isSelected && (
                                      <span className="w-1.5 h-1.5 bg-[#FF6B35] rounded-full shrink-0" />
                                    )}
                                    <h5 className={`text-[11px] font-normal tracking-tight truncate uppercase font-serif italic ${isSelected ? 'text-white' : 'text-[#111] dark:text-white'}`}>
                                      {p.name}
                                    </h5>
                                  </div>
                                </div>
                                <p className={`text-[8.5px] leading-snug line-clamp-2 pr-2 ${isSelected ? 'text-zinc-400' : 'text-gray-400'}`}>
                                  {p.target}
                                </p>
                              </div>

                              <div className="flex items-center justify-between mt-1">
                                <div className="flex flex-wrap gap-0.5">
                                  {p.tags.slice(0, 1).map(tag => (
                                    <span 
                                      key={tag}
                                      className={`text-[7.5px] font-black px-1.5 py-0.5 rounded uppercase leading-none ${
                                        isSelected ? 'bg-zinc-900 text-zinc-400' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'
                                      }`}
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                                <span className="text-[7.5px] text-[#FF6B35] font-black italic uppercase shrink-0">
                                  {p.cycle.replace("更新", "").replace("置换", "").replace("周期", "")}
                                </span>
                              </div>

                              {/* Target custom-designed round checkbox checkbox */}
                              <div className="absolute top-3 right-3">
                                <div className={`w-4 h-4 rounded-full flex items-center justify-center border text-[9px] transition-all duration-200 ${
                                  isSelected 
                                    ? 'bg-black text-white border-white' 
                                    : 'border-gray-200 dark:border-zinc-700 bg-transparent text-transparent'
                                }`}>
                                  {isSelected && <Check className="w-3 h-3 text-white" strokeWidth={4} />}
                                </div>
                              </div>

                              {/* Search lens inspect */}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedPersonaDetail(p);
                                }}
                                className="absolute bottom-2.5 right-2 text-gray-400 hover:text-[#FF6B35] p-1 z-10"
                                title="深入洞察"
                              >
                                <Eye className="w-3 h-3" />
                              </button>

                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          )}

          {/* VIEW: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Context and Hero Banner grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Segment: Strategic Planning Baseline (大盘决策基准) */}
                <div className={`rounded-3xl p-5 shadow-sm border ${isDark ? 'bg-[#1C1C1C] border-[#2A2A2A]' : 'bg-white border-gray-100'} flex flex-col justify-between`}>
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-[#FF6B35]">大盘决策基准</h4>
                      <span className="text-[10px] bg-black dark:bg-zinc-800 text-white px-2 py-0.5 rounded font-black uppercase tracking-widest">
                        25/26 FW
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2.5 h-12 bg-[#FF6B35] rounded-full shrink-0"></div>
                        <div>
                          <p className="text-sm font-black italic uppercase leading-none text-[#111] dark:text-white">
                            {currentMarketingNode}
                          </p>
                          <p className="text-[9px] text-gray-400 mt-1 uppercase tracking-tight font-bold">
                            Primary Season Focus
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 dark:border-neutral-800">
                        <div className="bg-gray-50 dark:bg-zinc-800/60 p-3 rounded-2xl border border-gray-100 dark:border-neutral-800 text-center">
                          <p className="text-xl font-black text-[#FF6B35] tracking-tight">{shoes.length}</p>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Top选品库</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-zinc-800/60 p-3 rounded-2xl border border-gray-100 dark:border-neutral-800 text-center">
                          <p className="text-xl font-black text-[#111] dark:text-white tracking-tight">{calendarEvents.length}</p>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">排期上新项</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Highlight hero card layout (col-span-2) */}
                <div className="relative overflow-hidden bg-black dark:bg-zinc-950 text-white rounded-3xl p-6 shadow-xl border border-neutral-800 md:col-span-2 flex flex-col justify-center">
                  <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-12 translate-y-12 select-none pointer-events-none scale-150">
                    <span className="text-[120px] font-black italic tracking-tighter">JUST DO IT</span>
                  </div>

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-extrabold uppercase bg-[#FF6B35] px-2.5 py-1 rounded-full tracking-widest text-center inline-block">
                        AI 联合参谋推荐
                      </span>
                      <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-white">
                        锁定「{currentMarketingNode}」核心主推
                      </h3>
                      <p className="text-xs text-zinc-300 max-w-md font-normal leading-relaxed">
                        系统已结合 <strong>{activePersonas.map(id => pName(id)).join(" + ")}</strong> 目标人势，智能穿透近一周Nike大中华区全流转搜索热力图。
                      </p>
                    </div>
                    <button 
                      onClick={() => setActiveTab('selection')}
                      className="bg-white hover:bg-zinc-100 text-[#111111] text-xs font-black italic uppercase px-5 py-3 rounded-full flex items-center gap-2 shadow-md transition shrink-0 self-start sm:self-auto cursor-pointer"
                    >
                      立即智能选品 <ArrowRight className="w-4 h-4 text-[#FF6B35]" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Dynamic stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white dark:bg-[#1C1C1C] rounded-2xl p-4 border border-gray-100 dark:border-neutral-800 flex flex-col justify-between h-28">
                  <div className="flex justify-between text-gray-400">
                    <span className="text-[10px] font-bold uppercase tracking-wider">选品库饱和度</span>
                    <Sliders className="w-3.5 h-3.5 text-[#FF6B35]" />
                  </div>
                  <div>
                    <div className="text-3xl font-black italic">{shoes.length} / 15</div>
                    <div className="text-[9px] text-[#FF6B35] font-extrabold mt-1">
                      {shoes.length > 8 ? "🔥 货盘配置充沛" : "⏳ 建议进一步筛选"}
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#1C1C1C] rounded-2xl p-4 border border-gray-100 dark:border-neutral-800 flex flex-col justify-between h-28">
                  <div className="flex justify-between text-gray-400">
                    <span className="text-[10px] font-bold uppercase tracking-wider">已排期配额</span>
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-3xl font-black italic">{calendarEvents.length} SKUs</div>
                    <div className="text-[9px] text-zinc-400 font-bold mt-1">
                      覆盖 3 项发售主阵地
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#1C1C1C] rounded-2xl p-4 border border-gray-100 dark:border-neutral-800 flex flex-col justify-between h-28">
                  <div className="flex justify-between text-gray-400">
                    <span className="text-[10px] font-bold uppercase tracking-wider">决策报告书</span>
                    <FileText className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                  <div>
                    <div className="text-3xl font-black italic">{reports.length} 份</div>
                    <div className="text-[9px] text-zinc-400 font-bold mt-1">
                      含大盘成交ROI精算
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard Content split: Top matched sneakers list */}
              <div className="bg-white dark:bg-[#1C1C1C] rounded-2xl p-5 border border-gray-100 dark:border-neutral-800">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-[#FF6B35] rounded-full" />
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#111111] dark:text-white">高饱和度主力货盘 (部分推荐)</h4>
                  </div>
                  <button 
                    onClick={() => loadRecommendations()}
                    className="text-[10px] text-gray-400 hover:text-black dark:hover:text-white flex items-center gap-1"
                  >
                    <RefreshCw className={`w-3 h-3 ${isRecommending ? 'animate-spin' : ''}`} /> 重新精算
                  </button>
                </div>

                {isRecommending ? (
                  <div className="flex flex-col items-center justify-center p-8 text-center space-y-3">
                    <div className="w-12 h-12 border-4 border-[#FF6B35] border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">正在调用耐克大联盟AI商品脑重构货盘中...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {shoes.slice(0, 4).map(s => (
                      <div 
                        key={s.id} 
                        className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-zinc-800/80 rounded-2xl border border-gray-200/60 dark:border-neutral-800 hover:border-[#FF6B35] dark:hover:border-[#FF6B35] transition"
                      >
                        <div className="bg-white dark:bg-zinc-900 rounded-xl p-1 border border-neutral-100 dark:border-neutral-800">
                          <SneakerVisual shoeId={s.id} size={48} className="h-12 w-12" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h5 className="text-[11px] font-black uppercase text-ellipsis overflow-hidden whitespace-nowrap leading-none text-[#111] dark:text-white">{s.name}</h5>
                            <span className="text-[10px] font-black italic tracking-tighter text-[#FF6B35]">MATCH {s.matchScore}%</span>
                          </div>
                          <p className="text-[10px] text-gray-400 truncate mt-0.5">{s.recommendReason}</p>
                          <div className="flex gap-2 items-center mt-1">
                            <span className="text-[8px] px-1 bg-zinc-800 dark:bg-zinc-700 text-white rounded font-bold">{s.type === 'NA' ? '新品NA' : '经典CO'}</span>
                            <span className="text-[8px] text-gray-500 font-bold">¥{s.price}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action boxes: prompt user to auto lay calendar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Auto layout helper */}
                <div className="p-5 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 text-white flex flex-col justify-between h-44">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <Sparkles className="w-4 h-4 text-white" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">排期智能算法</span>
                    </div>
                    <h5 className="text-lg font-black italic uppercase leading-tight">一键自生成月度排期</h5>
                    <p className="text-[10px] text-orange-50 font-normal leading-relaxed mt-1 max-w-xs">
                      AI会根据当前战役节点配置最佳发售周期、分配直播间、店铺首页、会员日三个发售高能入口通路。
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      setIsSchedModalOpen(true);
                      setActiveTab('calendar');
                    }}
                    className="bg-white text-orange-600 hover:bg-orange-50 font-black italic uppercase text-[10px] tracking-wider px-4 py-2 rounded-full self-start transition-all mt-2 cursor-pointer"
                  >
                    启动AI智能排期
                  </button>
                </div>

                {/* Generate Reports Entry */}
                <div className="bg-white dark:bg-[#1C1C1C] p-5 rounded-2xl border border-gray-100 dark:border-neutral-800 flex flex-col justify-between h-44">
                  <div>
                    <div className="flex items-center gap-2 text-zinc-400 mb-1.5">
                      <FileText className="w-4 h-4 text-[#FF6B35]" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">报告自动化</span>
                    </div>
                    <h5 className="text-lg font-black italic text-[#111] dark:text-white uppercase leading-tight">生成月度主推规划书</h5>
                    <p className="text-[10px] text-zinc-400 mt-1 font-normal leading-relaxed max-w-xs">
                      根据选定货盘一键装订《月度上新排期规划及ROI洞察报告书》，可直接导出成极简风格。
                    </p>
                  </div>
                  <button 
                    onClick={() => handleGenerateReport('monthly')}
                    className="bg-black hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white font-black italic uppercase text-[10px] tracking-wider px-4 py-2 rounded-full self-start transition-all mt-2 cursor-pointer"
                  >
                    立即智能排版报告
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* VIEW: INTELLIGENT SELECTION (选品) */}
          {activeTab === 'selection' && (
            <div className="space-y-6">
              
              {/* Header block with batch operation and refresh */}
              <div className="bg-white dark:bg-[#1C1C1C] p-5 rounded-2xl border border-gray-100 dark:border-neutral-800">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-black italic uppercase text-[#111] dark:text-white">AI 智能推荐货盘</h3>
                    <p className="text-[11px] text-gray-400 font-normal">
                      当月节点 <strong className="text-black dark:text-white">「{currentMarketingNode}」</strong>，适配目标人设群体中
                    </p>
                  </div>

                  {/* Operational buttons */}
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => loadRecommendations()}
                      className="px-3.5 py-1.5 bg-gray-100 dark:bg-zinc-800 text-xs font-bold rounded-full hover:bg-gray-200 dark:hover:bg-zinc-750 transition flex items-center gap-1.5"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isRecommending ? 'animate-spin' : ''}`} /> 
                      重新精配
                    </button>
                  </div>
                </div>

                {/* Target Personas Tags Selector inside tools */}
                <div className="flex flex-wrap items-center gap-2 bg-gray-50 dark:bg-zinc-800/40 p-2.5 rounded-xl border border-gray-200/60 dark:border-neutral-800 text-xs">
                  <span className="font-bold text-gray-400 shrink-0">当前精调人势：</span>
                  {INITIAL_PERSONAS.map(p => {
                    const isSelected = activePersonas.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        onClick={() => handleTargetPersonaToggle(p.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-tight transition-all ${
                          isSelected 
                            ? 'bg-black text-white dark:bg-zinc-100 dark:text-black' 
                            : 'bg-white dark:bg-zinc-900 hover:bg-zinc-100 text-gray-500'
                        }`}
                      >
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shoe Cards Grid */}
              {isRecommending ? (
                <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-[#1C1C1C] rounded-2xl">
                  <div className="w-12 h-12 border-4 border-[#FF6B35] border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FF6B35] mt-4">AI正在重塑您的爆款推荐池与匹配度，请稍候...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {shoes.map(shoe => {
                    const isSch = shoe.status === 'scheduled';
                    return (
                      <div 
                        key={shoe.id}
                        className="relative rounded-3xl p-5 shadow-sm border bg-white dark:bg-[#1C1C1C] border-gray-100 dark:border-neutral-800 hover:shadow-md transition-all"
                      >
                        {/* Status Check badge */}
                        <div className="absolute top-4 left-4 z-10 flex gap-1.5">
                          {isSch && (
                            <span className="text-[8px] bg-emerald-500 text-white px-1.5 py-0.5 rounded uppercase font-bold">
                              已排期发售
                            </span>
                          )}
                        </div>

                        {/* Top corner Match Score */}
                        <div className="absolute top-4 right-4 text-right">
                          <span className="text-xs font-black italic text-[#FF6B35]">MATCH {shoe.matchScore}%</span>
                          <span className="block text-[8px] text-gray-400 uppercase tracking-widest mt-0.5">算法期望</span>
                        </div>

                        {/* Visual Image Render */}
                        <div className="h-28 w-full my-3 flex items-center justify-center bg-gray-50/50 dark:bg-zinc-800/20 rounded-2xl relative border border-dashed border-gray-200/40 dark:border-neutral-800/40">
                          <SneakerVisual shoeId={shoe.id} size={90} className="h-24 w-24" />
                          <div className="absolute bottom-2 right-2 text-[10px] font-black italic bg-white dark:bg-zinc-900 px-2 py-0.5 rounded-lg border border-gray-200 dark:border-neutral-855">
                            ¥{shoe.price}
                          </div>
                        </div>

                        {/* Details */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black italic uppercase tracking-tight text-[#111] dark:text-white">
                              {shoe.name}
                            </span>
                            <span className="text-[9px] font-extrabold px-1.5 bg-zinc-800 dark:bg-zinc-700 text-white rounded uppercase scale-90">
                              {shoe.type === 'NA' ? '新品NA' : '经典CO'}
                            </span>
                          </div>

                          <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed h-8 font-normal">
                            {shoe.recommendReason}
                          </p>

                          {/* Matching tag */}
                          <div className="flex items-center gap-1.5 pt-1.5 border-t border-gray-100 dark:border-neutral-800/80">
                            <span className={`w-1.5 h-1.5 rounded-full ${pAvatarColor(shoe.primaryPersonaId)}`} />
                            <span className="text-[9px] text-gray-400 font-bold uppercase">首推人势：{pName(shoe.primaryPersonaId)}</span>
                          </div>

                          {/* Micro interaction list */}
                          <div className="flex gap-1.5 mt-3 pt-2">
                            {basketItems.some(item => item.id === shoe.id) ? (
                              <button 
                                onClick={() => removeFromBasket(shoe.id)}
                                className="flex-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 text-[9px] font-black italic uppercase h-8 rounded-full flex items-center justify-center gap-1 cursor-pointer transition"
                              >
                                <span>✓ 已在选品库</span>
                              </button>
                            ) : (
                              <button 
                                onClick={() => addToBasket(shoe)}
                                className="flex-1 bg-[#FF6B35] hover:opacity-90 text-white text-[9px] font-black italic uppercase h-8 rounded-full flex items-center justify-center gap-1.5 cursor-pointer transition"
                              >
                                <Bookmark className="w-3.5 h-3.5 text-white" />
                                <span>加入选品库</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          )}

          {/* VIEW: LAUNCH CALENDAR (排期) */}
          {activeTab === 'calendar' && (
            <div className="space-y-6">
              
              <div className="bg-white dark:bg-[#1C1C1C] p-5 rounded-2xl border border-gray-100 dark:border-neutral-800">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-black italic uppercase text-[#111] dark:text-white">
                        上新发售排期日历 ({currentMonth})
                      </h3>
                      {/* 上一个一月/下一个月两个指向三角形 */}
                      <div className="flex flex-col gap-1 justify-center border border-gray-150 dark:border-neutral-800 bg-zinc-50 dark:bg-zinc-900 rounded-lg p-1.5 shrink-0 select-none">
                        <button 
                          onClick={() => setSelectedMonthIdx(prev => (prev === 0 ? MONTHS.length - 1 : prev - 1))}
                          className="text-[11px] leading-tight text-gray-400 hover:text-[#FF6B35] transition duration-150 transform hover:scale-125 focus:outline-none cursor-pointer"
                          title="上一个月"
                        >
                          ▲
                        </button>
                        <button 
                          onClick={() => setSelectedMonthIdx(prev => (prev === MONTHS.length - 1 ? 0 : prev + 1))}
                          className="text-[11px] leading-tight text-gray-400 hover:text-[#FF6B35] transition duration-150 transform hover:scale-125 focus:outline-none cursor-pointer"
                          title="下一个月"
                        >
                          ▼
                        </button>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-400">
                      通过 AI 自动分配、拖拽或点击，确定发售日期及主推渠道覆盖率。
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        setActiveTab('reports');
                        handleGenerateReport('monthly');
                      }}
                      className="bg-[#FF6B35] text-white hover:opacity-90 px-4 py-2 rounded-full text-xs font-black italic uppercase transition flex items-center gap-1.5 cursor-pointer shadow-md border-0"
                    >
                      <Sparkles className="w-4 h-4 text-white animate-pulse" />
                      生成决策报告
                    </button>
                    
                    <button 
                      onClick={() => setCalendarEvents([])}
                      className="px-3 py-2 border border-gray-200 dark:border-zinc-800 text-xs text-gray-400 hover:text-[#FF6B35] rounded-full transition cursor-pointer hover:border-[#FF6B35]/35"
                    >
                      清空日历
                    </button>
                  </div>
                </div>

                {/* Day selector / Month grid preview */}
                <div className="mt-6 border-t border-gray-100 dark:border-neutral-800 pt-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">
                      日历发售点查看 (当月1号-30号)
                    </span>
                    <div className="flex gap-1">
                      <button 
                        onClick={() => setCalendarView('month')}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-lg ${calendarView === 'month' ? 'bg-black text-white' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'}`}
                      >
                        月视图
                      </button>
                      <button 
                        onClick={() => setCalendarView('week')}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-lg ${calendarView === 'week' ? 'bg-black text-white' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'}`}
                      >
                        周视图
                      </button>
                    </div>
                  </div>

                  {/* Calendar Grid rendering */}
                  <div className="grid grid-cols-7 gap-1.5 text-center select-none">
                    {/* Days of week header */}
                    {['周一', '周二', '周三', '周四', '周五', '周六', '周日'].map(d => (
                      <span key={d} className="text-[10px] text-gray-400 font-extrabold uppercase mb-1">{d}</span>
                    ))}

                    {/* Rendering 30 days dynamically */}
                    {calendarDays.slice(0, calendarView === 'week' ? 7 : 30).map((d) => {
                      const dayNum = parseInt(d.split("-")[2]);
                      const dayEvents = getEventsForDate(d);
                      const isSelected = selectedDate === d;
                      
                      return (
                        <div 
                          key={d}
                          onClick={() => setSelectedDate(d)}
                          className={`h-11 rounded-xl p-1 flex flex-col justify-between cursor-pointer transition border ${
                            isSelected 
                              ? 'bg-black border-black text-white' 
                              : dayEvents.length > 0 
                                ? 'bg-orange-50/70 dark:bg-zinc-800 border-orange-200 dark:border-zinc-700' 
                                : 'bg-gray-50 dark:bg-zinc-900 border-gray-200/50 dark:border-neutral-800 hover:border-zinc-500'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-bold leading-none">{dayNum}</span>
                            {dayEvents.length > 0 && (
                              <span className="w-1.5 h-1.5 bg-[#FF6B35] rounded-full shrink-0" />
                            )}
                          </div>
                          
                          {/* Mini graphical bar of items */}
                          <div className="flex gap-0.5 overflow-hidden h-2.5">
                            {dayEvents.map((evt, idx) => (
                              <div 
                                key={idx} 
                                className={`flex-1 h-full rounded-sm ${
                                  evt.channel === '店铺首页' ? 'bg-zinc-400' : evt.channel === '直播间' ? 'bg-[#FF6B35]' : 'bg-violet-400'
                                }`} 
                                title={`${evt.shoeName} - ${evt.channel}`}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Manual placement from selection basket */}
              <div className="bg-white dark:bg-[#1C1C1C] p-5 rounded-2xl border border-gray-100 dark:border-neutral-800">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-neutral-800 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#FF6B35]" />
                    <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">
                      手动确认排期至：{selectedDate}
                    </h4>
                  </div>
                  <span className="text-[10px] font-bold uppercase text-[#FF6B35] bg-orange-50 dark:bg-zinc-900 border border-[#FF6B35]/20 px-2 py-0.5 rounded-full">
                    操作台 MANUAL PIPELINE
                  </span>
                </div>

                {basketSelectedIds.length > 0 ? (
                  <div className="space-y-3">
                    <p className="text-xs text-gray-500 leading-relaxed text-left">
                      当前已在左侧选品库中勾选了 <strong className="text-[#FF6B35] font-black">{basketSelectedIds.length}</strong> 款备选单品。拟将它们手动分配排期至 <b>{selectedDate}</b>。请选择主推发布渠道：
                    </p>
                    
                    <div className="flex gap-2">
                      {[
                        { id: '店铺首页', color: 'bg-zinc-800 hover:bg-zinc-900 dark:bg-zinc-700 dark:hover:bg-zinc-650' },
                        { id: '直播间', color: 'bg-[#FF6B35] hover:opacity-90' },
                        { id: '会员日', color: 'bg-violet-600 hover:bg-violet-700' }
                      ].map((ch) => (
                        <button
                          key={ch.id}
                          onClick={() => handleManualScheduleToSelectedDate(ch.id as any)}
                          className={`flex-1 text-white font-black italic uppercase text-[10px] h-8 rounded-xl transition cursor-pointer flex items-center justify-center ${ch.color}`}
                        >
                          排入 [{ch.id.replace("店铺", "").replace("发售", "")}]
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="py-4 text-center text-zinc-400 bg-zinc-50 dark:bg-zinc-900/40 rounded-xl border border-dashed border-gray-200 dark:border-neutral-800">
                    <p className="text-[11px] leading-relaxed font-normal">
                      💡 <b>手动排期方式</b>：在左侧「选品库」中勾选需要上新的单品，此处即会解锁一键手动排产确认区！
                    </p>
                  </div>
                )}
              </div>

              {/* Day Details panel card */}
              <div className="bg-white dark:bg-[#1C1C1C] p-5 rounded-2xl border border-gray-100 dark:border-neutral-800 mb-4">
                <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-neutral-800 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#FF6B35]" />
                    <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">
                      发售点详情：{selectedDate}
                    </h4>
                  </div>
                  <span className="text-[10px] font-bold uppercase text-gray-400 bg-gray-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">
                    当日共有 {getEventsForDate(selectedDate).length} 个排期
                  </span>
                </div>

                {getEventsForDate(selectedDate).length === 0 ? (
                  <div className="py-6 text-center text-gray-450 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-350">该日期尚无排期发售商品</p>
                    <p className="text-[10px] text-zinc-450 leading-relaxed font-normal max-w-xs mx-auto">
                      您可在左侧「主力人设定向」或「AI智能选品」中点击“+”添加，或启用AI一健排程。
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {getEventsForDate(selectedDate).map((evt) => (
                      <div 
                        key={evt.id}
                        className="p-4 bg-gray-50 dark:bg-zinc-800/60 rounded-2xl border border-gray-200/50 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="flex gap-3 items-center">
                          <div className="bg-white dark:bg-zinc-900 rounded-xl p-1 shrink-0">
                            <SneakerVisual shoeId={evt.shoeId} size={48} className="w-12 h-12" />
                          </div>
                          <div>
                            <span className="text-xs font-black uppercase tracking-tight text-[#111] dark:text-white">{evt.shoeName}</span>
                            <div className="flex items-center gap-2 mt-1">
                              {/* Displaying channel tags with colors */}
                              <span className={`text-[8.5px] font-extrabold px-1.5 py-0.5 rounded-full uppercase ${
                                evt.channel === '店铺首页' 
                                  ? 'bg-zinc-800 text-white dark:bg-zinc-700' 
                                  : evt.channel === '直播间' 
                                    ? 'bg-[#FF6B35] text-white' 
                                    : 'bg-violet-600 text-white'
                              }`}>
                                {evt.channel}
                              </span>
                              <span className="text-[8.5px] text-zinc-400 font-bold">发售</span>
                            </div>
                          </div>
                        </div>

                        {/* Copywriting Editor panel */}
                        <div className="flex-1">
                          {editingEventId === evt.id ? (
                            <div className="space-y-1.5">
                              <textarea
                                value={evt.copywriting}
                                onChange={(e) => handleUpdateEventField(evt.id, 'copywriting', e.target.value)}
                                className="w-full text-[10px] p-2 bg-white dark:bg-zinc-900 border border-neutral-300 dark:border-neutral-800 rounded-lg text-black dark:text-white"
                                rows={2}
                              />
                              <button 
                                onClick={() => setEditingEventId(null)}
                                className="text-[8.5px] bg-black text-white px-2.5 py-1 rounded"
                              >
                                确认修改
                              </button>
                            </div>
                          ) : (
                            <div className="group cursor-pointer" onClick={() => setEditingEventId(evt.id)}>
                              <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed italic pr-2 hover:text-[#FF6B35]">
                                "{evt.copywriting}"
                              </p>
                              <span className="text-[8px] text-gray-400 group-hover:underline block mt-1">点击编辑话术...</span>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons to remove */}
                        <button 
                          onClick={() => {
                            setCalendarEvents(prev => prev.filter(item => item.id !== evt.id));
                            // Also restore status in selection
                            setShoes(prev => prev.map(s => s.id === evt.shoeId ? { ...s, status: 'idle' } : s));
                          }}
                          className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50 dark:hover:bg-zinc-800 transition shrink-0"
                          title="移除该排期"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}


          {/* VIEW: REPORTS (报告中心) */}
          {activeTab === 'reports' && (
            viewingReport ? (
              <AIPortfolioReport 
                currentMonth={currentMonth}
                currentMarketingNode={currentMarketingNode}
                shoes={shoes}
                basketItems={basketItems}
                calendarEvents={calendarEvents}
                activePersonas={activePersonas}
                onProductClick={() => {}}
                onBackToList={() => setViewingReport(null)}
                reportTitle={viewingReport.title}
                reportDate={viewingReport.createdAt.split(" ")[0]}
              />
            ) : (
              <div className="space-y-6">
                
                {/* Report generator trigger */}
                <div className="bg-white dark:bg-[#1C1C1C] p-5 rounded-2xl border border-gray-100 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-black italic uppercase text-[#111] dark:text-white">企画规划决策报告中心</h3>
                    <p className="text-[11px] text-gray-400 font-normal">
                      AI一键收集当前已确认的选品及排期数据，生成符合大中华零售会操盘范式的高标报告。
                    </p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button 
                      onClick={() => handleGenerateReport('monthly')}
                      disabled={isGeneratingReport}
                      className="bg-black dark:bg-zinc-800 dark:hover:bg-zinc-700 hover:opacity-90 text-white font-black italic uppercase text-xs px-4 py-2 rounded-full cursor-pointer shadow-md border-0"
                    >
                      生成全案排期书
                    </button>
                    <button 
                      onClick={() => handleGenerateReport('culture')}
                      disabled={isGeneratingReport}
                      className="bg-[#FF6B35] hover:opacity-90 text-white font-black italic uppercase text-xs px-4 py-2 rounded-full cursor-pointer shadow-md border-0"
                    >
                      生成配色复刻洞察
                    </button>
                  </div>
                </div>

                {/* Progress Panel for generation */}
                {isGeneratingReport && (
                  <div className="p-6 bg-white dark:bg-[#1C1C1C] border-2 border-[#FF6B35] rounded-3xl space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-[#FF6B35] uppercase tracking-widest flex items-center gap-1.5">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Nike 智脑正在撰写并装订规划全案...
                      </span>
                      <span className="text-[#FF6B35] font-black italic">
                        {Math.round(((currentStepIndex + 1) / reportGenSteps.length) * 100)}%
                      </span>
                    </div>

                    <div className="w-full h-1.5 bg-orange-100 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${((currentStepIndex + 1) / reportGenSteps.length) * 100}%` }}
                        className="h-full bg-[#FF6B35] transition-all duration-1000"
                      />
                    </div>

                    {/* Stepping notifications output */}
                    <div className="p-3 bg-gray-50 dark:bg-zinc-900 rounded-xl space-y-1 text-[11px]">
                      {reportGenSteps.map((step, idx) => {
                        const isPast = idx < currentStepIndex;
                        const isCurrent = idx === currentStepIndex;
                        return (
                          <div key={idx} className={`flex items-center gap-2 ${isPast ? 'text-zinc-400' : isCurrent ? 'text-black dark:text-white font-bold' : 'text-zinc-300'}`}>
                            {isPast ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <div className="w-3.5 h-3.5 border border-zinc-200 rounded-full flex items-center justify-center shrink-0">●</div>}
                            <span>{step}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Reports list & details view */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Scrollable list */}
                  <div className="md:col-span-1 space-y-2 max-h-[500px] overflow-y-auto">
                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block mb-2">已生成报告库</span>
                    
                    {reports.map(rep => {
                      const activeStyle = viewingReport?.id === rep.id;
                      return (
                        <div 
                          key={rep.id}
                          onClick={() => setViewingReport(rep)}
                          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                            activeStyle 
                              ? 'bg-black dark:bg-zinc-900 border-black dark:border-neutral-700 text-white' 
                              : 'bg-white dark:bg-[#1C1C1C] border-gray-100 dark:border-zinc-800 text-[#111] dark:text-gray-300'
                          }`}
                        >
                          <span className="text-[9px] font-extrabold uppercase rounded-full tracking-wider block mb-1 text-[#FF6B35]">
                            {rep.type === 'monthly' ? '月度主推案' : '爆色重塑'}
                          </span>
                          <h4 className="text-xs font-extrabold uppercase tracking-tight line-clamp-2 leading-snug">
                            {rep.title}
                          </h4>
                          <div className="flex justify-between items-center mt-3 text-[9px] text-gray-400">
                            <span>{rep.createdAt}</span>
                            <span className="text-emerald-500 font-extrabold flex items-center gap-0.5">
                              已完成
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Main Selected Report reader view */}
                  <div className="md:col-span-2 bg-white dark:bg-[#1C1C1C] p-6 rounded-3xl border border-gray-100 dark:border-neutral-800 max-h-[550px] overflow-y-auto flex items-center justify-center">
                    <div className="py-20 text-center text-gray-450 space-y-2">
                      <FileText className="w-10 h-10 text-gray-300 mx-auto" strokeWidth={1} />
                      <p className="text-xs font-bold uppercase tracking-widest">请在左侧点击或生成一份决策报告文件</p>
                    </div>
                  </div>

                </div>

              </div>
            )
          )}

        </div>

      </main>

      {/* Target Modal: AI Schedule Import & Parsing Overlay - Migrated to Sidebar Chatbot */}
      {isSchedModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-4 text-center border border-gray-150 dark:border-neutral-800 text-xs text-zinc-650 dark:text-zinc-350">
            <Sparkles className="w-8 h-8 text-[#FF6B35] mx-auto animate-pulse" />
            <h4 className="text-sm font-black italic uppercase text-black dark:text-white leading-tight">已迁移至智囊对话栏</h4>
            <p className="text-gray-400 leading-normal">
              为了提升操盘手操作连贯性，AI 智能企划与发售排期日历导入功能已经全面合一迁移到<b>「仪表主版（首选首页）」</b>的左侧 AI 智囊对话参谋中！
            </p>
            <div className="flex gap-2">
              <button 
                type="button"
                onClick={() => setIsSchedModalOpen(false)}
                className="flex-1 py-2 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-750 text-gray-500 rounded-full transition text-[11px] font-bold cursor-pointer"
              >
                取消
              </button>
              <button 
                type="button"
                onClick={() => {
                  setIsSchedModalOpen(false);
                  setActiveTab('dashboard');
                }}
                className="flex-1 py-2 bg-[#FF6B35] text-white font-bold rounded-full cursor-pointer hover:opacity-90 transition text-[11px]"
              >
                去对话
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Legacy layout wrapper bypassed safely */}
      {false && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              
              {/* Left Column (2/5): Document Upload Form */}
              <div className="md:col-span-2 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block">
                    步骤一: 企划文档录入 (Upload & Paste)
                  </span>
                  <p className="text-[10.5px] text-gray-500 font-normal">
                    选择或拖入本地月度促销排期 Word/Excel草案，或一键加载我们为您准备的极高契合度企划样例。
                  </p>
                </div>

                {/* Drag and drop element */}
                <div className="relative border-2 border-dashed border-gray-200 dark:border-neutral-800 rounded-2xl p-4 text-center hover:border-[#FF6B35] transition duration-200 bg-gray-50/50 dark:bg-zinc-850/20 group">
                  <input 
                    type="file" 
                    accept=".txt,.csv,.doc,.docx,.xls,.xlsx,.pdf,.json"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setUploadedFileName(file.name);
                        if (file.type.startsWith('text/') || file.name.endsWith('.txt') || file.name.endsWith('.csv') || file.name.endsWith('.md') || file.name.endsWith('.json')) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setPlanDraftText(event.target?.result as string || "");
                          };
                          reader.readAsText(file);
                        } else {
                          // Mock reading docx/xlsx based on name
                          let mockText = `【企划底稿导入自: ${file.name}】\n战役主旋律为 ${currentMarketingNode}，上新预研分配：\n`;
                          if (file.name.includes("9") || currentMonth.includes("9") || currentMarketingNode.includes("开学")) {
                            mockText += `- 在九月开学季第1周：重点发车Dunk Low熊猫，配搭直播流量狂飙；\n- 紧接第2周：首页主力卡位最新Air Max DN双腔气垫款，做高科技噱头；\n- 在第3周：会员日启动限量Kobe科比8 Protro发售。`;
                          } else {
                            mockText += `- 十月黄金周起航：主打ACG低帮和白飞马41号性能跑鞋，国庆出远足高客流转化，分配于直播间爆发；\n- 第2周：Zoom Vomero 5银红在手机首页主推卡位；\n- 第3周：阿甘红蓝款放进会员内购场抢购。`;
                          }
                          setPlanDraftText(mockText);
                        }
                      }
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="space-y-1.5 pointer-events-none">
                    <div className="mx-auto w-10 h-10 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center border border-gray-150 dark:border-zinc-700 shadow-sm group-hover:scale-105 transition duration-200">
                      <Download className="w-5 h-5 text-[#FF6B35] rotate-180" />
                    </div>
                    <p className="text-[11px] font-bold text-gray-700 dark:text-gray-300">
                      {uploadedFileName ? `已装载: ${uploadedFileName}` : "将企划文档拖到此处，或点击浏览上传"}
                    </p>
                    <p className="text-[9.5px] text-gray-400">
                      支持 Word, Excel, TXT, CSV, PDF等，AI将自动提取语义
                    </p>
                  </div>
                </div>

                {/* Templates Selector Carousel / Grid */}
                <div>
                  <span className="text-[9.5px] font-bold uppercase text-gray-400 tracking-wider block mb-1.5">
                    大厂级企划底案模板快速注入 (极速体验推荐)：
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      type="button"
                      onClick={() => {
                        setUploadedFileName(`${currentMonth}返校季重点直营排期草案.docx`);
                        setPlanDraftText(`【耐克大中华区电商企划文档 - ${currentMonth}】
- 针对本月核心 ${currentMarketingNode}：
1. 本月第1周大爆开局，我们将最重量级的 Dunk Low 熊猫配色 放在大中华区直播间，开展开学季深夜秀狂欢！
2. 第2周，全渠道在 手机淘宝/Nike官方店铺首页 置顶露出首发的 Air Max DN 荧光黄科技气垫，讲解全新缓震系统。
3. 第3周，在高净值会员金卡内购专场，低频释放 Kobe 8 Protro 科比复刻篮球鞋 的限量购买名额。
4. 随着日常轻户外返校，在第4周给 Tech Hera 预留 首页位置，吸引女生日常穿搭热度。`);
                      }}
                      className="p-2.5 bg-gray-50 hover:bg-[#FF6B35]/10 dark:bg-zinc-850 dark:hover:bg-zinc-805 border border-gray-200/50 dark:border-neutral-800 text-left transition text-[10px]"
                    >
                      <span className="font-extrabold text-[#FF6B35] block mb-0.5">🔥 模板一 (${currentMonth}高校青春)</span>
                      <span className="text-gray-400 line-clamp-1">熊猫、DN气垫、科比精赛排制</span>
                    </button>

                    <button 
                      type="button"
                      onClick={() => {
                        setUploadedFileName(`${currentMonth}_户外换季特训与色调操盘大纲.xlsx`);
                        setPlanDraftText(`【大中华营销中心 Excel 导出大纲 - ${currentMonth}】
- 特别聚焦户外国庆出远足 ${currentMarketingNode} 潮流转：
1. 各大直营店在第1周的黄金周假期，通过直播间主推 ACG Mountain Fly 2 Low 以及 飞马 Pegasus 41 越野两用跑鞋，配合周末户外出街场景！
2. 第2周，将自带千禧机能感的 Zoom Vomero 5 银红配色 放在店铺首页作为高曝光置顶Banner大推。
3. 第3周，红白经典 Cortez 阿甘跑鞋 作为经典复刻款在 会员日 特权活动限时打折出售。`);
                      }}
                      className="p-2.5 bg-gray-50 hover:bg-[#FF6B35]/10 dark:bg-zinc-850 dark:hover:bg-zinc-805 border border-gray-200/50 dark:border-neutral-800 text-left transition text-[10px]"
                    >
                      <span className="font-extrabold text-[#FF6B35] block mb-0.5">🔥 模板二 (金秋轻户外)</span>
                      <span className="text-gray-400 line-clamp-1">ACG、Vomero、阿甘发售排制</span>
                    </button>
                  </div>
                </div>

                {/* Plain draft Text Area */}
                <div className="space-y-1">
                  <label className="text-[9.5px] font-bold uppercase text-gray-400 tracking-wider block">
                    企划文书原文预览与手动精修：
                  </label>
                  <textarea 
                    value={planDraftText}
                    onChange={(e) => setPlanDraftText(e.target.value)}
                    placeholder="在此输入您的排期草案文档原文，例如：“9月第1周 熊猫Dunk在直播间爆发... 飞马在首页发售...”"
                    className="w-full h-32 p-3 bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-neutral-850 rounded-xl font-sans text-[11px] leading-relaxed text-black dark:text-white focus:ring-[#FF6B35] focus:ring-1 focus:outline-none"
                  />
                </div>

                {/* Master Action Trigger */}
                <button 
                  type="button"
                  onClick={handleParseScheduleDocument}
                  disabled={isParsingDoc || !planDraftText.trim()}
                  className="w-full bg-[#FF6B35] hover:opacity-95 text-white py-3 rounded-xl font-black italic uppercase text-xs tracking-wider transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isParsingDoc ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      耐克智脑深度语义解析中...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      AI 智能精算并重组排期 (Parse Plan)
                    </>
                  )}
                </button>

              </div>

              {/* Right Column (3/5): AI Parse & Smart Previews */}
              <div className="md:col-span-3 bg-gray-50/50 dark:bg-zinc-950/40 p-5 rounded-2xl border border-gray-150 dark:border-neutral-800 flex flex-col justify-between min-h-[460px]">
                
                {/* Header title */}
                <div className="space-y-3 flex-1 flex flex-col">
                  <div className="flex justify-between items-center bg-white dark:bg-zinc-900 px-3 py-2 rounded-xl border border-gray-100 dark:border-neutral-850">
                    <span className="font-extrabold text-black dark:text-gray-200 uppercase tracking-widest text-[10px]">
                      步骤二: AI 商品排发对齐预览
                    </span>
                    <span className="text-[9px] text-[#FF6B35] font-extrabold uppercase bg-orange-50 dark:bg-zinc-850 px-2.5 py-0.5 rounded-full border border-[#FF6B35]/20">
                      对齐客群：{currentMonth} ({currentMarketingNode})
                    </span>
                  </div>

                  {/* Dynamic States block */}
                  <div className="flex-1 flex flex-col justify-center">
                    
                    {/* 1. Loading active parsing state */}
                    {isParsingDoc && (
                      <div className="text-center py-12 space-y-4 animate-pulse">
                        <div className="w-16 h-16 border-4 border-[#FF6B35] border-t-transparent rounded-full animate-spin mx-auto" />
                        <div className="space-y-1 max-w-sm mx-auto">
                          <p className="text-xs font-black uppercase text-[#111] dark:text-white tracking-widest leading-normal">
                            耐克联合企划脑语义穿透中...
                          </p>
                          <p className="text-[10px] text-gray-400 animate-pulse">
                            系统正将文档中的模糊字眼（如“熊猫配色、阿甘复刻、飞马缓震、DN新品”）精确映射到本月主打货盘 ID，并根据月份自建最科学日期。
                          </p>
                        </div>
                      </div>
                    )}

                    {/* 2. Empty state */}
                    {!isParsingDoc && localParsedPreview.length === 0 && (
                      <div className="text-center py-16 space-y-3">
                        <FileText className="w-12 h-12 text-zinc-300 mx-auto" strokeWidth={1} />
                        <div className="space-y-1">
                          <p className="text-xs font-black text-gray-400 uppercase tracking-wider">等待企划草案解析入档</p>
                          <p className="text-[10px] text-zinc-400 leading-relaxed max-w-xs mx-auto">
                            请在左侧选择本地排期文档或一键注入企划模板，点击右下角「AI智能精算」按键，耐克智脑将极速呈现拟定对齐后的完美货架排发。
                          </p>
                        </div>
                      </div>
                    )}

                    {/* 3. Success parsed list table preview */}
                    {!isParsingDoc && localParsedPreview.length > 0 && (
                      <div className="space-y-3">
                        <div className="max-h-[340px] overflow-y-auto space-y-2.5 pr-1 text-[11px]">
                          {localParsedPreview.map((item, idx) => (
                            <div 
                              key={item.id}
                              className="p-3 bg-white dark:bg-zinc-900 rounded-xl border border-gray-150 dark:border-neutral-800 flex items-center justify-between gap-3 shadow-xs hover:border-[#FF6B35] transition"
                            >
                              {/* Left item details */}
                              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                <div className="bg-gray-50 dark:bg-zinc-800 p-1 rounded-lg border border-gray-100 shrink-0">
                                  <SneakerVisual shoeId={item.shoeId} size={36} className="w-9 h-9" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="font-extrabold text-black dark:text-gray-150 truncate max-w-[120px]">
                                      {item.shoeName}
                                    </span>
                                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase shrink-0 ${
                                      item.channel === '店铺首页' 
                                        ? 'bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900' 
                                        : item.channel === '直播间' 
                                          ? 'bg-[#FF6B35]/15 text-[#FF6B35]' 
                                          : 'bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400'
                                    }`}>
                                      {item.channel}
                                    </span>
                                  </div>
                                  <p className="text-[9.5px] text-gray-400 truncate mt-0.5 italic">
                                    "{item.copywriting}"
                                  </p>
                                </div>
                              </div>

                              {/* Planned Date section and channel editor */}
                              <div className="text-right shrink-0">
                                <span className="block font-black italic text-[11px] text-gray-700 dark:text-gray-200">
                                  {item.date}
                                </span>
                                <span className="text-[9px] text-gray-400">建议发售日</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="p-3.5 bg-green-50/65 dark:bg-emerald-950/20 border border-emerald-500/10 rounded-xl text-[10.5px] flex items-center gap-2 text-emerald-800 dark:text-emerald-400">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={2} />
                          <span>
                            <strong>AI 解析成功：</strong>已智能识别 <strong>{localParsedPreview.length} 款</strong> 货盘爆品，并将其绑定至 <strong>{currentMonth}</strong> 最适日历档期。
                          </span>
                        </div>
                      </div>
                    )}

                  </div>
                </div>

                {/* Confirm Options Foot Actions inside panel */}
                <div className="pt-4 border-t border-gray-200 dark:border-neutral-850 flex flex-wrap justify-between items-center gap-3">
                  
                  {/* Option to apply standard layout directly */}
                  <button 
                    type="button"
                    onClick={() => {
                      setIsScheduling(true);
                      setIsSchedModalOpen(false);
                      handleAiAutoSchedule();
                    }}
                    className="text-gray-400 hover:text-[#FF6B35] dark:hover:text-[#FF6B35] text-[10px] uppercase font-bold tracking-wider hover:underline"
                  >
                    💡 无文档？直接让AI规划默认上新节奏
                  </button>

                  <div className="flex gap-2">
                    <button 
                      type="button"
                      onClick={() => {
                        setIsSchedModalOpen(false);
                        setLocalParsedPreview([]);
                        setPlanDraftText("");
                        setUploadedFileName("");
                      }}
                      className="px-4 py-2 border border-gray-200 dark:border-neutral-800 hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-500 font-bold rounded-full transition cursor-pointer"
                    >
                      取消
                    </button>
                    
                    <button 
                      type="button"
                      onClick={() => {
                        if (localParsedPreview.length === 0) return;
                        setCalendarEvents(localParsedPreview);
                        
                        // Sync status in main selections to scheduled
                        const mappedIds = localParsedPreview.map(p => p.shoeId);
                        setShoes(prev => prev.map(s => mappedIds.includes(s.id) ? { ...s, status: 'scheduled' } : s));

                        setNotifications(prev => [
                          `【智能化导入】解析方案成功！已将「${uploadedFileName || '企划底案.docx'}」的 ${localParsedPreview.length} 项爆款发售绑定日历！`,
                          ...prev
                        ]);
                        setIsSchedModalOpen(false);
                        setLocalParsedPreview([]);
                        setPlanDraftText("");
                        setUploadedFileName("");
                      }}
                      disabled={localParsedPreview.length === 0}
                      className="px-5 py-2 bg-black dark:bg-zinc-100 dark:text-black hover:opacity-90 disabled:opacity-45 text-white font-black italic uppercase rounded-full transition cursor-pointer"
                    >
                      确认并应用智能排期
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

      {/* Target Modal: Persona detail display card Overlay */}
      {selectedPersonaDetail && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 text-left border border-gray-105 dark:border-neutral-800 text-xs text-zinc-600 dark:text-zinc-300">
            <div className="flex justify-between items-start pb-2 border-b border-gray-100 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${selectedPersonaDetail.avatarColor}`} />
                <h4 className="text-sm font-black italic uppercase text-[#111] dark:text-white leading-none">
                  人势特质解读：{selectedPersonaDetail.name}
                </h4>
              </div>
              <button 
                onClick={() => setSelectedPersonaDetail(null)} 
                className="text-gray-400 hover:text-black dark:text-gray-300 transition p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] leading-relaxed font-normal">
              {selectedPersonaDetail.target}
            </p>

            {/* Matching factors details */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-gray-50 dark:bg-zinc-800/80 p-3 rounded-2xl border border-gray-100 dark:border-neutral-800">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block mb-1">偏好色系</span>
                <div className="flex flex-wrap gap-1">
                  {selectedPersonaDetail.colorPrefs.map(c => (
                    <span key={c} className="text-[9.5px] bg-white dark:bg-zinc-900 border border-gray-200.5 px-2 py-0.5 rounded font-bold">{c}</span>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-zinc-800/80 p-3 rounded-2xl border border-gray-100 dark:border-neutral-800">
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block mb-1">主打品类</span>
                <div className="flex flex-wrap gap-1">
                  {selectedPersonaDetail.categoryPrefs.map(cat => (
                    <span key={cat} className="text-[9.5px] bg-white dark:bg-zinc-900 border border-gray-200.5 px-2 py-0.5 rounded font-bold text-zinc-600 dark:text-zinc-300">{cat}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">历史月份关注折线图</span>
              <div className="flex justify-between items-end h-16 bg-gray-50 dark:bg-zinc-850 p-2 rounded-xl">
                {selectedPersonaDetail.heatHistory.map((pt, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center">
                    <div 
                      style={{ height: `${pt.value * 0.5}px` }}
                      className="w-2.5 bg-[#FF6B35] rounded-t-sm"
                    />
                    <span className="text-[8px] text-gray-400 mt-1 scale-90">{pt.month}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 text-right">
              <button 
                onClick={() => {
                  if (!activePersonas.includes(selectedPersonaDetail.id)) {
                    handleTargetPersonaToggle(selectedPersonaDetail.id);
                  }
                  setSelectedPersonaDetail(null);
                }}
                className="bg-black dark:bg-zinc-800 hover:opacity-90 text-white font-black italic uppercase text-[10px] tracking-wider px-5 py-2 rounded-full cursor-pointer"
              >
                锁定为主打定向客户
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Summary Bar (底部已选汇总栏) */}
      {activeTab === 'persona' && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-gray-150 dark:border-neutral-800 px-6 py-4 shadow-2xl flex items-center justify-between">
          <div className="max-w-[1400px] w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Counting info */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-left">
                <p className="text-[9px] text-[#FF6B35] font-extrabold uppercase tracking-widest leading-none">CONSUMER COHORTS</p>
                <div className="text-sm font-black italic uppercase text-[#111] dark:text-white mt-1">
                  已选 <span className="text-[#FF6B35] font-black">{recommendedPersonaIds.filter(id => activePersonas.includes(id)).length}</span> 主力 + <span className="text-emerald-500 font-black">{activePersonas.filter(id => !recommendedPersonaIds.includes(id)).length}</span> 辅助人设
                </div>
              </div>
            </div>

            {/* Avatars listing representing selected items */}
            <div className="flex items-center gap-2 overflow-x-auto max-w-md scrollbar-none py-1">
              {INITIAL_PERSONAS.filter(p => activePersonas.includes(p.id)).slice(0, 6).map(p => {
                const isRec = recommendedPersonaIds.includes(p.id);
                return (
                  <div 
                    key={p.id}
                    onClick={() => handleLocatePersona(p.id)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-black cursor-pointer border-2 transition-all relative group hover:scale-110 active:scale-95 shrink-0 ${p.avatarColor} ${
                      isRec ? 'border-black dark:border-white' : 'border-emerald-500'
                    }`}
                    title={`点击定位 ${p.name}`}
                  >
                    {p.name.charAt(0)}
                    
                    {/* Tiny tooltip indicator */}
                    <span className="absolute bottom-full mb-1 left-1/2 transform -translate-x-1/2 bg-black dark:bg-zinc-800 text-white text-[8px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap shadow-md pointer-events-none z-50">
                      {p.name} ({isRec ? '主力' : '辅助'})
                    </span>
                  </div>
                );
              })}
              {activePersonas.length > 6 && (
                <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 flex items-center justify-center text-[10px] font-extrabold border border-dashed border-gray-300 dark:border-neutral-800">
                  +{activePersonas.length - 6}
                </div>
              )}
            </div>

            {/* Action CTA */}
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  setActiveTab('selection');
                  setNotifications(prev => [
                    `💡 [企划策略调整] 选定主力人设已全量同步，AI选品货盘和潮流推荐雷达已实时重构。`,
                    ...prev
                  ]);
                }}
                className="px-6 py-2.5 bg-[#FF6B35] hover:bg-orange-600 text-white font-black italic uppercase text-xs rounded-full cursor-pointer leading-none transition shadow-md"
              >
                {activePersonas.filter(id => !recommendedPersonaIds.includes(id)).length === 0 ? '仅使用主力人设' : '确认选择'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Corporate Editorial footer section */}
      <footer className="mt-16 py-8 border-t border-gray-200 dark:border-neutral-800/80 bg-white dark:bg-zinc-950 text-center text-xs text-gray-400">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold uppercase italic text-black dark:text-white">NIKE DIGITAL INTEGRATIONS</span>
            <span className="text-[10px] font-normal tracking-wide">© 2026 GC Digital Ops Core Panel. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex gap-4 font-bold uppercase text-[10px]">
            <a href="#" className="hover:text-black dark:hover:text-white">使用条例</a>
            <span>•</span>
            <a href="#" className="hover:text-black dark:hover:text-white">高敏信息脱敏指引</a>
            <span>•</span>
            <a href="#" className="hover:text-black dark:hover:text-white">耐克大联盟数据中枢</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

// Utility Mapping Lookup functions for style bindings
function pName(id: string): string {
  const found = INITIAL_PERSONAS.find(p => p.id === id);
  return found ? found.name : id;
}

function pAvatarColor(id: string): string {
  const found = INITIAL_PERSONAS.find(p => p.id === id);
  return found ? found.avatarColor : "bg-violet-500";
}
