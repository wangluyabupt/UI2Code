import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import ChatPanel from './components/ChatPanel';
import HistorySidebar from './components/HistorySidebar';
import MaterialParse from './components/MaterialParse';
import MyPurchaseSidebar from './components/MyPurchaseSidebar';
import OrderManagement from './components/OrderManagement';
import LogisticsTrace from './components/LogisticsTrace';
import InvoiceManage from './components/InvoiceManage';
import ReturnAction from './components/ReturnAction';
import ReturnQuery from './components/ReturnQuery';
import BizQuery from './components/BizQuery';
import PurchaseOrder from './components/PurchaseOrder';
import AddressEdit from './components/AddressEdit';
import PriceCompare from './components/PriceCompare';
import IndustryHotSearch from './components/IndustryHotSearch';

// 简单的占位面板组件
function PlaceholderPanel({ title }) {
  return (
    <div className="flex-1 h-full bg-[#F5F6F8] p-[32px] flex flex-col items-center justify-center border-l-[1px] border-gray-200" data-ai-alt={`${title}面板`}>
      <i className="fas fa-tools text-[48px] text-[#D8D8D8] mb-[16px]"></i>
      <h3 className="text-[18px] font-bold text-[#666666]">{title}功能正在开发中</h3>
      <p className="text-[14px] text-[#999999] mt-[8px]">您可以通过AI对话直接描述相关需求</p>
    </div>
  );
}

function App() {
  const initialPageKey = window.__INITIAL_PAGE_KEY__ || 'index';
  const sideNavFullPages = ['smartSearch', 'materialParse', 'bizQuery', 'orderQuery', 'logisticsTrace', 'invoiceManage', 'returnAction', 'returnQuery', 'industryHotSearch'];
  const [currentPage, setCurrentPage] = useState(window.__INITIAL_PAGE_KEY__ || 'index');
  const [pageParams, setPageParams] = useState({});
  const [isRightCollapsed, setIsRightCollapsed] = useState(false);
  const [isLeftCollapsed, setIsLeftCollapsed] = useState(false);
  const [compareResult, setCompareResult] = useState(null);
  const [purchaseGuideSignal, setPurchaseGuideSignal] = useState(null);
  const [newChatSignal, setNewChatSignal] = useState(null);
  const [industryInsightSignal, setIndustryInsightSignal] = useState(null);
  const [intelligenceContext, setIntelligenceContext] = useState(null);
  const [pageHistory, setPageHistory] = useState([{ pageKey: initialPageKey, isFullScreen: initialPageKey !== 'index', params: {} }]);

  const handleGoBack = () => {
    setPageHistory(prev => {
      const newHistory = [...prev];
      if (newHistory.length > 1) {
        const closingEntry = newHistory.pop();
        const closingWasFullScreen = typeof closingEntry === 'string' ? false : !!closingEntry.isFullScreen;
        const prevEntry = newHistory[newHistory.length - 1];
        const prevPage = typeof prevEntry === 'string' ? prevEntry : prevEntry.pageKey;
        const nextPrevFullScreen = prevPage !== 'index' && closingWasFullScreen ? true : (typeof prevEntry === 'string' ? false : !!prevEntry.isFullScreen);
        setCurrentPage(prevPage);
        setPageParams(typeof prevEntry === 'string' ? {} : (prevEntry.params || {}));
        setIsFullScreen(nextPrevFullScreen);
        if (prevPage !== 'index' && closingWasFullScreen) {
          newHistory[newHistory.length - 1] = { pageKey: prevPage, isFullScreen: true, params: typeof prevEntry === 'string' ? {} : (prevEntry.params || {}) };
        }
        return newHistory;
      } else {
        setCurrentPage('index');
        setPageParams({});
        setIsFullScreen(false);
        return [{ pageKey: 'index', isFullScreen: false, params: {} }];
      }
    });
  };

  const handleNavigate = (pageKey, params = {}, options = {}) => {
    if (options.source === 'intelligence') {
      setIntelligenceContext(params.intelligenceContext);
      setCurrentPage('index');
      setPageParams({});
      setIsFullScreen(false);
      setPageHistory([{ pageKey: 'index', isFullScreen: false, params: {} }]);
      return;
    }
    if (pageKey === 'industry') {
      setIndustryInsightSignal(Date.now());
      setCurrentPage('index');
      setPageParams({});
      setIsFullScreen(false);
      setPageHistory([{ pageKey: 'index', isFullScreen: false, params: {} }]);
      return;
    }
    if (pageKey === 'newChat') {
      setIntelligenceContext(null);
      setNewChatSignal(Date.now());
      setCurrentPage('index');
      setPageParams({});
      setIsFullScreen(false);
      setPageHistory([{ pageKey: 'index', isFullScreen: false, params: {} }]);
      return;
    }
    if (pageKey === 'goBack') {
      handleGoBack();
      return;
    }
    if (pageKey === 'placeOrder' && !params.products) {
      setPurchaseGuideSignal(Date.now());
      setCurrentPage('index');
      setPageParams({});
      setIsFullScreen(false);
      setPageHistory([{ pageKey: 'index', isFullScreen: false, params: {} }]);
      return;
    }
    if (pageKey === currentPage && options.source !== 'sideNav') return;
    const shouldOpenFullScreen = options.fullScreen === true || (options.source === 'sideNav' && sideNavFullPages.includes(pageKey));
    const nextFullScreen = pageKey === 'index' ? false : (shouldOpenFullScreen ? true : isFullScreen);
    setCurrentPage(pageKey);
    setPageParams(params);
    setIsFullScreen(nextFullScreen);
    setPageHistory(prev => {
      if (pageKey === 'index') return [{ pageKey: 'index', isFullScreen: false, params: {} }];
      const nextEntry = { pageKey, isFullScreen: nextFullScreen, params };
      if (options.replace) return [...prev.slice(0, -1), nextEntry];
      if (shouldOpenFullScreen) return [{ pageKey: 'index', isFullScreen: false, params: {} }, nextEntry];
      const lastEntry = prev[prev.length - 1];
      const lastPageKey = typeof lastEntry === 'string' ? lastEntry : lastEntry.pageKey;
      if (lastPageKey === pageKey) return [...prev.slice(0, -1), nextEntry];
      return [...prev, nextEntry];
    });
  };
  const [rightWidth, setRightWidth] = useState(450);
  const [isFullScreen, setIsFullScreen] = useState(initialPageKey !== 'index');

  const handleStartCompare = (products, options = {}) => {
    setCompareResult({ id: Date.now(), products, hasOriginal: options.hasOriginal !== false });
    setIsFullScreen(false);
    setCurrentPage('index');
    setPageHistory([{ pageKey: 'index', isFullScreen: false, params: {} }]);
  };

  useEffect(() => {
    if (currentPage !== 'index') {
      setIsRightCollapsed(false);
    }
  }, [currentPage]);

  const startRightResize = (e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = rightWidth;

    const doDrag = (dragEvent) => {
      const newWidth = Math.max(300, Math.min(800, startWidth - (dragEvent.clientX - startX)));
      setRightWidth(newWidth);
    };

    const stopDrag = () => {
      document.removeEventListener('mousemove', doDrag);
      document.removeEventListener('mouseup', stopDrag);
    };

    document.addEventListener('mousemove', doDrag);
    document.addEventListener('mouseup', stopDrag);
  };

  useEffect(() => {
    const handlePageChange = () => {
      const pageKey = document.querySelector('[data-page-key]')?.getAttribute('data-page-key');
      if (pageKey && pageKey !== currentPage) {
        setCurrentPage(pageKey);
      }
    };
    handlePageChange();
  }, []);

  useEffect(() => {
    window.__setCurrentPage = (pageKey) => {
      if (pageKey) setCurrentPage(pageKey);
    };
    return () => { delete window.__setCurrentPage; };
  }, []);

  useEffect(() => {
    const rootEl = document.querySelector('[data-page-key]');
    if (!rootEl) return;
    const observer = new MutationObserver(() => {
      const newKey = rootEl.getAttribute('data-page-key');
      if (newKey) setCurrentPage(newKey);
    });
    observer.observe(rootEl, { attributes: true, attributeFilter: ['data-page-key'] });
    return () => observer.disconnect();
  }, []);

  const handleToggleFullScreen = () => {
    const nextFullScreen = !isFullScreen;
    setIsFullScreen(nextFullScreen);
    setPageHistory(prev => {
      const nextHistory = [...prev];
      const lastEntry = nextHistory[nextHistory.length - 1];
      const lastPageKey = typeof lastEntry === 'string' ? lastEntry : lastEntry.pageKey;
      if (lastPageKey !== currentPage) return nextHistory;
      nextHistory[nextHistory.length - 1] = { pageKey: currentPage, isFullScreen: nextFullScreen, params: pageParams };
      return nextHistory;
    });
  };

  const renderRightPanel = () => {
    switch (currentPage) {
      case 'smartSearch': return <PlaceholderPanel title="智能找货" />;
      case 'materialParse':
        return <MaterialParse onNavigate={handleNavigate} />;
      case 'bizQuery': return <BizQuery initialQuery={pageParams.query || ''} onNavigate={handleNavigate} />;
      case 'placeOrder': return <PurchaseOrder initialProducts={pageParams.products} initialAddress={pageParams.address} onNavigate={handleNavigate} />;
      case 'addressEdit': return <AddressEdit initialAddress={pageParams.address} products={pageParams.products} onNavigate={handleNavigate} />;
      case 'priceCompare': return <PriceCompare onStartCompare={handleStartCompare} compareMode={pageParams.compareMode || 'withOriginal'} />;
      case 'industryHotSearch': return <IndustryHotSearch isFullScreen={isFullScreen} onRefresh={() => {}} onToggleFullScreen={handleToggleFullScreen} onClose={handleGoBack} onNavigate={handleNavigate} />;
      case 'orderQuery': return <OrderManagement initialQuery={pageParams.orderId || ''} onNavigate={handleNavigate} />;
      case 'logisticsTrace': return <LogisticsTrace initialQuery={pageParams.orderId || ''} />;
      case 'invoiceManage': return <InvoiceManage initialQuery={pageParams.orderId || ''} />;
      case 'returnAction': return <ReturnAction initialQuery={pageParams.orderId || ''} onNavigate={handleNavigate} />;
      case 'returnQuery': return <ReturnQuery initialQuery={pageParams.orderId || ''} onNavigate={handleNavigate} isFullScreen={isFullScreen} />;
      default: return null;
    }
  };

  const getPanelTitle = () => {
    switch (currentPage) {
      case 'smartSearch': return '智能找货';
      case 'materialParse':
        return '智能找货';
      case 'bizQuery': return '资质查询';
      case 'placeOrder': return '采购下单';
      case 'addressEdit': return '修改地址';
      case 'priceCompare': return '同品PK';
      case 'industryHotSearch': return '情报速递';
      case 'orderQuery': return '订单管理';
      case 'logisticsTrace': return '物流跟踪';
      case 'invoiceManage': return '发票管理';
      case 'returnAction': return '退换货申请';
      case 'returnQuery': return '售后历史';
      default: return '';
    }
  };

  const isPanelOpen = currentPage !== 'index';

  return (
    <div className="w-full" data-page-key={currentPage}>
      <Layout>
        <div className="flex w-full h-full relative overflow-hidden">
          {/* 左侧历史会话边栏 */}
          <HistorySidebar onActionClick={handleNavigate} activeAction={currentPage} isLeftCollapsed={isLeftCollapsed} setIsLeftCollapsed={setIsLeftCollapsed} />

          <div style={{ display: isFullScreen ? 'none' : 'flex', flex: 1, minWidth: 0, height: '100%' }}>
            <ChatPanel onActionClick={handleNavigate} activeAction={currentPage} compareResult={compareResult} purchaseGuideSignal={purchaseGuideSignal} newChatSignal={newChatSignal} industryInsightSignal={industryInsightSignal} isLeftCollapsed={isLeftCollapsed} setIsLeftCollapsed={setIsLeftCollapsed} intelligenceContext={intelligenceContext} clearIntelligenceContext={() => setIntelligenceContext(null)} />
          </div>
          
          {/* 右侧滑动面板 */}
          <div 
            className={`h-full bg-white transition-all duration-300 ease-in-out shrink-0 flex flex-col relative ${isPanelOpen ? '' : 'hidden'} ${isFullScreen ? 'flex-1 w-full min-w-0' : ''}`}
            style={{ width: isFullScreen ? 'auto' : (isRightCollapsed ? '0px' : `${rightWidth}px`) }}
            data-ai-alt="右侧滑动面板区"
          >
            {!isRightCollapsed && isPanelOpen && (
              <div 
                className="absolute left-0 top-0 bottom-0 w-[4px] cursor-col-resize hover:bg-[#E2231A] z-20 transition-colors"
                onMouseDown={startRightResize}
              ></div>
            )}
            
            {isPanelOpen && (
              <button 
                onClick={() => setIsRightCollapsed(!isRightCollapsed)}
                className="absolute -left-[14px] top-[50%] translate-y-[-50%] w-[14px] h-[50px] bg-white border-[1px] border-gray-200 rounded-l-[6px] flex items-center justify-center text-[#999999] hover:text-[#E2231A] z-10 shadow-sm cursor-pointer"
                data-ai-alt="右侧折叠展开按钮"
              >
                <i className={`fas fa-chevron-${isRightCollapsed ? 'left' : 'right'} text-[10px]`}></i>
              </button>
            )}

            <div className="w-full h-full min-w-[300px] flex flex-col overflow-hidden border-l-[1px] border-gray-200">
              {isPanelOpen && currentPage !== 'industryHotSearch' && (
                <div className="flex justify-between items-center px-[24px] py-[16px] border-b-[1px] border-gray-100 bg-white shrink-0" data-ai-alt="面板头部">
                  <div className="flex items-center gap-[8px]">
                    {pageHistory.length > 2 && (
                      <button 
                        onClick={handleGoBack}
                        className="w-[28px] h-[28px] flex items-center justify-center rounded-full text-[#666666] hover:bg-[#F5F6F8] hover:text-[#E2231A] transition-colors"
                        data-ai-alt="返回上一页"
                        data-action="go-back"
                      >
                        <i className="fas fa-arrow-left text-[14px]"></i>
                      </button>
                    )}
                    <h3 className="text-[16px] font-bold text-[#333333] flex items-center gap-[8px]">
                      <span className="w-[4px] h-[14px] bg-[#E2231A] rounded-full"></span>
                      {getPanelTitle()}
                    </h3>
                  </div>
                  <div className="flex items-center gap-[12px]">
                    {(['orderQuery', 'logisticsTrace', 'invoiceManage', 'returnAction', 'returnQuery', 'bizQuery', 'materialParse', 'placeOrder', 'priceCompare', 'industryHotSearch'].includes(currentPage)) && (
                      <button 
                        className="w-[28px] h-[28px] flex items-center justify-center rounded-full text-[#999999] hover:bg-[#F5F6F8] hover:text-[#E2231A] transition-colors"
                        data-ai-alt="刷新面板"
                      >
                        <i className="fas fa-sync-alt text-[14px]"></i>
                      </button>
                    )}
                    {(['orderQuery', 'logisticsTrace', 'invoiceManage', 'returnAction', 'returnQuery', 'bizQuery', 'materialParse', 'placeOrder', 'addressEdit', 'industryHotSearch'].includes(currentPage)) && (
                      <button 
                        onClick={handleToggleFullScreen}
                        className="w-[28px] h-[28px] flex items-center justify-center rounded-full text-[#999999] hover:bg-[#F5F6F8] hover:text-[#E2231A] transition-colors"
                        data-ai-alt="全屏分屏切换"
                      >
                        <i className={`fas ${isFullScreen ? 'fa-compress-arrows-alt' : 'fa-expand-arrows-alt'} text-[14px]`}></i>
                      </button>
                    )}
                    <button 
                      onClick={handleGoBack}
                      className="w-[28px] h-[28px] flex items-center justify-center rounded-full text-[#999999] hover:bg-[#F5F6F8] hover:text-[#E2231A] transition-colors"
                      data-ai-alt="关闭面板按钮"
                    >
                      <i className="fas fa-times text-[16px]"></i>
                    </button>
                  </div>
                </div>
              )}
              <div className="flex-1 overflow-hidden relative">
                {renderRightPanel()}
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </div>
  );
}

export default App;
