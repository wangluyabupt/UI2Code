import React from 'react';

function WelcomeHome({ onStartExperience, onGuideQuery }) {
  const guideQueries = [
    { id: 'industry-trend', text: '本年度华东国网10KV断路器品牌份额', isIndustry: true },
    { id: 'bearing-compare', text: '给我对比下京东卖得好的轴承' },
    { id: 'glove-purchase', text: '我想买50副劳保手套' }
  ];

  return (
    <div className="flex-1 min-h-[360px] w-full flex items-center justify-center px-[24px] py-[40px]" data-ai-alt="欢迎主界面">
      <div className="w-full max-w-[620px] flex flex-col items-center text-center" data-ai-alt="欢迎内容">
        <div className="w-[72px] h-[72px] rounded-[20px] bg-gradient-to-br from-[#E2231A] to-[#B80F08] shadow-[0_14px_34px_rgba(226,35,26,0.24)] flex items-center justify-center text-white font-bold text-[24px] tracking-[-1px]" data-ai-alt="京东标志">
          JDI
        </div>
        <div className="mt-[24px] flex flex-col items-center" data-ai-alt="欢迎文案">
          <h1 className="text-[34px] leading-[44px] font-bold text-[#1F1F1F] tracking-[-1px]" data-ai-alt="主标题">您好，我是工小采</h1>
          <p className="mt-[12px] text-[15px] leading-[24px] text-[#777777] max-w-[480px]" data-ai-alt="副标题">您的工业采购 AI 专家，找货、比价、下单，一句话搞定~</p>
        </div>
        <div className="w-[390px] flex flex-col items-center mt-[32px]" data-ai-alt="引导区域">
          <button onClick={onStartExperience} className="h-[44px] px-[24px] rounded-full bg-[#1F1F1F] hover:bg-[#000000] text-white text-[14px] font-medium flex items-center gap-[8px] shadow-[0_10px_24px_rgba(0,0,0,0.14)] transition-all duration-300 hover:translate-y-[-1px] mb-[24px]" data-ai-alt="一句找货">
            <i className="fas fa-wand-magic-sparkles w-[15px] h-[15px] flex items-center justify-center text-[14px]" data-ai-alt="体验图标"></i>
            一句话找好货
          </button>
          <div className="w-[320px] text-left text-[13px] text-[#999999] mb-[12px]" data-ai-alt="试问标题">试试问：</div>
          <div className="w-full flex flex-col items-center gap-[10px]" data-ai-list="true" data-ai-alt="试问引导组">
            {guideQueries.map(query => (
              <button key={query.id} onClick={() => onGuideQuery(query.text, { isIndustry: !!query.isIndustry })} className="w-[320px] px-[16px] py-[10px] rounded-tl-[16px] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[4px] bg-white border-[1px] border-[#EEEEEE] text-[13px] text-[#555555] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:border-[#F3B3AF] hover:text-[#E2231A] transition-all flex items-center gap-[8px] text-left" data-ai-alt="引导提问">
                <i className="fas fa-comment-dots w-[14px] h-[14px] flex items-center justify-center text-[12px] text-[#E2231A]" data-ai-alt="提问图标"></i>
                <span className="flex-1 truncate" data-ai-alt="提问文案">{query.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomeHome;
