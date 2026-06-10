import React, { useState } from 'react';

function HistorySidebar({ onActionClick, activeAction, isLeftCollapsed, setIsLeftCollapsed }) {
  const isOpen = !isLeftCollapsed;
  const setIsOpen = (val) => setIsLeftCollapsed(!val);
  const [width, setWidth] = useState(260);
  const [expandedKeys, setExpandedKeys] = useState(['smartSearch', 'orderQuery', 'industry']);

  const startResize = (e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = width;

    const doDrag = (dragEvent) => {
      const newWidth = Math.max(200, Math.min(500, startWidth + dragEvent.clientX - startX));
      setWidth(newWidth);
    };

    const stopDrag = () => {
      document.removeEventListener('mousemove', doDrag);
      document.removeEventListener('mouseup', stopDrag);
    };

    document.addEventListener('mousemove', doDrag);
    document.addEventListener('mouseup', stopDrag);
  };

  const historyList = [
    { id: 1, title: '关于深沟球轴承的询价', date: '今天 10:23', active: true },
    { id: 2, title: 'M12定制螺栓替代方案', date: '昨天 15:40', active: false },
    { id: 3, title: '交流接触器批量采购', date: '2026-05-28', active: false },
    { id: 4, title: '工厂二期维保物料清单', date: '2026-05-25', active: false },
  ];

  const quickActions = [
    { key: 'newChat', label: '新对话', icon: 'far fa-edit' },
    { 
      key: 'industry', label: '行业洞察', icon: 'fas fa-chart-pie',
      children: [
        { key: 'industryHotSearch', label: '情报速递' }
      ]
    },
    { key: 'materialParse', label: '智能找货', icon: 'fas fa-layer-group' },
    { key: 'placeOrder', label: '采购下单', icon: 'fas fa-shopping-cart' },
    { 
      key: 'orderQuery', label: '订单管理', icon: 'fas fa-box', 
      children: [
        { key: 'logisticsTrace', label: '物流跟踪' },
        { key: 'invoiceManage', label: '发票管理' },
        { key: 'returnQuery', label: '售后查询' }
      ] 
    }
  ];

  const toggleExpand = (e, key) => {
    e.stopPropagation();
    setExpandedKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const handleActionClick = (key) => {
    // 新对话按钮特殊处理：不跳转二级页面，只重置聊天面板
    if (key === 'newChat') {
      onActionClick && onActionClick('newChat', {}, { source: 'sideNav' });
      return;
    }
    if (key === 'placeOrder') {
      onActionClick && onActionClick('placeOrder', {}, { source: 'sideNav' });
      return;
    }
    if (activeAction === key) {
      onActionClick && onActionClick('index', {}, { source: 'sideNav' });
    } else {
      onActionClick && onActionClick(key, {}, { source: 'sideNav' });
    }
  };

  return (
    <div 
      className={`h-full bg-[#F7F7F9] flex flex-col shrink-0 transition-all duration-300 relative ${isOpen ? 'border-r-[1px] border-[#E8E8E8]' : 'w-0 border-r-0'}`} 
      style={{ width: isOpen ? `${width}px` : '0px' }}
      data-ai-alt="历史对话侧边栏"
    >
      {isOpen && (
        <div 
          className="absolute right-0 top-0 bottom-0 w-[4px] cursor-col-resize hover:bg-gray-300 z-20 transition-colors"
          onMouseDown={startResize}
        ></div>
      )}

      <div className="w-full h-full overflow-hidden flex flex-col">
        <div className="h-full flex flex-col overflow-hidden" style={{ width: `${width}px` }}>
          {/* 顶部个人信息与操作栏 */}
          <div className="p-[16px] flex items-center justify-between shrink-0" data-ai-alt="侧栏头部">
            <div className="flex items-center gap-[10px]">
              <img src="https://l-api.jd.com/relay-aigc/design/image/prompt/A_professional_avatar_of_a_business_man_in_a_grey_suit_minimalist_background?width=512&height=512" alt="头像" className="w-[32px] h-[32px] rounded-full object-cover" />
              <span className="text-[15px] font-medium text-[#333333]" data-path-hash="9cd70d">工小采</span>
            </div>

          </div>

          {/* 极简快捷操作项 */}
          <div className="px-[12px] pb-[16px] flex flex-col gap-[4px] shrink-0 border-b-[1px] border-transparent" data-ai-list="true">
            {quickActions.map(action => {
              const hasChildren = action.children && action.children.length > 0;
              const isExpanded = expandedKeys.includes(action.key);
              
              return (
                <div key={action.key} className="flex flex-col">
                  <button 
                    onClick={(e) => {
                      if (hasChildren) toggleExpand(e, action.key);
                      handleActionClick(action.key);
                    }}
                    data-action={`go-${action.key}`}
                    className={`w-full flex items-center gap-[12px] px-[12px] py-[10px] rounded-[8px] transition-colors group ${
                      activeAction === action.key 
                        ? 'bg-[#FEECEB] text-[#E2231A]'
                        : 'hover:bg-[#EAEAEA] text-[#333333]'
                    }`}
                  >
                    <i className={`${action.icon} text-[16px] w-[20px] text-center transition-colors ${
                      activeAction === action.key 
                        ? 'text-[#E2231A]'
                        : 'text-[#666666] group-hover:text-[#333333]'
                    }`}></i>
                    <span className="text-[14px]">{action.label}</span>
                    {hasChildren && (
                      <i className={`fas fa-chevron-${isExpanded ? 'down' : 'right'} text-[12px] ml-auto text-[#999999] transition-transform`}></i>
                    )}
                  </button>
                  
                  {/* 子菜单 */}
                  <div 
                    className={`flex flex-col gap-[2px] ml-[36px] mt-[2px] overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    {hasChildren && action.children.map(child => (
                      <button
                        key={child.key}
                        onClick={() => handleActionClick(child.key)}
                        data-action={`go-${child.key}`}
                        className={`w-full text-left px-[12px] py-[8px] rounded-[6px] transition-colors text-[13px] ${
                          activeAction === child.key 
                            ? 'bg-[#FEECEB] text-[#E2231A] font-medium'
                            : 'text-[#666666] hover:bg-[#EAEAEA] hover:text-[#333333]'
                        }`}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        
          {/* 历史对话列表 */}
          <div className="flex-1 overflow-y-auto px-[12px] pt-[8px] pb-[16px] flex flex-col gap-[2px]" data-ai-list="true" data-ai-alt="历史对话列表">
            <div className="text-[12px] text-[#999999] px-[12px] py-[8px] font-medium">历史对话</div>
            {historyList.map(item => (
              <div 
                key={item.id}
                className={`px-[12px] py-[10px] rounded-[8px] cursor-pointer transition-colors group flex items-center justify-between ${
                  item.active 
                    ? 'bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]'
                    : 'bg-transparent hover:bg-[#EAEAEA]'
                }`}
                data-ai-alt="历史对话项"
              >
                <div className="flex items-center gap-[10px] overflow-hidden">
                  <i className="far fa-comment-alt text-[14px] text-[#999999] shrink-0"></i>
                  <span className={`text-[13px] truncate ${item.active ? 'text-[#333333] font-medium' : 'text-[#666666]'}`}>
                    {item.title}
                  </span>
                </div>
                {item.active && (
                  <i className="fas fa-thumbtack text-[12px] text-[#999999] rotate-45 shrink-0"></i>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="absolute left-[16px] top-[16px] w-[28px] h-[28px] flex items-center justify-center rounded-[6px] hover:bg-[#EAEAEA] text-[#666666] bg-white border-[1px] border-gray-200 shadow-sm z-30"
          data-ai-alt="展开侧边栏"
        >
          <i className="fas fa-columns text-[14px]"></i>
        </button>
      )}
    </div>
  );
}

export default HistorySidebar;
