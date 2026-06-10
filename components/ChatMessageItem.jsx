import React, { useState } from 'react';

function ChatMessageItem({ msg, handleActionToggle, handleGoOrder, handleSendIndustryQuery }) {
  const [bubblePageIndex, setBubblePageIndex] = useState(0);

  const bubbles = msg.industryQueryBubbles;
  const PAGE_SIZE = 4;
  const currentBubbles = bubbles ? bubbles.slice(bubblePageIndex * PAGE_SIZE, (bubblePageIndex + 1) * PAGE_SIZE) : [];

  const handleNextPage = () => {
    if (!bubbles) return;
    const maxPage = Math.ceil(bubbles.length / PAGE_SIZE);
    setBubblePageIndex((bubblePageIndex + 1) % maxPage);
  };

  return (
    <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`} data-ai-alt="消息容器">
      {msg.role === 'assistant' && (
        <div className="w-[36px] h-[36px] bg-gradient-to-br from-[#FF4D4F] to-[#E2231A] shadow-[0_2px_8px_rgba(226,35,26,0.3)] rounded-full mr-[12px] flex justify-center items-center shrink-0" data-ai-alt="助手头像">
           <i className="fas fa-robot text-white text-[18px]" data-ai-alt="机器人图标"></i>
        </div>
      )}
      <div className={`max-w-[70%] p-[16px] rounded-[12px] text-[14px] leading-relaxed shadow-[0_2px_12px_rgba(0,0,0,0.04)] backdrop-blur-sm transition-all duration-300 ${
        msg.role === 'user' 
          ? 'bg-gradient-to-br from-[#E2231A] to-[#C8160E] text-white rounded-tr-none' 
          : 'bg-white/90 border-[1px] border-white text-[#333333] rounded-tl-none'
      }`} data-ai-alt="消息气泡">
        <p className="whitespace-pre-line">{msg.content}</p>
        {msg.compareBubble && (
          <button onClick={() => handleActionToggle('priceCompare')} data-action="go-priceCompare" className="mt-[10px] inline-flex items-center gap-[6px] px-[10px] py-[5px] rounded-full bg-[#FFF1F0] text-[#E2231A] text-[12px] border-[1px] border-[#FFD6D2] hover:bg-[#FFE4E0] transition-colors" data-ai-alt="同品PK">
            <i className="fas fa-balance-scale w-[12px] h-[12px] flex items-center justify-center text-[11px]" data-ai-alt="比价图标"></i>同品PK
          </button>
        )}
        {msg.compareCards && (
          <div className="mt-[12px] flex flex-col gap-[10px] w-full" data-ai-list="true" data-ai-alt="对比商品组">
            {msg.compareCards.map(product => (
              <div key={product.id} className="w-full bg-white border-[1px] border-[#F0F0F0] rounded-[12px] p-[12px] flex items-center gap-[12px] shadow-[0_2px_10px_rgba(0,0,0,0.04)]" data-ai-alt="对比商品卡">
                <div className="w-[46px] h-[46px] rounded-[10px] bg-[#FFF5F4] text-[#E2231A] flex items-center justify-center shrink-0" data-ai-alt="轴承图标">
                  <i className="fas fa-ring w-[20px] h-[20px] flex items-center justify-center text-[18px]" data-ai-alt="商品图标"></i>
                </div>
                <div className="flex-1 min-w-0" data-ai-alt="商品信息">
                  <div className="flex items-center gap-[8px]" data-ai-alt="商品标题">
                    <h4 className="text-[14px] font-bold text-[#333333] truncate" data-ai-alt="商品名称">{product.name}</h4>
                    <span className="shrink-0 text-[11px] px-[6px] py-[2px] rounded-[4px] bg-[#FEECEB] text-[#E2231A]" data-ai-alt="品牌标签">{product.brand}</span>
                  </div>
                  <p className="text-[12px] text-[#666666] mt-[5px] truncate" data-ai-alt="规格参数">规格：{product.specs}</p>
                  <p className="text-[12px] text-[#999999] mt-[4px] truncate" data-ai-alt="店铺时效">{product.shop}｜{product.delivery}</p>
                </div>
                <div className="shrink-0 flex flex-col items-end gap-[6px]" data-ai-alt="价格操作">
                  <span className="text-[18px] font-bold text-[#E2231A]" data-ai-alt="商品价格">{product.price}</span>
                  <button onClick={() => handleActionToggle('priceCompare', { compareMode: 'noOriginal' })} data-action="go-priceCompare" className="px-[12px] py-[6px] bg-[#E2231A] text-white rounded-[6px] text-[12px] font-medium hover:bg-[#C8160E] transition-colors" data-ai-alt="同品PK">同品 PK</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {msg.productCards && (
          <div className="mt-[12px] flex flex-col gap-[10px] w-full" data-ai-list="true" data-ai-alt="推荐商品组">
            {msg.finalCompareCards && (
              <div className="flex items-center gap-[6px] text-[12px] text-[#E2231A] bg-[#FFF5F4] border-[1px] border-[#FFD6D2] rounded-[8px] px-[10px] py-[7px]" data-ai-alt="确认提示">
                <i className="fas fa-check-circle w-[13px] h-[13px] flex items-center justify-center text-[12px]" data-ai-alt="确认图标"></i>
                已按对比结论更新为最终确认商品
              </div>
            )}
            {msg.productCards.map((product) => (
              <div key={product.id} className="w-full bg-white border-[1px] border-[#F0F0F0] rounded-[12px] p-[12px] flex items-center gap-[12px] shadow-[0_2px_10px_rgba(0,0,0,0.04)]" data-ai-alt="推荐商品卡">
                <img src={product.image} alt="商品图" className="w-[72px] h-[72px] rounded-[8px] object-cover border-[1px] border-[#EEEEEE] shrink-0" data-ai-alt="商品图片" />
                <div className="flex-1 min-w-0" data-ai-alt="商品信息">
                  <h4 className="text-[14px] font-bold text-[#333333] truncate" data-ai-alt="商品名称">{product.name}</h4>
                  <p className="text-[12px] text-[#666666] mt-[4px] truncate" data-ai-alt="商品规格">{product.brand}｜{product.specs}｜需求 {product.quantity} 件</p>
                  <p className="text-[12px] text-[#999999] mt-[4px] truncate" data-ai-alt="店铺时效">{product.shopName}｜{product.deliveryTime}</p>
                </div>
                <div className="shrink-0 flex flex-col items-end gap-[8px]" data-ai-alt="商品操作">
                  <span className="text-[18px] font-bold text-[#E2231A]" data-ai-alt="商品价格">¥{product.price.toFixed(2)}</span>
                  <button onClick={() => handleGoOrder([product])} data-action="go-placeOrder" className="px-[14px] py-[7px] bg-[#E2231A] text-white rounded-[6px] text-[12px] font-medium hover:bg-[#C8160E] transition-colors" data-ai-alt="去下单">去下单</button>
                </div>
              </div>
            ))}
            {msg.productCards.length > 1 && (
              <button onClick={() => handleGoOrder(msg.productCards)} data-action="go-placeOrder" className="self-end px-[18px] py-[8px] bg-[#E2231A] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#C8160E] transition-colors" data-ai-alt="合并下单">去下单，合并下单</button>
            )}
          </div>
        )}
        {msg.industryQueryBubbles && (
          <div className="mt-[14px] flex flex-wrap gap-[8px]" data-ai-list="true" data-ai-alt="行业洞察猜问组">
            {currentBubbles.map((q, qi) => (
              <button
                key={qi}
                onClick={() => handleSendIndustryQuery(q)}
                className="px-[12px] py-[7px] rounded-full bg-white border-[1px] border-[#FFD6D2] text-[#E2231A] text-[12px] hover:bg-[#FFF5F4] transition-colors"
                data-ai-alt="行业洞察猜问气泡"
              >
                {q}
              </button>
            ))}
            {bubbles && bubbles.length > PAGE_SIZE && (
              <button
                onClick={handleNextPage}
                className="px-[12px] py-[7px] rounded-full bg-white border-[1px] border-[#EEEEEE] text-[#666666] text-[12px] hover:bg-[#F5F5F5] transition-colors flex items-center gap-[4px]"
                data-ai-alt="换一批按钮"
              >
                <i className="fas fa-sync-alt text-[10px]" data-ai-alt="刷新图标"></i> 换一批
              </button>
            )}
          </div>
        )}
        {msg.industryReport && (
          <div className="mt-[8px] flex flex-col gap-[12px] w-full" data-ai-alt="行业洞察报告">
            {msg.industryReport.industry && (
              <div className="text-[12px] text-[#666666]" data-ai-alt="筛选行业">筛选行业：{msg.industryReport.industry}</div>
            )}
            <div className="bg-[#FFF5F4] border-[1px] border-[#FFD6D2] rounded-[8px] px-[12px] py-[10px] text-[13px] text-[#333333] leading-[20px]" data-ai-alt="核心结论">
              <span className="text-[#E2231A] font-bold">【核心结论】</span>{msg.industryReport.core}
            </div>
            {msg.industryReport.table && (
              <div className="w-full overflow-x-auto rounded-[8px] border-[1px] border-[#EEEEEE]" data-ai-clip="true" data-ai-alt="数据表格容器">
                <table className="w-full text-[12px] text-[#333333]" data-ai-alt="数据表格">
                  <thead className="bg-[#FAFAFA]" data-ai-alt="表头">
                    <tr data-ai-alt="表头行">
                      {msg.industryReport.table.headers.map((h, hi) => (
                        <th key={hi} className="px-[12px] py-[8px] text-left font-medium border-b-[1px] border-[#EEEEEE] whitespace-nowrap" data-ai-alt="表头单元">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody data-ai-alt="表体">
                    {msg.industryReport.table.rows.map((row, ri) => (
                      <tr key={ri} className="border-b-[1px] border-[#F5F5F5] last:border-b-0" data-ai-alt="数据行">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-[12px] py-[8px] whitespace-nowrap" data-ai-alt="数据单元">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {msg.industryReport.supplement && (
              <div className="bg-[#F7F8FA] border-[1px] border-[#EEEEEE] rounded-[8px] px-[12px] py-[10px] text-[13px] text-[#333333] leading-[20px]" data-ai-alt="补充解读">
                <span className="text-[#666666] font-bold">【补充解读】</span>{msg.industryReport.supplement}
              </div>
            )}
            <div className="text-[12px] text-[#999999]" data-ai-alt="风险提示">内容由 AI 生成，请仔细甄别</div>
            {msg.industryReport.suggestions && msg.industryReport.suggestions.length > 0 && (
              <div className="flex items-center flex-wrap gap-[8px]" data-ai-list="true" data-ai-alt="猜你想问组">
                <span className="text-[12px] text-[#666666]" data-ai-alt="猜你想问标签">猜你想问：</span>
                {msg.industryReport.suggestions.map((s, si) => (
                  <button
                    key={si}
                    onClick={() => handleSendIndustryQuery(s)}
                    className="px-[10px] py-[5px] rounded-full bg-white border-[1px] border-[#FFD6D2] text-[#E2231A] text-[12px] hover:bg-[#FFF5F4] transition-colors"
                    data-ai-alt="猜你想问气泡"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        {msg.actionCards && (
          <div className="mt-[12px] flex flex-col gap-[10px] w-full" data-ai-alt="操作引导卡片组">
            {msg.actionCards.map((card, idx) => (
              <div key={idx} className="bg-white/60 border-[1px] border-white/80 shadow-[0_2px_8px_rgba(0,0,0,0.03)] backdrop-blur-md rounded-[10px] p-[14px] flex items-center gap-[12px] hover:border-[#E2231A]/30 hover:shadow-[0_4px_16px_rgba(226,35,26,0.1)] transition-all duration-300 group cursor-pointer">
                <div className="w-[44px] h-[44px] rounded-full bg-gradient-to-br from-[#FFF5F5] to-[#FFEDED] text-[#E2231A] flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  <i className={`fas ${card.icon} text-[18px]`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[14px] font-bold text-[#333333] mb-[2px] group-hover:text-[#E2231A] transition-colors">{card.title}</h4>
                  <p className="text-[12px] text-[#999999] truncate">{card.desc}</p>
                </div>
                <button 
                  onClick={() => handleActionToggle(card.actionKey, card.actionParams)}
                  data-action={`go-${card.actionKey}`}
                  className="shrink-0 px-[16px] py-[8px] bg-gradient-to-r from-[#E2231A] to-[#C8160E] text-white rounded-[6px] text-[12px] font-medium shadow-[0_2px_6px_rgba(226,35,26,0.2)] hover:shadow-[0_4px_12px_rgba(226,35,26,0.4)] hover:-translate-y-[1px] transition-all duration-300"
                >
                  {card.buttonText}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatMessageItem;
