import React, { useState } from 'react';
import IntelligenceDetailModal from './IntelligenceDetailModal';

function IntelligenceItem({ type, title, heat, time, tags, summary, advice, industry, onDetail }) {
  const tagColors = {
    '预警': { bg: '#FFEEE9', color: '#FF4D2E' },
    '商机': { bg: '#FFF1E0', color: '#F66A00' },
    '政策': { bg: '#EAF2FF', color: '#1677FF' },
    '数据': { bg: '#F5F6F8', color: '#666666' }
  };
  const conf = tagColors[type] || tagColors['数据'];
  return (
    <div className="bg-white rounded-[10px] shadow-[0_2px_8px_rgba(0,0,0,0.03)] p-[20px] mb-[16px]" data-ai-alt="情报卡片">
      <div className="flex items-start justify-between gap-[16px]" data-ai-alt="卡片头部">
        <div className="flex items-start gap-[12px] flex-1" data-ai-alt="左侧标题">
          <span className="inline-flex items-center justify-center px-[8px] h-[22px] rounded-[4px] text-[12px] font-bold mt-[2px] shrink-0 leading-none" style={{ background: conf.bg, color: conf.color }} data-ai-alt="情报类型标签">{type}</span>
          <div className="flex flex-col gap-[8px]" data-ai-alt="标题与标签">
            <h4 className="text-[16px] font-bold text-[#333333] leading-[24px]" data-ai-alt="情报标题">{title}</h4>
            <div className="flex items-center gap-[12px] text-[13px] text-[#999999]" data-ai-alt="情报标签组">
              {tags.map((tag, i) => <span key={i} data-ai-alt="标签">#{tag}</span>)}
            </div>
          </div>
        </div>
        <span className="text-[13px] text-[#999999] shrink-0 mt-[2px]" data-ai-alt="时间">{time}</span>
      </div>
      <div className="mt-[16px] text-[14px] text-[#666666] leading-[22px]" data-ai-alt="摘要">
        <span className="font-bold text-[#333333]" data-ai-alt="摘要标题">摘要：</span>{summary}
      </div>
      <div className="mt-[12px] bg-[#F8F9FA] rounded-[6px] p-[12px] text-[13px] leading-[20px]" data-ai-alt="行动建议">
        <span className="font-bold text-[#E2231A]" data-ai-alt="建议标题">AI行动建议：</span>
        <span className="text-[#666666]" data-ai-alt="建议内容">{advice}</span>
      </div>
      <div className="flex items-center justify-between mt-[16px]" data-ai-alt="卡片底部">
        <div className="flex items-center gap-[16px] text-[13px] text-[#999999]" data-ai-alt="热度与行业">
          <div className="flex items-center gap-[4px] text-[#E2231A]" data-ai-alt="热度">
            <i className="fas fa-fire" data-ai-alt="热度图标"></i>
            <span data-ai-alt="热度值">{heat}</span>
          </div>
          <span data-ai-alt="所属行业">行业：{industry}</span>
        </div>
        <button onClick={() => onDetail({ type, title, heat, time, tags, summary, advice, industry })} className="text-[13px] text-[#E2231A] font-medium flex items-center gap-[4px] hover:opacity-80 transition-opacity" data-ai-alt="拆解详情按钮">
          拆解详情<i className="fas fa-arrow-right" data-ai-alt="箭头"></i>
        </button>
      </div>
    </div>
  );
}



const LIST_DATA = [
  {
    type: '预警',
    title: '夏季安全生产严查启动，全国煤矿、油气田开展安全专项整治',
    heat: '76.5w',
    time: '2小时前',
    industry: '煤炭油气',
    tags: ['安全检查', '防爆设备', '工矿安防'],
    summary: '应急管理部启动工矿行业夏季安全专项检查，重点排查防爆、消防、应急安防设备合规性。',
    advice: '全面排查老旧防爆设备、消防器材，优先采购具备矿用安全认证的合规产品，批量集中采购降低整改成本。'
  },
  {
    type: '商机',
    title: '国内多地出台芯片国产化补贴政策，中小厂替代需求爆发',
    heat: '72.6w',
    time: '2小时前',
    industry: '电子电气',
    tags: ['芯片国产化', '电子元器件', '供应链替代'],
    summary: '工信部发布电子产业扶持新规，重点鼓励工业芯片、被动元器件国产替代，多地配套落地补贴。',
    advice: '梳理现有进口芯片、电子元器件采购清单，匹配可替代物料申领采购补贴，逐步替换进口供应链。'
  },
  {
    type: '商机',
    title: '多省城际铁路、市域轨道交通项目启动招标，设备更新需求旺盛',
    heat: '67.8w',
    time: '3小时前',
    industry: '轨道交通',
    tags: ['轨道招标', '轨交设备', '交通配套'],
    summary: '多地发改委公示城际铁路、地铁延伸项目招标公告，轨交安防、电气、信号设备迎来更新采购潮。',
    advice: '对标轨交招标标准筛选具备专项资质的设备，提前锁定标准化配套物料，优先对接合规大厂供应商。'
  }
];

function IndustryHotSearch({ isFullScreen = true, onRefresh, onToggleFullScreen, onClose, onNavigate }) {
  const [detailData, setDetailData] = useState(null);
  const [activeIndustry, setActiveIndustry] = useState('全部');
  const [activeType, setActiveType] = useState('全部');

  const industries = ['全部', '电子电气', '工程建设', '轨道交通', '海外业务', '煤炭油气', '能源电力', '汽车制造', '消费制造', '冶金化工', '装备制造', '综合工业'];
  const types = ['全部', '预警', '商机', '政策', '数据'];

  return (
    <div className="relative flex-1 h-full bg-[#F5F6F8] flex flex-col overflow-hidden border-l-[1px] border-gray-200" data-ai-alt="情报速递页面">
      <div className="shrink-0 h-[56px] px-[24px] bg-white border-b-[1px] border-gray-100 flex items-center justify-between gap-[16px]" data-ai-alt="顶部栏">
        <div className="flex items-center gap-[8px] shrink-0" data-ai-alt="标题">
          <span className="w-[4px] h-[14px] bg-[#E2231A] rounded-full" data-ai-alt="红条"></span>
          <h3 className="text-[16px] font-bold text-[#333333]" data-ai-alt="页面标题">情报速递</h3>
        </div>
        <div className="flex items-center gap-[12px] shrink-0" data-ai-alt="操作栏">
          <button onClick={onRefresh} className="w-[28px] h-[28px] flex items-center justify-center rounded-full text-[#999999] hover:bg-[#F5F6F8] hover:text-[#E2231A] transition-colors"><i className="fas fa-sync-alt"></i></button>
          <button onClick={onToggleFullScreen} className="w-[28px] h-[28px] flex items-center justify-center rounded-full text-[#999999] hover:bg-[#F5F6F8] hover:text-[#E2231A] transition-colors"><i className={`fas ${isFullScreen ? 'fa-compress-arrows-alt' : 'fa-expand-arrows-alt'}`}></i></button>
          <button onClick={onClose} className="w-[28px] h-[28px] flex items-center justify-center rounded-full text-[#999999] hover:bg-[#F5F6F8] hover:text-[#E2231A] transition-colors"><i className="fas fa-times"></i></button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-[24px]" data-ai-alt="列表区">
        <div className="bg-white rounded-[10px] shadow-[0_2px_8px_rgba(0,0,0,0.03)] p-[20px] mb-[20px] flex flex-col gap-[16px]" data-ai-alt="筛选区">
          <div className="flex items-start gap-[16px]" data-ai-alt="所属行业">
            <span className="text-[14px] text-[#666666] leading-[28px] shrink-0 w-[60px]">所属行业</span>
            <div className="flex flex-wrap gap-x-[8px] gap-y-[8px]">
              {industries.map(ind => (
                <button key={ind} onClick={() => setActiveIndustry(ind)} className={`px-[12px] h-[28px] rounded-[14px] text-[13px] transition-colors ${activeIndustry === ind ? 'bg-[#FFF0ED] text-[#E2231A] font-medium' : 'text-[#333333] hover:bg-[#F5F6F8]'}`}>{ind}</button>
              ))}
            </div>
          </div>
          <div className="flex items-start gap-[16px]" data-ai-alt="情报类型">
            <span className="text-[14px] text-[#666666] leading-[28px] shrink-0 w-[60px]">情报类型</span>
            <div className="flex flex-wrap gap-[8px]">
              {types.map(t => (
                <button key={t} onClick={() => setActiveType(t)} className={`px-[12px] h-[28px] rounded-[14px] text-[13px] transition-colors ${activeType === t ? 'bg-[#FFF0ED] text-[#E2231A] font-medium' : 'text-[#333333] hover:bg-[#F5F6F8]'}`}>{t}</button>
              ))}
            </div>
          </div>
        </div>

        <div data-ai-list="true">
          {LIST_DATA.filter(item => (activeIndustry === '全部' || item.industry === activeIndustry) && (activeType === '全部' || item.type === activeType)).map((item, idx) => (
            <IntelligenceItem key={idx} {...item} onDetail={setDetailData} />
          ))}
        </div>
      </div>

      {detailData && (
        <IntelligenceDetailModal 
          data={detailData} 
          onClose={() => setDetailData(null)} 
          onAskAI={(data) => { 
            setDetailData(null); 
            if(onNavigate) onNavigate('index', { intelligenceContext: data }, { source: 'intelligence' }); 
          }}
        />
      )}
    </div>
  );
}

export default IndustryHotSearch;
