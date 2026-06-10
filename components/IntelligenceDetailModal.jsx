import React from 'react';

function IntelligenceDetailModal({ data, onClose, onAskAI, hideAskAI = false }) {
  return (
    <div className="absolute inset-0 bg-black/40 z-50 flex items-center justify-center p-[24px]" onClick={onClose} data-ai-alt="详情弹窗遮罩">
      <div className="w-[600px] max-w-full max-h-[85vh] bg-white rounded-[12px] shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col" onClick={e => e.stopPropagation()} data-ai-alt="详情弹窗">
        <div className="flex items-center justify-between px-[24px] py-[16px] border-b-[1px] border-gray-100 shrink-0" data-ai-alt="弹窗头部">
          <div className="flex items-center gap-[8px]" data-ai-alt="弹窗标题区">
            <span className="w-[4px] h-[16px] bg-[#E2231A] rounded-full" data-ai-alt="红条"></span>
            <h3 className="text-[16px] font-bold text-[#333333]" data-ai-alt="弹窗标题">情报详情分析</h3>
          </div>
          <button onClick={onClose} className="text-[#999999] hover:text-[#E2231A] transition-colors" data-ai-alt="关闭按钮">
            <i className="fas fa-times text-[16px]"></i>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-[24px]" data-ai-alt="弹窗内容区">
          <h2 className="text-[18px] font-bold text-[#333333] leading-[26px] mb-[16px]" data-ai-alt="大标题">{data.title}</h2>
          <div className="flex items-center flex-wrap gap-x-[24px] gap-y-[8px] text-[13px] text-[#666666] mb-[24px]" data-ai-alt="元数据">
            <span>类型：<strong style={{color: data.type === '预警' ? '#FF4D2E' : (data.type === '商机' ? '#F66A00' : '#333')}}>{data.type}</strong></span>
            <span>来源：综合资讯</span>
            <span>时间：2026-06-08 09:50</span>
            <span>热度：{data.heat}</span>
            <span>地区：全国</span>
          </div>
          
          <div className="mb-[24px]" data-ai-alt="区块">
            <div className="flex items-center gap-[8px] font-bold text-[#333333] text-[15px] mb-[12px]"><i className="fas fa-file-alt text-[#E2231A]"></i>事件详情</div>
            <div className="text-[14px] text-[#666666] leading-[24px]">
              {data.summary}该事件将对相关行业产生深远影响，建议企业尽早采取应对措施。
            </div>
          </div>
          
          <div className="mb-[24px]" data-ai-alt="区块">
            <div className="flex items-center gap-[8px] font-bold text-[#333333] text-[15px] mb-[12px]"><i className="fas fa-search-dollar text-[#E2231A]"></i>商机与风险拆解</div>
            <div className="flex flex-col gap-[16px] bg-[#FFF8F7] border-[1px] border-[#FFEBE9] rounded-[8px] p-[16px] text-[14px] leading-[22px]">
              <div className="flex items-start gap-[8px] text-[#F66A00]"><i className="fas fa-check-circle mt-[4px]"></i><span><strong className="font-bold">商机点：</strong>相关设备、耗材采购需求暴涨，可提前锁定渠道</span></div>
              <div className="flex items-start gap-[8px] text-[#E2231A]"><i className="fas fa-exclamation-triangle mt-[4px]"></i><span><strong className="font-bold">风险点：</strong>资质审核趋严，无证产品将面临淘汰或处罚</span></div>
            </div>
          </div>

          <div className="mb-[24px]" data-ai-alt="区块">
            <div className="flex items-center gap-[8px] font-bold text-[#333333] text-[15px] mb-[12px]"><i className="fas fa-tags text-[#E2231A]"></i>关联品类</div>
            <div className="flex items-center flex-wrap gap-[8px]">
              {['防爆开关', '矿用消防器材', '气体检测仪', '应急通风设备', '工矿防护装备'].map(item => (
                <span key={item} className="px-[12px] h-[28px] leading-[28px] bg-[#F5F6F8] text-[#666666] text-[13px] rounded-[4px]" data-ai-alt="品类标签">{item}</span>
              ))}
            </div>
          </div>

          <div className="mb-[24px]" data-ai-alt="区块">
            <div className="flex items-center gap-[8px] font-bold text-[#333333] text-[15px] mb-[12px]"><i className="fas fa-flag-checkered text-[#E2231A]"></i>采购落地建议</div>
            <div className="flex flex-col gap-[12px] text-[14px] text-[#666666] leading-[22px]">
              <div className="flex items-start gap-[8px]"><span className="w-[18px] h-[18px] rounded-full bg-[#E2231A] text-white flex items-center justify-center text-[12px] shrink-0 mt-[2px]">1</span>全面排查厂区老旧防爆设备、消防器材、检测设备，梳理替换采购清单；</div>
              <div className="flex items-start gap-[8px]"><span className="w-[18px] h-[18px] rounded-full bg-[#E2231A] text-white flex items-center justify-center text-[12px] shrink-0 mt-[2px]">2</span>优先采购具备矿用安全认证的合规产品，杜绝因设备不合格导致整改逾期、处罚风险；</div>
              <div className="flex items-start gap-[8px]"><span className="w-[18px] h-[18px] rounded-full bg-[#E2231A] text-white flex items-center justify-center text-[12px] shrink-0 mt-[2px]">3</span>批量集中采购应急安防物料，降低整改采购成本，快速完成安全迎检。</div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-[12px] px-[24px] py-[16px] border-t-[1px] border-gray-100 shrink-0" data-ai-alt="弹窗底部">
          <button onClick={onClose} className="h-[36px] px-[24px] bg-white border-[1px] border-gray-200 hover:bg-[#F5F6F8] text-[#333333] text-[14px] font-medium rounded-[18px] transition-colors" data-ai-alt="返回按钮">返回</button>
          {!hideAskAI && (
            <button onClick={() => onAskAI && onAskAI(data)} className="h-[36px] px-[24px] bg-[#E2231A] hover:bg-[#C8160D] text-white text-[14px] font-medium rounded-[18px] transition-colors flex items-center gap-[6px] shadow-[0_4px_12px_rgba(226,35,26,0.3)]" data-ai-alt="问AI按钮">
              <i className="fas fa-robot"></i>问AI
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default IntelligenceDetailModal;
