import React, { useState } from 'react';

const fallbackProductImage = 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个通用工业电气元件产品居中摆放在纯白背景上，外观干净清晰，带有基础接线端子和工业零件结构，专业工业品棚拍摄影风格，光线均匀，背景简洁，适合企业采购系统商品清单预览，没有文字没有水印?width=512&height=512';

const productImageMap = {
  '施耐德': 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个白色小型工业断路器产品居中摆放在纯白背景上，带有清晰的开关拨杆和工业电气端子结构，专业工业品棚拍摄影风格，光线均匀，背景干净，适合企业采购系统商品清单预览，没有文字没有水印?width=512&height=512',
  '西门子': 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个灰白色工业交流接触器产品居中摆放在纯白背景上，接线端子和按钮结构清楚可见，专业工业控制电气元件棚拍摄影风格，光线柔和，画面简洁，适合企业采购商品清单展示，没有文字没有水印?width=512&height=512',
  '德力西': 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个白色工业漏电保护器产品居中摆放在纯白背景上，蓝色测试按钮和黑色开关细节清晰，专业工业电气元件商品摄影风格，光线柔和，画面简洁，适合企业采购卡片展示，没有文字没有水印?width=512&height=512'
};

function resolveProductImage(product) {
  const text = `${product.name || ''}${product.model || ''}${product.brand || ''}`;
  const matchedKey = Object.keys(productImageMap).find(key => text.includes(key));
  return product.image || productImageMap[matchedKey] || fallbackProductImage;
}

function normalizeProduct(product, index) {
  const model = product.model || product.name || '工业品物料';
  return {
    id: product.id || `material-${index + 1}`,
    skuId: product.skuId || `AI-${String(index + 1).padStart(4, '0')}`,
    name: product.name || model,
    shopName: product.shopName || '京东工业品优选供应商',
    brand: product.brand || model.split(' ')[0] || '京东工业品',
    specs: product.specs || product.model || '待供应商确认',
    price: Number(product.price) || 0,
    quantity: Number(product.quantity) || 1,
    deliveryTime: product.deliveryTime || '预计 2 个工作日内送达',
    returnPolicy: product.returnPolicy || '支持质量问题退换',
    image: resolveProductImage(product)
  };
}

function PurchaseOrder({ initialProducts, initialAddress, onNavigate }) {
  const [payMethod, setPayMethod] = useState('online');
  const [remarks, setRemarks] = useState({});
  const currentAddress = initialAddress || {
    receiver: '张大伟',
    department: '采购部',
    phone: '138****5678',
    province: '北京市',
    district: '大兴区',
    street: '亦庄经济开发区',
    detail: '科创十一街 18 号院京东总部大楼',
    label: '默认'
  };

  const handleRemarkChange = (id, val) => {
    setRemarks(prev => ({ ...prev, [id]: val }));
  };

  const defaultProducts = [
    {
      id: '1001',
      skuId: '10005544332',
      name: 'NSK 深沟球轴承 6204-2Z 高速静音电机轴承',
      shopName: 'NSK工业品旗舰店',
      brand: 'NSK',
      specs: '内径20 外径47 厚度14',
      price: 35.50,
      quantity: 100,
      deliveryTime: '预计明天(06月03日)送达',
      returnPolicy: '支持7天无理由退货',
      image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一只银色高亮工业金属轴承，白色背景，工业风格，打光清晰?width=512&height=512'
    },
    {
      id: '1002',
      skuId: '10009988776',
      name: '施耐德 Schneider 交流接触器 LC1D18M7C 220V',
      shopName: '施耐德京东自营专区',
      brand: '施耐德(Schneider)',
      specs: '18A 220V 1NO+1NC',
      price: 128.00,
      quantity: 20,
      deliveryTime: '预计明天(06月03日)送达',
      returnPolicy: '支持15天无理由换货',
      image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个白色的工业交流接触器电气元件，施耐德风格，白色背景，清晰?width=512&height=512'
    }
  ];

  const mockProducts = (initialProducts && initialProducts.length > 0 ? initialProducts : defaultProducts).map((product, index) => normalizeProduct(product, index));
  const totalAmount = mockProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 50.00;
  const finalAmount = totalAmount - discount;

  const handleAddressEdit = () => {
    if (onNavigate) {
      onNavigate('addressEdit', { products: mockProducts, address: currentAddress });
    }
  };

  return (
    <div className="w-full h-full bg-[#F5F6F8] flex flex-col relative" data-ai-alt="采购下单页面">


      <div className="flex-1 overflow-auto p-[16px] pb-[100px] space-y-[16px]">
        
        {/* 收货信息块 */}
        <button type="button" onClick={handleAddressEdit} className="w-full bg-white rounded-[12px] p-[20px] shadow-sm flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors text-left" data-ai-alt="收货信息" data-action="go-addressEdit" data-module="addressEntry">
          <div className="flex items-start gap-[12px]" data-ai-alt="地址左侧">
            <div className="w-[32px] h-[32px] rounded-full bg-[#E2231A]/10 flex items-center justify-center text-[#E2231A] mt-[4px]" data-ai-alt="地址图标底">
              <i className="fas fa-map-marker-alt w-[16px] h-[16px] flex items-center justify-center" data-ai-alt="定位图标"></i>
            </div>
            <div data-ai-alt="地址文字">
              <div className="flex items-center gap-[12px] mb-[4px]" data-ai-alt="联系人信息">
                <span className="text-[16px] font-bold text-[#333333]" data-ai-alt="收货人">{currentAddress.receiver} ({currentAddress.department})</span>
                <span className="text-[14px] text-[#666666]" data-ai-alt="手机号">{currentAddress.phone}</span>
                <span className="px-[6px] py-[2px] bg-[#E2231A]/10 text-[#E2231A] text-[12px] rounded-[4px]" data-ai-alt="默认地址">{currentAddress.label || '默认'}</span>
              </div>
              <p className="text-[14px] text-[#666666]" data-ai-alt="地址详情">{currentAddress.province} {currentAddress.district} {currentAddress.street}{currentAddress.detail}</p>
            </div>
          </div>
          <i className="fas fa-chevron-right w-[16px] h-[16px] flex items-center justify-center text-[#999999]" data-ai-alt="进入箭头"></i>
        </button>

        {/* 订单商品表格块 */}
        <div className="bg-white rounded-[12px] p-[20px] shadow-sm flex flex-col min-w-0 max-w-full" data-ai-alt="订单明细">
          <h3 className="text-[16px] font-bold text-[#333333] mb-[16px] pb-[12px] border-b border-gray-100" data-ai-alt="清单标题">
            采购商品清单
          </h3>
          
          <div className="w-full max-w-full overflow-x-auto overflow-y-hidden" data-ai-clip="true" data-ai-alt="清单滚动区">
            <table className="w-full text-[14px] text-left border-collapse min-w-[1320px]" data-ai-alt="商品表格">
              <thead>
                <tr className="bg-gray-50 text-[#666666] border-y border-gray-200">
                  <th className="py-[12px] px-[16px] font-medium whitespace-nowrap">SKU ID</th>
                  <th className="py-[12px] px-[16px] font-medium whitespace-nowrap">商品预览</th>
                  <th className="py-[12px] px-[16px] font-medium min-w-[200px]">商品名称</th>
                  <th className="py-[12px] px-[16px] font-medium whitespace-nowrap">商家信息</th>
                  <th className="py-[12px] px-[16px] font-medium whitespace-nowrap">品牌</th>
                  <th className="py-[12px] px-[16px] font-medium whitespace-nowrap">参数规格</th>
                  <th className="py-[12px] px-[16px] font-medium whitespace-nowrap">数量</th>
                  <th className="py-[12px] px-[16px] font-medium whitespace-nowrap">单价</th>
                  <th className="py-[12px] px-[16px] font-medium whitespace-nowrap">配送时效预估</th>
                  <th className="py-[12px] px-[16px] font-medium whitespace-nowrap">退货权益</th>
                  <th className="py-[12px] px-[16px] font-medium min-w-[150px]">备注</th>
                </tr>
              </thead>
              <tbody data-ai-list="true">
                {mockProducts.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-[16px] px-[16px] text-[#333333]">{product.skuId}</td>
                    <td className="py-[16px] px-[16px]">
                      <img src={product.image} alt="商品图" onError={(e) => { e.currentTarget.src = fallbackProductImage; }} className="w-[60px] h-[60px] rounded-[6px] object-contain border border-gray-200 bg-white shrink-0" data-ai-alt="商品图片" />
                    </td>
                    <td className="py-[16px] px-[16px] text-[#333333] leading-[20px] min-w-[220px]">{product.name}</td>
                    <td className="py-[16px] px-[16px] text-[#666666]">{product.shopName}</td>
                    <td className="py-[16px] px-[16px] text-[#666666]">{product.brand}</td>
                    <td className="py-[16px] px-[16px] text-[#666666]">{product.specs}</td>
                    <td className="py-[16px] px-[16px] text-[#333333] font-medium">{product.quantity}</td>
                    <td className="py-[16px] px-[16px] text-[#333333] font-medium">¥{product.price.toFixed(2)}</td>
                    <td className="py-[16px] px-[16px] text-[#E2231A]">{product.deliveryTime}</td>
                    <td className="py-[16px] px-[16px] text-[#52C41A]">{product.returnPolicy}</td>
                    <td className="py-[16px] px-[16px]">
                      <input 
                        type="text"
                        placeholder="选填"
                        className="w-full bg-white border border-gray-200 rounded-[4px] px-[8px] py-[4px] text-[12px] outline-none focus:border-[#E2231A]/50"
                        value={remarks[product.id] || ''}
                        onChange={(e) => handleRemarkChange(product.id, e.target.value)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 支付与金额明细 */}
        <div className="bg-white rounded-[12px] p-[20px] shadow-sm" data-ai-alt="支付与金额明细">
          <h3 className="text-[16px] font-bold text-[#333333] mb-[16px]">支付方式</h3>
          <div className="flex gap-[12px] mb-[20px]">
            <button 
              onClick={() => setPayMethod('online')}
              className={`px-[20px] py-[8px] rounded-[6px] border ${payMethod === 'online' ? 'border-[#E2231A] text-[#E2231A] bg-[#E2231A]/5' : 'border-gray-200 text-[#666666] hover:border-[#E2231A]/50'} transition-colors`}
            >
              在线支付
            </button>
            <button 
              onClick={() => setPayMethod('corporate')}
              className={`px-[20px] py-[8px] rounded-[6px] border ${payMethod === 'corporate' ? 'border-[#E2231A] text-[#E2231A] bg-[#E2231A]/5' : 'border-gray-200 text-[#666666] hover:border-[#E2231A]/50'} transition-colors`}
            >
              企业转账
            </button>
          </div>

          <div className="border-t border-gray-100 pt-[16px] space-y-[12px]">
            <div className="flex justify-between text-[14px]">
              <span className="text-[#666666]">商品总额</span>
              <span className="text-[#333333]">¥{totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[14px]">
              <span className="text-[#666666]">运费</span>
              <span className="text-[#333333]">¥0.00</span>
            </div>
            <div className="flex justify-between text-[14px]">
              <span className="text-[#666666]">优惠抵扣</span>
              <span className="text-[#E2231A]">-¥{discount.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>

      {/* 底部吸底结算栏 */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-[24px] py-[16px] flex items-center justify-between shadow-[0_-4px_16px_rgba(0,0,0,0.05)] z-10" data-ai-alt="底部结算">
        <div className="flex items-baseline gap-[8px]">
          <span className="text-[14px] text-[#666666]">实付款：</span>
          <span className="text-[24px] font-bold text-[#E2231A]">¥{finalAmount.toFixed(2)}</span>
        </div>
        <button 
          className="bg-[#E2231A] hover:bg-[#C81623] text-white px-[32px] py-[12px] rounded-[8px] font-bold text-[16px] transition-colors shadow-md shadow-red-500/20"
          data-action="go-orderQuery"
        >
          立即支付
        </button>
      </div>
    </div>
  );
}

export default PurchaseOrder;
