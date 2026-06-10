import React from 'react';

function MyPurchaseSidebar() {
  return (
    <div className="flex-1 h-full bg-[#F5F6F8] p-[24px] flex flex-col gap-[20px] overflow-y-auto border-l-[1px] border-gray-200" data-ai-alt="我的采购侧边栏">
      <div className="bg-white rounded-[12px] p-[20px] shadow-sm flex flex-col gap-[16px]" data-ai-alt="报价结果卡片">
        <div className="flex items-center justify-between border-b-[1px] border-gray-100 pb-[12px]">
          <h3 className="text-[16px] font-bold">最新报价清单</h3>
          <span className="text-[12px] text-[#999999]">2026-05-29 生成</span>
        </div>
        <div className="flex flex-col gap-[8px]">
          <div className="flex justify-between text-[13px] p-[12px] bg-[#F9F9F9] rounded-[4px]">
            <span className="w-[40%]">深沟球轴承 6205-2RS</span>
            <span className="w-[20%]">¥ 15.00</span>
            <span className="w-[15%]">x 100</span>
            <span className="w-[25%] text-right text-[#E2231A] font-bold">¥ 1500.00</span>
          </div>
          <div className="flex justify-between text-[13px] p-[12px] bg-[#F9F9F9] rounded-[4px]">
            <span className="w-[40%]">交流接触器 CJX2-1810</span>
            <span className="w-[20%]">¥ 45.00</span>
            <span className="w-[15%]">x 20</span>
            <span className="w-[25%] text-right text-[#E2231A] font-bold">¥ 900.00</span>
          </div>
        </div>
        <div className="flex justify-between items-center mt-[8px]">
          <div>
            <span className="text-[12px] text-[#666666]">总计：</span>
            <span className="text-[20px] font-bold text-[#E2231A]">¥ 2400.00</span>
          </div>
          <div className="flex gap-[12px]">
            <button className="px-[16px] py-[8px] border-[1px] border-gray-300 rounded-[4px] text-[14px]">生成采购单</button>
            <button className="px-[16px] py-[8px] bg-[#E2231A] text-white rounded-[4px] text-[14px]">一键提交需求</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[12px] p-[20px] shadow-sm flex-1 flex flex-col" data-ai-alt="历史记录模块">
        <h3 className="text-[16px] font-bold mb-[16px]">历史采购记录</h3>
        <div className="flex flex-col gap-[12px] flex-1 overflow-y-auto" data-ai-list="true">
          {[1, 2, 3].map(item => (
            <div key={item} className="p-[16px] border-[1px] border-gray-100 rounded-[8px] flex justify-between items-center hover:bg-[#F9F9F9] transition-colors">
              <div className="flex flex-col gap-[4px]">
                <span className="text-[14px] font-medium">工厂二期设备维保物料一批</span>
                <span className="text-[12px] text-[#999999]">单号: PO-202605{item}4 • 共 15 项</span>
              </div>
              <button className="text-[13px] text-[#E2231A] border-[1px] border-[#E2231A] px-[12px] py-[4px] rounded-[16px]">复用清单</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyPurchaseSidebar;
