import React from 'react';

function Layout({ children }) {
  return (
    <div className="ai-glass-root flex flex-col h-screen text-[#333333] font-sans w-full overflow-hidden relative" data-ai-alt="主框架">
      <style>{`
        .ai-glass-root {
          background:
            radial-gradient(circle at 8% 12%, rgba(226, 35, 26, 0.22) 0, rgba(226, 35, 26, 0.08) 18%, transparent 34%),
            radial-gradient(circle at 88% 10%, rgba(255, 120, 92, 0.22) 0, rgba(255, 120, 92, 0.07) 20%, transparent 38%),
            radial-gradient(circle at 72% 78%, rgba(88, 120, 255, 0.15) 0, rgba(88, 120, 255, 0.06) 22%, transparent 42%),
            linear-gradient(135deg, #FFF7F6 0%, #FAFBFF 42%, #FFFFFF 100%);
        }

        .ai-grid-layer {
          background-image:
            linear-gradient(rgba(226, 35, 26, 0.075) 1px, transparent 1px),
            linear-gradient(90deg, rgba(226, 35, 26, 0.065) 1px, transparent 1px);
          background-size: 42px 42px;
          mask-image: radial-gradient(circle at center, rgba(0,0,0,0.9), rgba(0,0,0,0.18) 58%, transparent 82%);
          opacity: 0.55;
        }

        .ai-noise-layer {
          background:
            radial-gradient(circle at 20% 30%, rgba(255,255,255,0.45) 0 1px, transparent 1px),
            radial-gradient(circle at 80% 70%, rgba(226,35,26,0.16) 0 1px, transparent 1px);
          background-size: 34px 34px, 52px 52px;
          opacity: 0.32;
          mix-blend-mode: soft-light;
        }

        .ai-orb-red {
          width: 380px;
          height: 380px;
          left: -120px;
          top: -130px;
          background: radial-gradient(circle, rgba(226, 35, 26, 0.34), rgba(226, 35, 26, 0.08) 48%, transparent 72%);
          filter: blur(10px);
          animation: aiFloatA 12s ease-in-out infinite;
        }

        .ai-orb-blue {
          width: 340px;
          height: 340px;
          right: -90px;
          bottom: 6%;
          background: radial-gradient(circle, rgba(58, 106, 255, 0.18), rgba(58, 106, 255, 0.06) 48%, transparent 74%);
          filter: blur(12px);
          animation: aiFloatB 14s ease-in-out infinite;
        }

        .ai-orb-gold {
          width: 260px;
          height: 260px;
          right: 18%;
          top: -96px;
          background: radial-gradient(circle, rgba(255, 164, 96, 0.2), rgba(255, 164, 96, 0.07) 46%, transparent 72%);
          filter: blur(14px);
          animation: aiFloatC 15s ease-in-out infinite;
        }

        .ai-copilot-mark {
          position: absolute;
          right: 24px;
          top: 18px;
          z-index: 6;
          pointer-events: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 28px;
          padding: 0 12px;
          border-radius: 999px;
          color: rgba(226, 35, 26, 0.78);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          background: linear-gradient(135deg, rgba(255,255,255,0.66), rgba(255,255,255,0.28));
          border: 1px solid rgba(255,255,255,0.68);
          box-shadow: 0 10px 30px rgba(226,35,26,0.08), inset 0 1px 0 rgba(255,255,255,0.72);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .ai-copilot-dot {
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: #E2231A;
          box-shadow: 0 0 0 4px rgba(226,35,26,0.12), 0 0 18px rgba(226,35,26,0.65);
        }

        .ai-glass-scope {
          isolation: isolate;
        }

        .ai-glass-scope [data-ai-alt="历史对话侧边栏"],
        .ai-glass-scope [data-ai-alt="聊天面板"],
        .ai-glass-scope [data-ai-alt="右侧滑动面板区"] {
          background: rgba(255, 255, 255, 0.48) !important;
          backdrop-filter: blur(26px) saturate(150%);
          -webkit-backdrop-filter: blur(26px) saturate(150%);
          box-shadow: inset 1px 0 0 rgba(255,255,255,0.48), 0 18px 50px rgba(30, 36, 56, 0.08);
        }

        .ai-glass-scope [data-ai-alt="聊天头部"],
        .ai-glass-scope [data-ai-alt="底部操作与输入区"],
        .ai-glass-scope [data-ai-alt="面板头部"],
        .ai-glass-scope [data-ai-alt="顶部栏"] {
          background: rgba(255, 255, 255, 0.68) !important;
          backdrop-filter: blur(22px) saturate(155%);
          -webkit-backdrop-filter: blur(22px) saturate(155%);
          border-color: rgba(255,255,255,0.62) !important;
          box-shadow: 0 12px 34px rgba(30, 36, 56, 0.06), inset 0 1px 0 rgba(255,255,255,0.68);
        }

        .ai-glass-scope [data-ai-alt="订单管理主容器"],
        .ai-glass-scope [data-ai-alt="物流跟踪主容器"],
        .ai-glass-scope [data-ai-alt="发票管理主容器"],
        .ai-glass-scope [data-ai-alt="售后历史主容器"],
        .ai-glass-scope [data-ai-alt="退换货申请页面"],
        .ai-glass-scope [data-ai-alt="资质查询页面"],
        .ai-glass-scope [data-ai-alt="智能找货面板"],
        .ai-glass-scope [data-ai-alt="比价面板"],
        .ai-glass-scope [data-ai-alt="情报速递页面"],
        .ai-glass-scope [data-ai-alt="采购下单页面"],
        .ai-glass-scope [data-ai-alt="地址修改页"] {
          background: transparent !important;
        }

        .ai-glass-scope [data-ai-alt$="面板内容"],
        .ai-glass-scope [data-ai-alt="报价结果卡片"],
        .ai-glass-scope [data-ai-alt="历史记录模块"],
        .ai-glass-scope [data-ai-alt="筛选区"],
        .ai-glass-scope [data-ai-alt="订单明细"],
        .ai-glass-scope [data-ai-alt="收货信息"],
        .ai-glass-scope [data-ai-alt="支付与金额明细"],
        .ai-glass-scope [data-ai-alt="地址选择卡"],
        .ai-glass-scope [data-ai-alt="地址表单卡"],
        .ai-glass-scope [data-ai-alt="配送提示"],
        .ai-glass-scope [data-ai-alt="极简输入区"],
        .ai-glass-scope [data-ai-alt="比价说明"],
        .ai-glass-scope [data-ai-alt="底部按钮区"],
        .ai-glass-scope [data-ai-alt="检索区域"],
        .ai-glass-scope [data-ai-alt="结果卡片"],
        .ai-glass-scope [data-ai-alt="情报卡片"],
        .ai-glass-scope [data-ai-alt="助手头像"],
        .ai-glass-scope [data-ai-alt="消息气泡"],
        .ai-glass-scope [data-ai-alt="商品卡片"],
        .ai-glass-scope [data-ai-alt="订单卡片"],
        .ai-glass-scope [data-ai-alt="物流卡片"],
        .ai-glass-scope [data-ai-alt="发票卡片"],
        .ai-glass-scope [data-ai-alt="售后卡片"],
        .ai-glass-scope [data-ai-alt="推荐商品卡"],
        .ai-glass-scope [data-ai-alt="对比商品卡"] {
          background: linear-gradient(135deg, rgba(255,255,255,0.76), rgba(255,255,255,0.48)) !important;
          border-color: rgba(255,255,255,0.72) !important;
          backdrop-filter: blur(20px) saturate(155%);
          -webkit-backdrop-filter: blur(20px) saturate(155%);
          box-shadow:
            0 18px 46px rgba(31, 38, 66, 0.08),
            inset 0 1px 0 rgba(255,255,255,0.82);
        }

        .ai-glass-scope [data-ai-alt="消息气泡"] {
          position: relative;
          overflow: hidden;
        }

        .ai-glass-scope [data-ai-alt="消息气泡"]::after,
        .ai-glass-scope [data-ai-alt$="面板内容"]::after,
        .ai-glass-scope [data-ai-alt="情报卡片"]::after,
        .ai-glass-scope [data-ai-alt="订单卡片"]::after,
        .ai-glass-scope [data-ai-alt="物流卡片"]::after,
        .ai-glass-scope [data-ai-alt="发票卡片"]::after,
        .ai-glass-scope [data-ai-alt="售后卡片"]::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: inherit;
          background:
            linear-gradient(120deg, rgba(255,255,255,0.34), transparent 32%, rgba(226,35,26,0.055) 68%, transparent);
          opacity: 0.58;
        }

        .ai-glass-scope [data-ai-alt="助手头像"] {
          box-shadow: 0 0 0 5px rgba(226,35,26,0.08), 0 12px 28px rgba(226,35,26,0.28) !important;
        }

        .ai-glass-scope input,
        .ai-glass-scope textarea,
        .ai-glass-scope select {
          background-color: rgba(255,255,255,0.66) !important;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .ai-glass-scope button {
          transition-property: color, background-color, border-color, opacity, box-shadow, transform;
        }

        .ai-glass-scope button:hover {
          box-shadow: 0 10px 26px rgba(226,35,26,0.10);
        }

        .ai-glass-scope table,
        .ai-glass-scope thead,
        .ai-glass-scope tbody,
        .ai-glass-scope tr {
          border-color: rgba(255,255,255,0.62) !important;
        }

        .ai-glass-scope [data-ai-alt="右侧折叠展开按钮"],
        .ai-glass-scope [data-ai-alt="展开侧边栏"] {
          background: rgba(255,255,255,0.74) !important;
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-color: rgba(255,255,255,0.72) !important;
          box-shadow: 0 12px 30px rgba(30, 36, 56, 0.10);
        }

        .ai-glass-scope [data-ai-alt="欢迎主界面"] {
          position: relative;
        }

        .ai-glass-scope [data-ai-alt="欢迎主界面"]::before {
          content: "";
          position: absolute;
          width: 420px;
          height: 420px;
          left: 50%;
          top: 44%;
          transform: translate(-50%, -50%);
          border-radius: 999px;
          background: radial-gradient(circle, rgba(226,35,26,0.13), rgba(226,35,26,0.04) 42%, transparent 70%);
          filter: blur(8px);
          pointer-events: none;
        }

        @keyframes aiFloatA {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(28px, 24px, 0) scale(1.08); }
        }

        @keyframes aiFloatB {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-30px, -18px, 0) scale(1.06); }
        }

        @keyframes aiFloatC {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, 22px, 0) scale(1.05); }
        }
      `}</style>

      <div className="ai-orb-red absolute pointer-events-none rounded-full"></div>
      <div className="ai-orb-blue absolute pointer-events-none rounded-full"></div>
      <div className="ai-orb-gold absolute pointer-events-none rounded-full"></div>
      <div className="ai-grid-layer absolute inset-0 pointer-events-none"></div>
      <div className="ai-noise-layer absolute inset-0 pointer-events-none"></div>

      <div className="ai-copilot-mark">
        <span className="ai-copilot-dot"></span>
        AI POWERED
      </div>

      <main className="ai-glass-scope flex-1 overflow-hidden relative z-10" data-ai-alt="主体内容">
        {children}
      </main>
    </div>
  );
}

export default Layout;