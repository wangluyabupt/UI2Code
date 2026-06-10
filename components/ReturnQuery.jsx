import React, { useState, useEffect } from 'react';

function ReturnQuery({ initialQuery = '', onNavigate, isFullScreen = false }) {
  const [searchText, setSearchText] = useState(initialQuery);
  const [inputValue, setInputValue] = useState(initialQuery);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    setSearchText(initialQuery);
    setInputValue(initialQuery);
  }, [initialQuery]);

  const mockReturns = [
    { 
      returnId: 'SR202605290011', 
      orderId: 'JD20260528000326',
      type: '退货 - 部分',
      date: '2026-05-29 10:23',
      status: '审核中', 
      statusColor: 'text-[#FF9800] bg-[#FFF7E6]',
      amount: '¥ 274,950'
    },
    { 
      returnId: 'SR202605200082', 
      orderId: 'JD20260520000156',
      type: '换货 - 全单',
      date: '2026-05-20 14:10',
      status: '换货完成', 
      statusColor: 'text-[#52C41A] bg-[#F6FFED]',
      amount: '-'
    },
    { 
      returnId: 'SR202605150033', 
      orderId: 'JD20260515000088',
      type: '退款',
      date: '2026-05-16 09:05',
      status: '已退款', 
      statusColor: 'text-[#52C41A] bg-[#F6FFED]',
      amount: '¥ 3,288'
    }
  ];

  const filteredReturns = mockReturns.filter(item => {
    const matchText = item.orderId.toLowerCase().includes(searchText.toLowerCase()) || item.returnId.toLowerCase().includes(searchText.toLowerCase());
    let matchDate = true;
    const itemDate = item.date.split(' ')[0];
    if (startDate && itemDate < startDate) matchDate = false;
    if (endDate && itemDate > endDate) matchDate = false;
    return matchText && matchDate;
  });

  return (
    <div className="flex-1 h-full bg-[#F5F6F8] p-[24px] flex flex-col overflow-hidden" data-ai-alt="售后历史主容器">
      <div className="bg-white rounded-[12px] p-[20px] shadow-sm flex flex-col flex-1 overflow-hidden min-w-0" data-ai-alt="售后历史面板内容" data-ai-clip="true">
        <div className="mb-[20px]" data-ai-alt="搜索栏区域">
          <div className={isFullScreen ? "flex flex-col xl:flex-row xl:items-center xl:justify-between gap-[10px] xl:gap-0 mb-[12px]" : "flex flex-col items-start gap-[10px] mb-[12px]"}>
            <div className="text-[14px] font-bold text-[#333333]">单号检索</div>
            <div className={isFullScreen ? "flex items-center gap-[8px] w-full xl:w-auto" : "flex items-center gap-[8px] w-full"} data-ai-alt="时间筛选区域" data-knowledge-citationId="kg://2056317797395558401/100000002/2057470073222008833/1#joyspace_3EeDkxyetbMPcW9z2roD_chunk_6_v202603311510">
              <span className="text-[13px] text-[#666666]">申请时间：</span>
              <div className="flex items-center border-[1px] border-gray-300 rounded-[4px] focus-within:border-[#E2231A] transition-colors bg-white px-[4px] shrink-0">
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
              placeholder="输入售后单号或原订单号查询"
              className="flex-1 py-[10px] text-[14px] outline-none text-[#333333] placeholder-[#B0B0B0]"
            />
            <button 
              onClick={() => setSearchText(inputValue)}
              className="px-[24px] py-[10px] text-[#E2231A] font-medium border-l-[1px] border-gray-300 hover:bg-[#FEECEB] transition-colors"
            >
              查询
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-auto relative min-w-0" data-ai-alt="售后列表区域" data-knowledge-citationId="kg://1968161163836211202/2064181455527153665/2064181498770427905/2#1780974197335235_f13905b10cf43813_202606091128_3">
          <div className="w-full min-w-[920px] flex flex-col pb-[20px]" data-ai-list="true">
            {/* 表头 */}
            <div className="flex items-center px-[16px] py-[12px] text-[13px] text-[#666666] font-medium bg-[#FAFAFA] rounded-[6px] mb-[12px]">
              <div className="w-[152px] shrink-0">售后单号</div>
              <div className="w-[152px] shrink-0">原订单号</div>
              <div className="w-[108px] shrink-0">售后类型</div>
              <div className="flex-1 min-w-[144px] pr-[12px]">申请时间</div>
              <div className="w-[96px] shrink-0">金额</div>
              <div className="w-[104px] shrink-0">状态</div>
              <div className="w-[72px] text-right shrink-0">操作</div>
            </div>
            
            {/* 列表项 */}
            {filteredReturns.map(item => (
              <div key={item.returnId} className="flex items-center px-[16px] py-[16px] text-[14px] text-[#333333] border-[1px] border-gray-200 rounded-[8px] bg-white hover:shadow-md transition-shadow mb-[12px] min-w-0" data-ai-alt="售后卡片">
                <div className="w-[152px] font-medium shrink-0 truncate pr-[8px]">{item.returnId}</div>
                <div className="w-[152px] text-[#666666] shrink-0 truncate pr-[8px]">{item.orderId}</div>
                <div className="w-[108px] text-[#666666] shrink-0 truncate pr-[8px]">{item.type}</div>
                <div className="flex-1 min-w-[144px] text-[#666666] truncate pr-[12px]">{item.date}</div>
                <div className="w-[96px] text-[#E2231A] font-medium shrink-0">{item.amount}</div>
                <div className="w-[104px] shrink-0">
                  <span className={`${item.statusColor} font-medium px-[8px] py-[4px] rounded-[4px] text-[12px]`}>
                    {item.status}
                  </span>
                </div>
                <div className="w-[72px] flex items-center justify-end shrink-0">
                  <button className="text-[#1890FF] hover:text-[#096DD9] text-[13px] hover:underline cursor-pointer">
                    详情
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReturnQuery;
