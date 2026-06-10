import React, { useState, useEffect } from 'react';

function LogisticsTrace({ initialQuery = '' }) {
  const [searchText, setSearchText] = useState(initialQuery);
  const [inputValue, setInputValue] = useState(initialQuery);
  const [hoveredPhone, setHoveredPhone] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    setSearchText(initialQuery);
    setInputValue(initialQuery);
  }, [initialQuery]);

  const mockLogistics = [
    { 
      id: 'JD20260528000326', 
      date: '2026-05-28 14:30',
      status: '运输中', 
      statusColor: 'text-[#1890FF]', 
      currentNode: '【深圳福田】快件已到达派件网点，正在派送',
      carrier: '京东物流',
      courier: '林师傅',
      phone: '***********'
    },
    { 
      id: 'JD20260527000218', 
      date: '2026-05-27 09:15',
      status: '已签收', 
      statusColor: 'text-[#52C41A]', 
      currentNode: '【北京朝阳】已签收，签收人：前台',
      carrier: '顺丰速运',
      courier: '张师傅',
      phone: '***********'
    },
    { 
      id: 'JD20260525000165', 
      date: '2026-05-25 16:45',
      status: '待发货', 
      statusColor: 'text-[#1890FF]', 
      currentNode: '-',
      carrier: '-',
      courier: '-',
      phone: ''
    },
    { 
      id: 'JD20260520000156', 
      date: '2026-05-20 11:20',
      status: '退换售后', 
      statusColor: 'text-[#1890FF]', 
      currentNode: '【上海闵行】退货件已揽收',
      carrier: '跨越速运',
      courier: '王师傅',
      phone: '***********'
    }
  ];

  const filteredLogistics = mockLogistics.filter(item => {
    const matchText = item.id.toLowerCase().includes(searchText.toLowerCase());
    let matchDate = true;
    const orderDate = item.date.substring(0, 10);
    if (startDate && orderDate < startDate) matchDate = false;
    if (endDate && orderDate > endDate) matchDate = false;
    return matchText && matchDate;
  });

  const handleCopy = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 1500);
  };

  return (
    <div className="flex-1 h-full bg-[#F5F6F8] p-[24px] flex flex-col overflow-hidden relative" data-ai-alt="物流跟踪主容器">
      {copySuccess && (
        <div className="absolute top-[40px] left-1/2 -translate-x-1/2 bg-[rgba(0,0,0,0.7)] text-white px-[16px] py-[8px] rounded-[4px] text-[13px] z-50 flex items-center gap-[8px]">
          <i className="fas fa-check-circle text-[#52C41A]"></i> 复制成功
        </div>
      )}
      <div className="bg-white rounded-[12px] p-[20px] shadow-sm flex flex-col flex-1 overflow-hidden min-w-0" data-ai-alt="物流面板内容" data-ai-clip="true">
        <div className="mb-[20px]" data-ai-alt="搜索栏区域">
          <div className="flex flex-wrap items-center justify-between gap-[12px] mb-[12px]">
            <div className="text-[14px] font-bold text-[#333333]">订单编号检索</div>
            <div className="flex items-center gap-[8px]" data-ai-alt="时间筛选区域">
              <span className="text-[13px] text-[#666666]">下单时间：</span>
              <div className="flex items-center border-[1px] border-gray-300 rounded-[4px] focus-within:border-[#E2231A] transition-colors bg-white px-[4px]">
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border-none outline-none py-[6px] px-[4px] text-[13px] text-[#333333] bg-transparent cursor-pointer w-[110px]"
                  data-ai-alt="开始日期选择框"
                />
                <span className="text-[#999999] text-[12px] px-[4px]">至</span>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border-none outline-none py-[6px] px-[4px] text-[13px] text-[#333333] bg-transparent cursor-pointer w-[110px]"
                  data-ai-alt="结束日期选择框"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center border-[1px] border-gray-300 rounded-[4px] overflow-hidden focus-within:border-[#E2231A] transition-colors">
            <div className="px-[12px] text-[#999999]">
              <i className="fas fa-search"></i>
            </div>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="输入订单编号查询"
              className="flex-1 py-[10px] text-[14px] outline-none text-[#333333] placeholder-[#B0B0B0]"
              data-ai-alt="订单搜索框"
            />
            <button 
              onClick={() => setSearchText(inputValue)}
              className="px-[24px] py-[10px] text-[#E2231A] font-medium border-l-[1px] border-gray-300 hover:bg-[#FEECEB] transition-colors"
            >
              查询
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-auto relative min-w-0" data-ai-alt="物流列表区域" data-knowledge-citationId="kg://1968161163836211202/2064181455527153665/2064181470848946177/2#1780974196205602_4ceb53056970bc32_20260609110318_2">
          <div className="w-full min-w-[920px] flex flex-col gap-[12px] pb-[20px]" data-ai-list="true">
            {/* 表头 */}
            <div className="flex items-center px-[16px] py-[12px] text-[13px] text-[#666666] font-medium bg-[#FAFAFA] rounded-[6px]">
              <div className="w-[160px] shrink-0">订单编号</div>
              <div className="w-[136px] shrink-0">下单时间</div>
              <div className="w-[88px] shrink-0">订单状态</div>
              <div className="flex-1 min-w-[180px] pr-[12px]">当前物流节点</div>
              <div className="w-[88px] shrink-0">承运商</div>
              <div className="w-[88px] shrink-0">配送员</div>
              <div className="w-[96px] text-right shrink-0">操作</div>
            </div>
            
            {/* 列表项 */}
            {filteredLogistics.map(item => (
              <div key={item.id} className="flex items-center px-[16px] py-[16px] text-[14px] text-[#333333] border-[1px] border-gray-200 rounded-[8px] bg-white hover:shadow-md transition-shadow min-w-0" data-ai-alt="物流卡片">
                <div className="w-[160px] font-medium shrink-0 truncate pr-[8px]">{item.id}</div>
                <div className="w-[136px] text-[#666666] shrink-0">{item.date}</div>
                <div className="w-[88px] shrink-0">
                  <span className={`${item.statusColor} font-medium`}>
                    {item.status}
                  </span>
                </div>
                <div className="flex-1 min-w-[180px] text-[#666666] truncate pr-[12px]" title={item.currentNode}>{item.currentNode}</div>
                <div className="w-[88px] text-[#666666] shrink-0 truncate pr-[8px]">{item.carrier}</div>
                <div 
                  className="w-[88px] text-[#E2231A] shrink-0 relative flex items-center group"
                >
                  <span 
                    className={item.phone ? "cursor-pointer hover:underline border-b border-dashed border-[#E2231A]" : "text-[#666666]"}
                  >
                    {item.courier}
                  </span>
                  {item.phone && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 bg-transparent pt-[10px] pb-[8px] z-10 w-max opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="bg-white border border-gray-200 shadow-lg rounded-[8px] p-[12px] relative">
                        <div className="text-[12px] text-[#999999] mb-[4px]">联系方式</div>
                        <div className="flex items-center gap-[8px]">
                          <span className="text-[14px] font-bold text-[#333333]">{item.phone}</span>
                          <button onClick={(e) => { e.stopPropagation(); handleCopy(item.phone); }} className="text-[#1890FF] hover:opacity-80" data-ai-alt="复制手机号">
                            <i className="far fa-copy"></i>
                          </button>
                        </div>
                        <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-white"></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="w-[96px] flex items-center justify-end gap-[8px] text-[#E2231A] shrink-0">
                  <button className="hover:bg-[#FEECEB] p-[6px] rounded-[4px] transition-colors" title="送货单" data-ai-alt="送货单按钮"><i className="fas fa-receipt"></i></button>
                  <button className="hover:bg-[#FEECEB] p-[6px] rounded-[4px] transition-colors" title="签字单" data-ai-alt="签字单按钮"><i className="fas fa-file-signature"></i></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LogisticsTrace;
