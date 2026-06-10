import React, { useState, useEffect } from 'react';

function BizQuery({ initialQuery = '' }) {
  const [searchText, setSearchText] = useState(initialQuery);
  const [inputValue, setInputValue] = useState(initialQuery);
  const [hasSearched, setHasSearched] = useState(!!initialQuery);
  
  const [intent, setIntent] = useState({
    status: true,
    report: true,
    auth: true
  });

  useEffect(() => {
    setSearchText(initialQuery);
    setInputValue(initialQuery);
    setHasSearched(!!initialQuery);
  }, [initialQuery]);

  const handleSearch = () => {
    if (inputValue.trim()) {
      setSearchText(inputValue);
      setHasSearched(true);
    }
  };

  return (
    <div className="flex-1 h-full bg-[#F5F6F8] p-[24px] flex flex-col overflow-y-auto overflow-x-auto" data-ai-alt="资质查询页面">
      <div className="flex flex-col gap-[20px] min-w-[600px]">
        {/* 检索区域 */}
        <div className="bg-white rounded-[12px] p-[24px] shadow-sm flex flex-col gap-[16px]">
          <div className="flex items-center gap-[16px]">
            <span className="w-[70px] text-[#666666] text-[14px] shrink-0">检索对象:</span>
            <div className="flex-1 flex items-center border-[1px] border-gray-300 rounded-[4px] overflow-hidden focus-within:border-[#E2231A] transition-colors">
              <div className="px-[12px] text-[#999999]">
                <i className="fas fa-search"></i>
              </div>
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="输入商家 / 供应商 / 品牌 / 商品 / 订单编号"
                className="flex-1 py-[8px] text-[14px] outline-none text-[#333333] placeholder-[#B0B0B0]"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-[16px]">
            <span className="w-[70px] text-[#666666] text-[14px] shrink-0">检索意图:</span>
            <div className="flex-1 flex items-center gap-[24px]">
              <label className="flex items-center gap-[6px] text-[14px] cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={intent.status}
                  onChange={(e) => setIntent({...intent, status: e.target.checked})}
                  className="accent-[#1890FF] w-[14px] h-[14px]"
                /> 查询资质情况
              </label>
              <label className="flex items-center gap-[6px] text-[14px] cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={intent.report}
                  onChange={(e) => setIntent({...intent, report: e.target.checked})}
                  className="accent-[#1890FF] w-[14px] h-[14px]"
                /> 商品质检报告
              </label>
              <label className="flex items-center gap-[6px] text-[14px] cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={intent.auth}
                  onChange={(e) => setIntent({...intent, auth: e.target.checked})}
                  className="accent-[#1890FF] w-[14px] h-[14px]"
                /> 品牌授权文件
              </label>
            </div>
          </div>

          <div className="flex justify-end pt-[8px]">
            <button 
              onClick={handleSearch}
              className="px-[24px] py-[8px] bg-[#C8160E] text-white rounded-[4px] text-[14px] font-medium hover:bg-[#A3120B] transition-colors"
            >
              执行抓取
            </button>
          </div>
        </div>

        {/* 结果区域 */}
        {hasSearched && (
          <div className="flex flex-col gap-[20px]">
            {/* 关联资质情况 */}
            <div className="flex flex-col gap-[12px]">
              <div className="flex items-center gap-[8px]">
                <div className="w-[4px] h-[14px] bg-[#E2231A] rounded-full"></div>
                <h3 className="text-[15px] font-bold text-[#333333]">关联资质情况</h3>
              </div>
              <div className="bg-white rounded-[8px] p-[20px] border-[1px] border-gray-100 flex flex-col gap-[16px]">
                <div className="flex items-center justify-between pb-[16px] border-b-[1px] border-gray-100">
                  <div className="flex items-center gap-[12px]">
                    <span className="text-[15px] font-medium text-[#333333]">上海西门子工业自动化有限公司</span>
                    <span className="px-[8px] py-[2px] bg-[#F6FFED] text-[#52C41A] text-[12px] border-[1px] border-[#B7EB8F] rounded-[4px]">A级供应商</span>
                  </div>
                  <div className="text-[13px] text-[#999999]">
                    统一信用代码: 9****5
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-[24px]">
                  <div>
                    <div className="text-[13px] text-[#666666] mb-[4px]">营业执照有效期至</div>
                    <div className="text-[14px] text-[#333333]">2028-06-30 (正常)</div>
                  </div>
                  <div>
                    <div className="text-[13px] text-[#666666] mb-[4px]">历史综合评分</div>
                    <div className="text-[14px] font-medium text-[#E2231A]">4.9 分 / 5.0 分</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 授权与检测文件 */}
            <div className="flex flex-col gap-[12px]">
              <div className="flex items-center gap-[8px]">
                <div className="w-[4px] h-[14px] bg-[#E2231A] rounded-full"></div>
                <h3 className="text-[15px] font-bold text-[#333333]">授权与检测文件</h3>
              </div>
              <div className="flex flex-col gap-[12px]" data-ai-list="true">
                {/* 文件卡片 1 */}
                <div className="bg-white rounded-[8px] p-[16px] border-[1px] border-gray-100 flex items-center justify-between hover:shadow-sm transition-shadow">
                  <div className="flex items-center gap-[16px]">
                    <div className="w-[36px] h-[36px] bg-[#FFF1F0] rounded-[6px] flex items-center justify-center text-[#E2231A]">
                      <i className="fas fa-file-pdf text-[18px]"></i>
                    </div>
                    <div className="flex flex-col">
                      <div className="text-[14px] font-medium text-[#333333] mb-[4px]">西门子品牌官方授权书.pdf</div>
                      <div className="text-[12px] text-[#999999]">授权范围: 工控全线产品 • 2.4 MB</div>
                    </div>
                  </div>
                  <button className="text-[#E2231A] text-[13px] hover:bg-[#FFF1F0] px-[12px] py-[6px] rounded-[4px] transition-colors">
                    下载归档
                  </button>
                </div>
                
                {/* 文件卡片 2 */}
                <div className="bg-white rounded-[8px] p-[16px] border-[1px] border-gray-100 flex items-center justify-between hover:shadow-sm transition-shadow">
                  <div className="flex items-center gap-[16px]">
                    <div className="w-[36px] h-[36px] bg-[#FFF1F0] rounded-[6px] flex items-center justify-center text-[#E2231A]">
                      <i className="fas fa-file-pdf text-[18px]"></i>
                    </div>
                    <div className="flex flex-col">
                      <div className="text-[14px] font-medium text-[#333333] mb-[4px]">SKU-6008 轴承质量检测报告_2026版.pdf</div>
                      <div className="text-[12px] text-[#999999]">检测机构: 国家轴承质量监督检验中心 • 4.1 MB</div>
                    </div>
                  </div>
                  <button className="text-[#E2231A] text-[13px] hover:bg-[#FFF1F0] px-[12px] py-[6px] rounded-[4px] transition-colors">
                    下载归档
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BizQuery;
