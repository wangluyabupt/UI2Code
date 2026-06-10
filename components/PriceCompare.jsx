import React, { useState } from 'react';

const originalCompareProduct = {
  id: 'origin-001',
  name: '原始推荐交流接触器 CJX2-2510',
  brand: '正泰',
  model: 'CJX2-2510 220V',
  price: '¥56.80',
  delivery: '次日达',
  shop: '京东工业官方自营',
  rating: '98.9%',
  tags: ['原始商品', '已推荐', '当前方案']
};

const compareProducts = [
  {
    id: 'pc-001',
    name: '工业级交流接触器 CJX2-2510',
    brand: '正泰',
    model: 'CJX2-2510 220V',
    price: '¥58.90',
    delivery: '次日达',
    shop: '京东工业官方自营',
    rating: '98.7%',
    tags: ['同品类', '自营', '现货']
  },
  {
    id: 'pc-002',
    name: '交流接触器 LC1 系列 25A',
    brand: '施耐德',
    model: 'LC1D25M7C 220V',
    price: '¥146.00',
    delivery: '隔日达',
    shop: '施耐德电气旗舰店',
    rating: '99.1%',
    tags: ['进口品牌', '质保 18 月']
  },
  {
    id: 'pc-003',
    name: '工业接触器 3P 25A 线圈 220V',
    brand: '德力西',
    model: 'CDC10-25 220V',
    price: '¥49.80',
    delivery: '次日达',
    shop: '德力西工业品自营专区',
    rating: '97.9%',
    tags: ['高性价比', '现货']
  },
  {
    id: 'pc-004',
    name: '小型交流接触器 25A 工业控制',
    brand: '人民电器',
    model: 'CJX2-2510 AC220V',
    price: '¥52.30',
    delivery: '2 天内送达',
    shop: '人民电器官方旗舰店',
    rating: '97.3%',
    tags: ['国产品牌', '批量优惠']
  },
  {
    id: 'pc-005',
    name: '交流接触器 25A 常开辅助触点',
    brand: '西门子',
    model: '3RT2026-1AP00',
    price: '¥189.00',
    delivery: '3 天内送达',
    shop: '西门子工业控制专区',
    rating: '99.4%',
    tags: ['高稳定', '原厂授权']
  },
  {
    id: 'pc-006',
    name: '控制接触器 25A 220V 工业型',
    brand: 'ABB',
    model: 'AX25-30-10-80',
    price: '¥172.50',
    delivery: '3 天内送达',
    shop: 'ABB 工业电气旗舰店',
    rating: '99.0%',
    tags: ['长寿命', '授权店']
  },
  {
    id: 'pc-007',
    name: '交流接触器 25A 电机控制用',
    brand: '天正',
    model: 'TGC1-2510 220V',
    price: '¥46.90',
    delivery: '次日达',
    shop: '天正电气自营店',
    rating: '96.8%',
    tags: ['经济款', '现货']
  },
  {
    id: 'pc-008',
    name: '低压接触器 25A 线圈电压 220V',
    brand: '良信',
    model: 'NDC1-2510',
    price: '¥61.20',
    delivery: '次日达',
    shop: '良信工业品旗舰店',
    rating: '98.2%',
    tags: ['国标认证', '售后快']
  },
  {
    id: 'pc-009',
    name: '电磁式交流接触器 25A 3 极',
    brand: '常熟开关',
    model: 'CK3-25 220V',
    price: '¥68.00',
    delivery: '2 天内送达',
    shop: '常熟开关工业专区',
    rating: '98.0%',
    tags: ['稳定供货', '工厂直发']
  },
  {
    id: 'pc-010',
    name: '交流接触器 25A 控制回路 220V',
    brand: '上海电器',
    model: 'CJX2-2501',
    price: '¥55.60',
    delivery: '次日达',
    shop: '上海电器官方店',
    rating: '97.5%',
    tags: ['同规格', '支持批采']
  }
];

function ProductCard({ product, checked, disabled, onToggle }) {
  return (
    <button onClick={() => onToggle(product.id)} className={`w-full bg-white border-[1px] rounded-[12px] px-[14px] py-[12px] flex items-center gap-[12px] text-left shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all ${checked ? 'border-[#E2231A] bg-[#FFF8F8]' : 'border-[#ECECEC] hover:border-[#F3B3AF]'} ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`} data-ai-alt="商品卡片">
      <div className="w-[54px] h-[54px] rounded-[10px] bg-gradient-to-br from-[#F7F8FA] to-[#ECEFF3] flex items-center justify-center shrink-0" data-ai-alt="商品图标">
        <i className="fas fa-bolt w-[22px] h-[22px] flex items-center justify-center text-[20px] text-[#E2231A]" data-ai-alt="电气图标"></i>
      </div>
      <div className="flex-1 min-w-0" data-ai-alt="商品信息">
        <div className="flex items-center gap-[8px] mb-[5px]" data-ai-alt="商品标题">
          <h4 className="text-[14px] font-bold text-[#333333] truncate" data-ai-alt="商品名称">{product.name}</h4>
          <span className="shrink-0 text-[11px] px-[6px] py-[2px] rounded-[4px] bg-[#FEECEB] text-[#E2231A]" data-ai-alt="品牌标签">{product.brand}</span>
        </div>
        <div className="flex items-center gap-[10px] text-[12px] text-[#777777] mb-[8px]" data-ai-alt="商品参数">
          <span data-ai-alt="商品型号">型号：{product.model}</span>
          <span data-ai-alt="配送时效">{product.delivery}</span>
          <span data-ai-alt="好评率">好评率 {product.rating}</span>
        </div>
        <div className="flex items-center gap-[6px]" data-ai-alt="标签组" data-ai-list="true">
          {product.tags.map(tag => (
            <span key={tag} className="text-[11px] px-[6px] py-[2px] rounded-[4px] bg-[#F5F6F8] text-[#666666]" data-ai-alt="商品标签">{tag}</span>
          ))}
        </div>
      </div>
      <div className="w-[88px] shrink-0 text-right" data-ai-alt="价格区域">
        <div className="text-[17px] font-bold text-[#E2231A]" data-ai-alt="商品价格">{product.price}</div>
        <div className="text-[11px] text-[#999999] mt-[4px] truncate" data-ai-alt="店铺名称">{product.shop}</div>
      </div>
      <div className={`w-[22px] h-[22px] rounded-full border-[2px] flex items-center justify-center shrink-0 transition-colors ${checked ? 'border-[#E2231A] bg-[#E2231A]' : 'border-[#CFCFCF] bg-white'}`} data-ai-alt="勾选图标">
        {checked && <i className="fas fa-check w-[12px] h-[12px] flex items-center justify-center text-[10px] text-white" data-ai-alt="选中图标"></i>}
      </div>
    </button>
  );
}

function PriceCompare({ onStartCompare, compareMode = 'withOriginal' }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [toastText, setToastText] = useState('');
  const hasOriginalProduct = compareMode !== 'noOriginal';
  const minSelectCount = hasOriginalProduct ? 1 : 2;
  const maxSelectCount = hasOriginalProduct ? 2 : 3;
  const visibleCompareProducts = hasOriginalProduct ? compareProducts.filter(item => item.brand !== originalCompareProduct.brand || item.model !== originalCompareProduct.model) : compareProducts;

  const showToast = (text) => {
    setToastText(text);
    setTimeout(() => setToastText(''), 1800);
  };

  const handleToggle = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(item => item !== id));
      return;
    }
    if (selectedIds.length >= maxSelectCount) {
      showToast(`最多只能勾选 ${maxSelectCount} 个对比对象`);
      return;
    }
    setSelectedIds(prev => [...prev, id]);
  };

  const handleStart = () => {
    if (selectedIds.length < minSelectCount) {
      showToast(`请至少勾选 ${minSelectCount} 个商品`);
      return;
    }
    const selectedProducts = visibleCompareProducts.filter(item => selectedIds.includes(item.id));
    const compareList = hasOriginalProduct ? [originalCompareProduct, ...selectedProducts] : selectedProducts;
    onStartCompare(compareList, { hasOriginal: hasOriginalProduct });
  };

  return (
    <div className="h-full bg-[#F7F8FA] flex flex-col relative" data-ai-alt="比价面板">
      <div className="px-[20px] py-[14px] bg-white border-b-[1px] border-[#F0F0F0] shrink-0" data-ai-alt="比价说明">
        <p className="text-[13px] text-[#666666] leading-[20px]" data-ai-alt="说明文案">{hasOriginalProduct ? '基于当前采购需求，为您推荐同品不同品牌 Top10 对比对象。请选择 1-2 个对象，系统会连同原始商品一起输出价格、履约与采购建议。' : '当前暂无原始商品参照，请从推荐列表中选择 2-3 个商品发起对比，系统将输出价格、履约与采购建议。'}</p>
        <div className="mt-[10px] flex items-center justify-between" data-ai-alt="选择状态">
          <span className="text-[12px] text-[#999999]" data-ai-alt="选择数量">已选择对比对象 {selectedIds.length} / {maxSelectCount}，实际对比 {hasOriginalProduct ? selectedIds.length + 1 : selectedIds.length} 个</span>
          <span className="text-[12px] text-[#E2231A]" data-ai-alt="推荐标识">Top10 推荐</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-[16px] py-[14px] flex flex-col gap-[12px]" data-ai-alt="商品列表" data-ai-list="true">
        {visibleCompareProducts.map(product => (
          <ProductCard key={product.id} product={product} checked={selectedIds.includes(product.id)} disabled={!selectedIds.includes(product.id) && selectedIds.length >= maxSelectCount} onToggle={handleToggle} />
        ))}
      </div>
      <div className="shrink-0 bg-white border-t-[1px] border-[#EEEEEE] p-[16px]" data-ai-alt="底部按钮区">
        <button onClick={handleStart} className="w-full h-[44px] rounded-[22px] bg-[#E2231A] hover:bg-[#C8160E] text-white text-[15px] font-bold shadow-[0_6px_16px_rgba(226,35,26,0.22)] transition-colors" data-ai-alt="开始对比按钮">开始对比</button>
      </div>
      {toastText && (
        <div className="absolute left-[50%] top-[72px] translate-x-[-50%] bg-[#333333] text-white text-[13px] px-[16px] py-[10px] rounded-[8px] shadow-[0_8px_24px_rgba(0,0,0,0.18)] z-30" data-ai-alt="提示弹窗">
          {toastText}
        </div>
      )}
    </div>
  );
}

export default PriceCompare;
