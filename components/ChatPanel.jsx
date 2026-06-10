import React, { useState, useRef, useEffect } from 'react';
import WelcomeHome from './WelcomeHome';
import ChatMessageItem from './ChatMessageItem';
import IntelligenceDetailModal from './IntelligenceDetailModal';
import {
  INDUSTRY_LIST,
  INDUSTRY_QUERY_BUBBLES,
  INITIAL_MESSAGES,
  RECOMMENDED_PRODUCTS,
  HOT_BEARING_COMPARE_PRODUCTS
} from './ChatPanel.constants';
import {
  buildIndustryReport,
  getQuickQueryTarget,
  getGeneralInputActionCards,
  getCompareCardTitle,
  getCompareFinalProducts
} from './ChatPanel.helpers';

function ChatPanel({ onActionClick, activeAction, compareResult, purchaseGuideSignal, newChatSignal, industryInsightSignal, isLeftCollapsed, setIsLeftCollapsed, intelligenceContext, clearIntelligenceContext }) {
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showIntelligenceModal, setShowIntelligenceModal] = useState(false);
  const [isWelcomeHomeVisible, setIsWelcomeHomeVisible] = useState(true);
  const addMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (addMenuRef.current && !addMenuRef.current.contains(e.target)) {
        setShowAddMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const [isSmartSearchHovered, setIsSmartSearchHovered] = useState(false);
  const [isBizQueryHovered, setIsBizQueryHovered] = useState(false);
  const [isOrderQueryHovered, setIsOrderQueryHovered] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isRecordingMode, setIsRecordingMode] = useState(false);
  const [isCompareGuideActive, setIsCompareGuideActive] = useState(false);
  const [isQuickQueryGuideActive, setIsQuickQueryGuideActive] = useState(false);
  const [isIndustryMode, setIsIndustryMode] = useState(false);
  const [showIndustriesPicker, setShowIndustriesPicker] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const lastIndustrySignalRef = useRef(null);

  const lastIntelligenceRef = useRef(null);

  const resetIndustryMode = () => {
    setIsIndustryMode(false);
    setShowIndustriesPicker(false);
  };

  const handleNewChat = () => {
    setIsWelcomeHomeVisible(false);
    setMessages([
      {
        id: Date.now(),
        role: 'assistant',
        content: '您好，我是工小采。请问今天需要什么帮助？您可以直接描述需求，或者通过下方快捷操作唤起对应面板。'
      }
    ]);
    setInputValue('');
    setIsCompareGuideActive(false);
    setIsQuickQueryGuideActive(false);
    resetIndustryMode();
    if (clearIntelligenceContext) clearIntelligenceContext();
    if (onActionClick) {
      onActionClick('index', {});
    }
  };

  useEffect(() => {
    if (newChatSignal) {
      handleNewChat();
    }
  }, [newChatSignal]);

  useEffect(() => {
    if (!intelligenceContext || lastIntelligenceRef.current === intelligenceContext.title) return;
    lastIntelligenceRef.current = intelligenceContext.title;
    setIsWelcomeHomeVisible(false);
    setIsCompareGuideActive(false);
    setIsQuickQueryGuideActive(false);
    resetIndustryMode();
    setMessages([
      {
        id: `intell-welcome-1-${Date.now()}`,
        role: 'assistant',
        content: '您好，我是工小采。请问今天需要什么帮助？您可以直接描述需求，或者通过下方快捷操作唤起对应面板。'
      },
      {
        id: `intell-welcome-2-${Date.now()}`,
        role: 'assistant',
        content: '已关联当前情报，您可以直接就该情报涉及的采购影响、关联品类、落地动作等向我提问，我会优先结合该情报场景为您输出采购建议。'
      }
    ]);
    setInputValue('');
  }, [intelligenceContext]);

  useEffect(() => {
    if (!industryInsightSignal || lastIndustrySignalRef.current === industryInsightSignal) return;
    lastIndustrySignalRef.current = industryInsightSignal;
    setIsWelcomeHomeVisible(false);
    setIsIndustryMode(true);
    setShowIndustriesPicker(false);
    setIsCompareGuideActive(false);
    setIsQuickQueryGuideActive(false);
    setInputValue('');
    setMessages([
      {
        id: `industry-welcome-${industryInsightSignal}`,
        role: 'assistant',
        content: '您好，请问您想了解哪些数据趋势或行业指标？您可以直接描述您的问题~',
        industryQueryBubbles: INDUSTRY_QUERY_BUBBLES
      }
    ]);
  }, [industryInsightSignal]);

  const handleSendIndustryQuery = (text) => {
    if (!text || !text.trim()) return;
    const queryText = text.trim();
    setInputValue('');
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: queryText }]);
    setTimeout(() => {
      const report = buildIndustryReport(queryText, selectedIndustry);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'assistant',
        industryReport: report
      }]);
    }, 500);
  };

  const handleStartQuickQueryGuide = () => {
    setIsWelcomeHomeVisible(false);
    const guideId = Date.now();
    setMessages([
      {
        id: `quick-query-guide-${guideId}`,
        role: 'assistant',
        content: '请问您想要查询什么？PS：我的能力可多啦，订单、物流、发票、售后等相关信息都能查~'
      }
    ]);
    setInputValue('');
    setIsQuickQueryGuideActive(true);
    setIsCompareGuideActive(false);
    resetIndustryMode();
  };

  const handleStartCompareGuide = () => {
    setIsWelcomeHomeVisible(false);
    const guideId = Date.now();
    setMessages([
      {
        id: `compare-guide-${guideId}`,
        role: 'assistant',
        content: '请问您想要对比什么商品？您可以直接告诉我，我会为您推荐~'
      }
    ]);
    setInputValue('');
    setIsCompareGuideActive(true);
    setIsQuickQueryGuideActive(false);
    resetIndustryMode();
    lastCompareProductsRef.current = [];
  };

  const [isRecording, setIsRecording] = useState(false);
  const [recordDuration, setRecordDuration] = useState(0);
  const recordTimerRef = useRef(null);
  const lastCompareResultRef = useRef(null);
  const lastPurchaseGuideRef = useRef(null);
  const lastCompareProductsRef = useRef([]);

  useEffect(() => {
    if (!purchaseGuideSignal || lastPurchaseGuideRef.current === purchaseGuideSignal) return;
    lastPurchaseGuideRef.current = purchaseGuideSignal;
    setIsWelcomeHomeVisible(false);
    setMessages([
      { id: `purchase-guide-${purchaseGuideSignal}`, role: 'assistant', content: '请问您想要购买什么商品？您可以直接告诉我，我会为您推荐~' }
    ]);
    setInputValue('');
    setIsCompareGuideActive(false);
    setIsQuickQueryGuideActive(false);
    resetIndustryMode();
  }, [purchaseGuideSignal]);

  useEffect(() => {
    if (!compareResult || lastCompareResultRef.current === compareResult.id) return;
    lastCompareResultRef.current = compareResult.id;
    const allProducts = compareResult.products || [];
    lastCompareProductsRef.current = allProducts;
    const hasOriginalProduct = compareResult.hasOriginal !== false;
    const originalProduct = hasOriginalProduct ? allProducts[0] : null;
    const selectedProducts = hasOriginalProduct ? allProducts.slice(1) : allProducts;
    const selectedNames = selectedProducts.map(item => `${item.brand} ${item.model}`).join('、');
    const lowest = allProducts.reduce((prev, current) => (Number(current.price.replace('¥', '')) < Number(prev.price.replace('¥', '')) ? current : prev), allProducts[0]);
    const isOriginalLowest = originalProduct && lowest.id === originalProduct.id;
    const conclusion = hasOriginalProduct
      ? (selectedProducts.length === 1
        ? `已完成 ${allProducts.length} 个商品的对比分析（包含 1 个原始商品和 1 个选定对比对象）。\n原始商品：${originalProduct.brand} ${originalProduct.model}\n对比对象：${selectedNames}\n\n【对比结论】：在这 2 款商品中，${lowest.brand} ${lowest.model} 价格最低，为 ${lowest.price}。${isOriginalLowest ? '原始商品在价格与交付上仍有优势，可优先下单；' : '推荐对比对象更具价格优势，建议作为首选或备选方案；'}最终请结合库存和售后条款综合确认。`
        : `已完成 ${allProducts.length} 个商品的对比分析（包含 1 个原始商品和 2 个选定对比对象）。\n原始商品：${originalProduct.brand} ${originalProduct.model}\n对比对象：${selectedNames}\n\n【对比结论】：在这 3 款商品中，${lowest.brand} ${lowest.model} 价格最低，为 ${lowest.price}。综合建议保留原始商品作为参照主方案，同时将推荐的低价或同档品牌对象作为强力备选，结合实际交期和库存进行最终采购决策。`)
      : `已完成 ${allProducts.length} 个候选商品的横向对比分析。\n本次由快捷入口发起，暂无原始商品参照，已直接对所选商品进行价格、履约和店铺能力对比。\n对比对象：${selectedNames}\n\n【对比结论】：在这 ${allProducts.length} 款商品中，${lowest.brand} ${lowest.model} 当前价格最低，为 ${lowest.price}。建议优先结合实际交期、授权资质和售后条款确认最终采购商品。`;
    setMessages(prev => [
      ...prev,
      { id: `${compareResult.id}-user`, role: 'user', content: hasOriginalProduct ? `开始对比：原始商品 ${originalProduct.brand} ${originalProduct.model}；对比对象 ${selectedNames}` : `开始对比：${selectedNames}` },
      { id: `${compareResult.id}-assistant`, role: 'assistant', content: `${conclusion}` }
    ]);
  }, [compareResult]);

  const startRecording = () => {
    setIsRecording(true);
    setRecordDuration(0);
    recordTimerRef.current = setInterval(() => {
      setRecordDuration(prev => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    if (isRecording) {
      if (isWelcomeHomeVisible) setIsWelcomeHomeVisible(false);
      setIsRecording(false);
      clearInterval(recordTimerRef.current);
      // 模拟发送语音
      setMessages(prev => (isWelcomeHomeVisible ? [{ id: Date.now(), role: 'user', content: `[语音消息 ${recordDuration}s]` }] : [...prev, { id: Date.now(), role: 'user', content: `[语音消息 ${recordDuration}s]` }]));
      setRecordDuration(0);
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          id: Date.now(), 
          role: 'assistant', 
          content: '我已收到您的语音，正在为您处理中。' 
        }]);
      }, 1000);
    }
  };

  useEffect(() => {
    return () => {
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
    };
  }, []);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    if (isIndustryMode) {
      handleSendIndustryQuery(inputValue);
      return;
    }
    const currentInput = inputValue;
    const activeMessages = isWelcomeHomeVisible ? [] : messages;
    if (isWelcomeHomeVisible) setIsWelcomeHomeVisible(false);
    setMessages(prev => (isWelcomeHomeVisible ? [{ id: Date.now(), role: 'user', content: currentInput }] : [...prev, { id: Date.now(), role: 'user', content: currentInput }]));
    setInputValue('');
    setTimeout(() => {
      const isPurchaseChat = activeMessages.length === 1 && activeMessages[0]?.id?.toString().includes('purchase-guide');
      const isCompareGuideChat = isCompareGuideActive || (activeMessages.length === 1 && activeMessages[0]?.id?.toString().includes('compare-guide'));
      const isQuickQueryGuideChat = isQuickQueryGuideActive || (activeMessages.length === 1 && activeMessages[0]?.id?.toString().includes('quick-query-guide'));
      const wantsMultiSku = currentInput.includes('多个') || currentInput.includes('一批') || currentInput.includes('清单') || currentInput.includes('批量');
      const isCompareConfirm = lastCompareProductsRef.current.length > 0 && (currentInput.includes('按你推荐') || currentInput.includes('推荐的来') || currentInput.includes('按推荐') || currentInput.includes('就这个') || currentInput.includes('选') || lastCompareProductsRef.current.some(item => currentInput.includes(item.brand) || currentInput.includes(item.model) || currentInput.includes(item.name)));
      if (isCompareConfirm) {
        const finalProducts = getCompareFinalProducts(currentInput, lastCompareProductsRef.current);
        setMessages(prev => [...prev, { id: Date.now(), role: 'assistant', content: '好的，已为您更新商品信息，请您点击下方卡片查看确认。', productCards: finalProducts, finalCompareCards: true }]);
        return;
      }
      if (isQuickQueryGuideChat) {
        const target = getQuickQueryTarget(currentInput);
        const orderId = target.params.orderId;
        setIsQuickQueryGuideActive(false);
        setMessages(prev => [...prev, {
          id: Date.now(),
          role: 'assistant',
          content: orderId ? `好的，已识别到单号 ${orderId}，即将为您进入${target.label}并展示筛选后的查询结果。` : `好的，即将为您进入${target.label}，展示全部历史列表。`
        }]);
        setTimeout(() => onActionClick(target.key, target.params), 300);
        return;
      }
      if (isCompareGuideChat) {
        setIsCompareGuideActive(false);
        setMessages(prev => [...prev, {
          id: Date.now(),
          role: 'assistant',
          content: '可以，我已基于您的描述锁定同品类候选商品。由于当前没有原始商品参照，请点击下方入口进入比价分屏选择 2-3 个商品进行横向对比：',
          actionCards: [
            {
              title: getCompareCardTitle(currentInput),
              icon: 'fa-balance-scale',
              desc: 'Top10 同品不同品牌推荐，支持选择 2-3 个商品对比',
              buttonText: '同品PK',
              actionKey: 'priceCompare',
              actionParams: { compareMode: 'noOriginal' }
            }
          ]
        }]);
        return;
      }
      if (isPurchaseChat) {
        const products = wantsMultiSku ? RECOMMENDED_PRODUCTS : [RECOMMENDED_PRODUCTS[0]];
        setMessages(prev => [...prev, { id: Date.now(), role: 'assistant', content: wantsMultiSku ? '我已补齐商品名称、型号、品牌和需求数量等必要字段，并为您推荐以下适合合并下单的工业品：' : '我已补齐商品名称、型号、品牌和需求数量等必要字段，为您推荐当前最合适的商品：', productCards: products, compareBubble: true }]);
        return;
      }
      const generalResponse = getGeneralInputActionCards(currentInput);
      if (generalResponse) {
        setMessages(prev => [...prev, { id: Date.now(), role: 'assistant', content: generalResponse.content, actionCards: generalResponse.cards }]);
        return;
      }
      setMessages(prev => [...prev, { id: Date.now(), role: 'assistant', content: '我已收到您的需求，正在为您处理中。您也可以输入“物流、订单、发票、售后、找货”等关键词，我会为您推荐对应功能入口。' }]);
    }, 1000);
  };

  const quickActions = [
    { key: 'industry', label: '行业洞察', icon: 'fa-chart-pie' },
    { key: 'smartSearch', label: '智能找货', icon: 'fa-layer-group' },
    { key: 'bizQuery', label: '资质查询', icon: 'fa-certificate' },
    { key: 'placeOrder', label: '采购下单', icon: 'fa-shopping-cart' },
    { key: 'orderQuery', label: '订单管理', icon: 'fa-box' }
  ];

  const handleActionToggle = (key, params) => {
    if (key !== 'industry') {
      resetIndustryMode();
    }
    if (activeAction === key) {
      onActionClick('index', {}); // 再次点击关闭面板
    } else {
      onActionClick(key, params);
    }
  };

  const handleGoOrder = (products) => {
    resetIndustryMode();
    onActionClick('placeOrder', { products, source: 'chatRecommend' });
  };

  const handleOpenBizQueryFullScreen = () => {
    setIsWelcomeHomeVisible(false);
    resetIndustryMode();
    onActionClick('bizQuery', {}, { source: 'bottomShortcut', fullScreen: true });
  };

  const handleOpenMaterialParseFullScreen = () => {
    setIsWelcomeHomeVisible(false);
    resetIndustryMode();
    onActionClick('materialParse', {}, { source: 'bottomShortcut', fullScreen: true });
  };

  const handleOpenIndustryFullScreen = () => {
    onActionClick('industry', {}, { source: 'bottomShortcut' });
  };

  const handleStartWelcomeExperience = () => {
    const guideId = Date.now();
    setIsWelcomeHomeVisible(false);
    setInputValue('');
    setMessages([
      {
        id: `welcome-assistant-${guideId}`,
        role: 'assistant',
        content: '您好，我是工小采。请问今天需要什么帮助？您可以直接描述需求，或者通过下方快捷操作唤起对应面板。'
      }
    ]);
  };

  const handleGuideQuery = (queryText, options = {}) => {
    const guideId = Date.now();
    setIsWelcomeHomeVisible(false);
    setInputValue('');
    setIsCompareGuideActive(false);
    setIsQuickQueryGuideActive(false);
    if (options.isIndustry) {
      setIsIndustryMode(true);
      setShowIndustriesPicker(false);
      setMessages([
        { id: `industry-guide-user-${guideId}`, role: 'user', content: queryText }
      ]);
      setTimeout(() => {
        const report = buildIndustryReport(queryText, selectedIndustry);
        setMessages(prev => [...prev, {
          id: `industry-guide-assistant-${guideId}`,
          role: 'assistant',
          industryReport: report
        }]);
      }, 500);
      return;
    }
    resetIndustryMode();
    setMessages([{ id: `guide-user-${guideId}`, role: 'user', content: queryText }]);
    setTimeout(() => {
      if (queryText.includes('价格趋势')) {
        setMessages(prev => [...prev, {
          id: `guide-assistant-${guideId}`,
          role: 'assistant',
          content: '已收到您的行业洞察需求。轴承行业价格趋势洞察能力正在开发中，后续将支持按品类、品牌、规格和采购周期输出价格走势与采购建议。'
        }]);
        return;
      }
      if (queryText.includes('对比') && queryText.includes('轴承')) {
        setMessages(prev => [...prev, {
          id: `guide-assistant-${guideId}`,
          role: 'assistant',
          content: '可以，我已为您筛选京东热销轴承的同品候选商品，下面直接展示商品名称、品牌、规格参数和价格，您也可以继续进入同品 PK 分屏做更完整对比：',
          compareCards: HOT_BEARING_COMPARE_PRODUCTS
        }]);
        return;
      }
      setMessages(prev => [...prev, {
        id: `guide-assistant-${guideId}`,
        role: 'assistant',
        content: '已识别到您要采购 50 副劳保手套，我已补齐商品名称、品牌、规格和数量，并为您推荐可直接下单的商品：',
        productCards: [
          { id: 'glove-1', skuId: '10007885621', name: '霍尼韦尔 Honeywell 防滑耐磨劳保手套', shopName: '霍尼韦尔个人防护京东自营专区', brand: '霍尼韦尔', specs: '丁腈涂层 L 码 12 副/包', quantity: 50, price: 6.80, deliveryTime: '预计明天(06月03日)送达', returnPolicy: '支持 7 天质量退换', image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一副灰黑色工业劳保手套产品居中摆放在纯白背景上，手套表面有清晰的防滑涂层纹理和针织袖口细节，专业工业安全防护用品棚拍摄影风格，光线均匀柔和，背景干净，主体居中清晰，适合企业采购系统商品推荐卡片展示，没有文字没有水印?width=512&height=512' }
        ],
        compareBubble: true
      }]);
    }, 600);
  };

  return (
    <div className="flex flex-col h-full bg-[#FAFBFD] flex-1 min-w-0 transition-all duration-300" data-ai-alt="聊天面板" data-knowledge-citationId="kg://1777964534209843202/2055342445715042305/2055342445782151170/2#2055342445782151170_chunk_0_v20260516014005">
      <div className="p-[16px] border-b-[1px] border-gray-200/50 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10 shrink-0 shadow-[0_2px_10px_rgba(0,0,0,0.02)]" data-ai-alt="聊天头部">
        <div className="flex items-center gap-[12px]">
          <button 
            onClick={() => setIsLeftCollapsed(!isLeftCollapsed)}
            className="w-[28px] h-[28px] flex items-center justify-center rounded-[6px] hover:bg-[#EAEAEA] text-[#666666] transition-colors"
            data-ai-alt="切换侧边栏"
          >
            <i className="fas fa-columns text-[14px]"></i>
          </button>
          <button 
            onClick={handleNewChat}
            className="w-[28px] h-[28px] flex items-center justify-center rounded-[6px] hover:bg-[#EAEAEA] text-[#666666] transition-colors"
            data-ai-alt="新建对话"
          >
            <i className="far fa-edit text-[14px]"></i>
          </button>
          <div className="w-[28px] h-[28px] bg-[#E2231A] rounded-[4px] flex items-center justify-center text-white font-bold text-[11px] ml-[8px]" data-ai-alt="京东标志">JDI</div>
          <h2 className="text-[16px] font-bold" data-path-hash="38b403">{isIndustryMode ? '行业洞察' : '智能采购需求'}</h2>
        </div>
        <div className="flex items-center gap-[12px]">
          <span className="text-[12px] text-[#999999]">张***经理</span>
          <img src="https://l-api.jd.com/relay-aigc/design/image/prompt/A_professional_avatar_of_a_business_man_in_a_grey_suit_minimalist_background?width=512&height=512" alt="头像" className="w-[28px] h-[28px] rounded-full object-cover" />
        </div>
      </div>
      
      <div className="flex-1 p-[24px] overflow-y-auto flex flex-col gap-[20px]" data-ai-alt="消息流">
        {intelligenceContext && (
          <div className="bg-[#FFF4F3] border-[1px] border-[#FFE2DE] rounded-[8px] p-[16px] shrink-0 flex items-center justify-between shadow-sm" data-ai-alt="情报上下文卡片">
            <div className="flex items-center gap-[12px] min-w-0">
              <div className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center text-[#E2231A] shrink-0">
                <i className="fas fa-bullhorn"></i>
              </div>
              <div className="flex flex-col min-w-0 gap-[4px]">
                <div className="flex items-center gap-[8px]">
                  <span className="inline-flex items-center justify-center px-[6px] h-[18px] rounded-[4px] text-[10px] font-bold shrink-0 leading-none bg-[#FFEEE9] text-[#FF4D2E]" data-ai-alt="标签">{intelligenceContext.type}</span>
                  <h4 className="text-[14px] font-bold text-[#333333] truncate" data-ai-alt="标题">{intelligenceContext.title}</h4>
                </div>
                <div className="flex items-center gap-[12px] text-[12px] text-[#999999]">
                  <span>行业：{intelligenceContext.industry}</span>
                  <span className="flex items-center gap-[4px] text-[#E2231A]"><i className="fas fa-fire"></i>{intelligenceContext.heat}</span>
                </div>
              </div>
            </div>
            <button onClick={() => setShowIntelligenceModal(true)} className="text-[13px] text-[#E2231A] font-medium shrink-0 ml-[16px] hover:opacity-80 transition-opacity">
              查看详情 <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        )}
        {isWelcomeHomeVisible ? (
          <WelcomeHome onStartExperience={handleStartWelcomeExperience} onGuideQuery={handleGuideQuery} />
        ) : messages.map(msg => (
          <ChatMessageItem
            key={msg.id}
            msg={msg}
            handleActionToggle={handleActionToggle}
            handleGoOrder={handleGoOrder}
            handleSendIndustryQuery={handleSendIndustryQuery}
          />
        ))}
      </div>

      {showIntelligenceModal && intelligenceContext && (
        <IntelligenceDetailModal
          data={intelligenceContext}
          onClose={() => setShowIntelligenceModal(false)}
          hideAskAI={true}
        />
      )}

      {isIndustryMode && !isRecordingMode && (
        <div className="px-[20px] pt-[12px] pb-[4px] shrink-0 relative z-20" data-ai-alt="行业选择区外层">
          <div className="relative inline-block" data-ai-alt="行业选择区">
            <button
              onClick={() => setShowIndustriesPicker(!showIndustriesPicker)}
              className={`inline-flex items-center gap-[6px] px-[14px] py-[7px] rounded-full text-[13px] transition-colors shadow-sm ${selectedIndustry ? 'bg-[#0066FF] text-white border-[1px] border-[#0066FF]' : 'bg-white text-[#333333] border-[1px] border-gray-200 hover:bg-[#FAFAFA] hover:border-[#D8D9DC]'}`}
              data-ai-alt="选择所属行业"
            >
              <i className="fas fa-industry w-[14px] h-[14px] flex items-center justify-center text-[12px]" data-ai-alt="行业图标"></i>
              {selectedIndustry ? `已选：${selectedIndustry}` : '选择所属行业'}
            </button>
            {showIndustriesPicker && (
              <div className="absolute bottom-[110%] left-0 w-[420px] bg-white border-[1px] border-gray-200 rounded-[10px] shadow-[0_4px_16px_rgba(0,0,0,0.1)] p-[14px] z-50" data-ai-alt="行业选择面板">
                <div className="flex items-center justify-between mb-[10px]" data-ai-alt="面板头部">
                  <span className="text-[13px] font-bold text-[#333333]" data-ai-alt="面板标题">行业选择</span>
                  <button
                    onClick={() => { setSelectedIndustry(''); setShowIndustriesPicker(false); }}
                    className="text-[12px] text-[#0066FF] hover:underline"
                    data-ai-alt="恢复全行业"
                  >
                    恢复全行业
                  </button>
                </div>
                <div className="flex flex-wrap gap-[8px]" data-ai-list="true" data-ai-alt="行业按钮组">

                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="p-[20px] bg-white/90 backdrop-blur-xl border-t-[1px] border-white/50 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] flex flex-col shrink-0 relative z-20" data-ai-alt="底部操作与输入区">
        {isRecordingMode ? (
          <div className="flex flex-col items-center justify-center bg-[#F5F6F8] border-[1px] border-gray-200 rounded-[28px] px-[24px] py-[24px] shadow-inner transition-all duration-300">
            <div 
              className={`w-[80px] h-[80px] rounded-full flex items-center justify-center cursor-pointer select-none transition-all duration-300 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_4px_12px_rgba(0,0,0,0.05)] border-[1px] ${isRecording ? 'bg-gradient-to-b from-[#FFF0F0] to-[#FFE4E4] border-[#FFB8B8] shadow-[inset_0_4px_8px_rgba(0,0,0,0.05),0_0_20px_rgba(226,35,26,0.2)] scale-95' : 'bg-gradient-to-b from-white to-[#F9F9F9] border-gray-200 hover:shadow-[inset_0_2px_4px_rgba(255,255,255,1),0_6px_16px_rgba(0,0,0,0.08)]'}`}
              onMouseDown={startRecording}
              onMouseUp={stopRecording}
              onMouseLeave={stopRecording}
              onTouchStart={startRecording}
              onTouchEnd={stopRecording}
              data-ai-alt="按住说话大按钮"
            >
              <i className={`fas fa-microphone text-[32px] ${isRecording ? 'text-[#E2231A]' : 'text-[#666666]'}`}></i>
            </div>
            <div className="mt-[16px] text-[14px] text-[#666666] font-medium">
              {isRecording ? `松开发送 (${recordDuration}s)` : '按住 说话'}
            </div>
            <button 
              onClick={() => setIsRecordingMode(false)}
              className="absolute right-[32px] bottom-[32px] w-[36px] h-[36px] bg-white border border-gray-200 hover:bg-[#F5F6F8] text-[#999999] rounded-full flex justify-center items-center transition-colors shadow-sm"
              data-ai-alt="切换键盘输入"
            >
              <i className="fas fa-keyboard text-[15px]"></i>
            </button>
          </div>
        ) : (
          <>
          <div className="flex flex-col bg-white border-[1px] border-gray-200 rounded-[28px] px-[24px] py-[16px] shadow-sm transition-all duration-300 focus-within:shadow-md focus-within:border-gray-300" data-ai-alt="极简输入区">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="发消息..."
              className="w-full bg-transparent outline-none border-none focus:ring-0 text-[15px] text-[#333333] placeholder-[#B0B0B0] mb-[12px]"
              data-ai-alt="极简输入区"
            />
            <div className="flex items-center justify-between" data-ai-alt="输入框工具栏">
              <div className="flex items-center flex-wrap gap-[16px] text-[14px] text-[#333333]">
                <div className="relative" ref={addMenuRef}>
                  <button 
                    className="flex items-center justify-center hover:opacity-70 transition-opacity" 
                    data-ai-alt="添加"
                    onClick={() => setShowAddMenu(!showAddMenu)}
                  >
                    <i className="fas fa-plus text-[18px]"></i>
                  </button>
                  {showAddMenu && (
                    <div className="absolute bottom-[150%] left-[-10px] bg-white border border-gray-100 shadow-[0_4px_16px_rgba(0,0,0,0.1)] rounded-[8px] py-[8px] w-[160px] z-50 flex flex-col">
                      <button className="flex items-center gap-[8px] px-[16px] py-[10px] hover:bg-[#F5F6F8] text-[13px] text-[#333333] transition-colors text-left">
                        <i className="far fa-image w-[16px] text-center text-[#666666]"></i> 上传文件或图片
                      </button>
                      <button className="flex items-center gap-[8px] px-[16px] py-[10px] hover:bg-[#F5F6F8] text-[13px] text-[#333333] transition-colors text-left">
                        <i className="fas fa-camera w-[16px] text-center text-[#666666]"></i> 拍照上传
                      </button>
                      <button className="flex items-center gap-[8px] px-[16px] py-[10px] hover:bg-[#F5F6F8] text-[13px] text-[#333333] transition-colors text-left">
                        <i className="fas fa-cloud w-[16px] text-center text-[#666666]"></i> 选择云盘文件
                      </button>
                    </div>
                  )}
                </div>
                <div className="w-[1px] h-[16px] bg-gray-200"></div>
                
                <button onClick={handleStartQuickQueryGuide} className="flex items-center gap-[4px] hover:text-[#E2231A] transition-colors" data-ai-alt="快速查询">
                  <i className="fas fa-bolt w-[14px] h-[14px] flex items-center justify-center" data-ai-alt="查询图标"></i> 快速查询
                </button>
                <button onClick={handleOpenMaterialParseFullScreen} data-action="go-materialParse" className="flex items-center gap-[6px] hover:text-[#E2231A] transition-colors" data-ai-alt="智能找货">
                  <i className="far fa-image w-[14px] h-[14px] flex items-center justify-center" data-ai-alt="找货图标"></i> 智能找货
                </button>
                <button onClick={handleOpenBizQueryFullScreen} data-action="go-bizQuery" className="flex items-center gap-[6px] hover:text-[#E2231A] transition-colors" data-ai-alt="资质查询">
                  <i className="fas fa-certificate w-[14px] h-[14px] flex items-center justify-center" data-ai-alt="资质图标"></i> 资质查询
                </button>
                <div className="relative group flex items-center">
                  <button onClick={handleOpenIndustryFullScreen} data-action="go-industry" className="flex items-center gap-[6px] hover:text-[#E2231A] transition-colors" data-ai-alt="深入研究">
                    <i className="fas fa-microscope w-[14px] h-[14px] flex items-center justify-center" data-ai-alt="研究图标"></i> 深入研究
                  </button>
                  <div className="absolute bottom-full left-[50%] translate-x-[-50%] mb-[8px] w-[200px] bg-white border border-[#EEEEEE] text-[#333333] text-[12px] leading-[18px] p-[8px] rounded-[6px] shadow-[0_4px_16px_rgba(0,0,0,0.1)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 delay-[200ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-y-0 translate-y-[8px] z-50 pointer-events-none" data-ai-alt="悬浮提示气泡">
                    聚合内部存量数据与全网行业资源，专项深度剖析、精准答疑。
                    <div className="absolute top-full left-[50%] translate-x-[-50%] border-[5px] border-transparent border-t-white"></div>
                    <div className="absolute top-full left-[50%] translate-x-[-50%] border-[6px] border-transparent border-t-[#EEEEEE] -z-10 -mt-[1px]"></div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center">
                {!inputValue.trim() ? (
                  <button 
                    onClick={() => setIsRecordingMode(true)}
                    className="w-[36px] h-[36px] bg-[#F5F6F8] hover:bg-[#EAEAEA] text-[#333333] rounded-full flex justify-center items-center transition-colors" 
                    data-ai-alt="语音输入"
                  >
                    <i className="fas fa-microphone text-[15px]"></i>
                  </button>
                ) : (
                  <button 
                    onClick={handleSend}
                    className="w-[36px] h-[36px] bg-[#333333] hover:bg-[#000000] text-white rounded-full flex justify-center items-center transition-all duration-300 shadow-md"
                    data-ai-alt="发送按钮"
                  >
                    <i className="fas fa-arrow-up text-[15px]"></i>
                  </button>
                )}
              </div>
            </div>
          </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ChatPanel;
