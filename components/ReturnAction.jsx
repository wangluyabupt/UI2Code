import React, { useState, useEffect } from 'react';

function ReturnAction({ initialQuery = '', onNavigate }) {
  const [step, setStep] = useState(1);
  const [orderId, setOrderId] = useState(initialQuery || 'JD20260528000326');
  
  // 表单状态
  const [returnType, setReturnType] = useState('return'); // return, exchange
  const [returnScope, setReturnScope] = useState('part'); // all, part
  const [pickupMethod, setPickupMethod] = useState('door'); // door, self
  const [remark, setRemark] = useState('');
  
  useEffect(() => {
    if (initialQuery) setOrderId(initialQuery);
  }, [initialQuery]);

  // 模拟锁定的基础信息
  const orderInfo = {
    date: '2026-05-28',
    status: '已签收',
    amount: '¥ 274,950'
  };

  const productInfo = {
    name: '联想 ThinkPad E14',
    sku: 'JD-100023415',
    buyCount: 50,
    price: 5499
  };

  const [returnCount, setReturnCount] = useState(50);

  useEffect(() => {
    if (returnScope === 'all') {
      setReturnCount(productInfo.buyCount);
    }
  }, [returnScope, productInfo.buyCount]);

  const totalReturnAmount = (returnCount * productInfo.price).toLocaleString();
  const typePrefix = returnType === 'return' ? '退货' : '换货';

  return (
    <div className="flex-1 h-full bg-[#F5F6F8] p-[24px] flex flex-col overflow-y-auto" data-ai-alt="退换货申请页面">
      <div className="bg-white rounded-[12px] p-[24px] shadow-sm flex flex-col gap-[24px] relative min-w-[700px]">
        
        {/* 顶部附加操作栏（仅申请页显示） */}
        {step === 1 && (
          <div className="absolute top-[20px] right-[24px]">
            <button 
              onClick={() => onNavigate && onNavigate('returnQuery')}
              className="flex items-center gap-[6px] text-[#666666] hover:text-[#E2231A] transition-colors text-[14px]"
              data-action="go-returnQuery"
            >
              <i className="fas fa-history"></i>
              <span>售后历史</span>
            </button>
          </div>
        )}

        {step === 1 ? (
          <>
            {/* 第一步：填写申请表单 */}
            <div className="flex flex-col gap-[16px]">
              <h3 className="text-[16px] font-bold text-[#333333]">订单基础信息</h3>
              <div className="flex items-center justify-between bg-[#FAFAFA] p-[16px] rounded-[8px] text-[14px]">
                <div><span className="text-[#999999] block mb-[4px]">订单编号</span><span className="font-medium text-[#333333]">{orderId}</span></div>
                <div><span className="text-[#999999] block mb-[4px]">下单日期</span><span className="text-[#333333]">{orderInfo.date}</span></div>
                <div><span className="text-[#999999] block mb-[4px]">订单状态</span><span className="text-[#333333]">{orderInfo.status}</span></div>
                <div><span className="text-[#999999] block mb-[4px]">订单金额</span><span className="text-[#333333]">{orderInfo.amount}</span></div>
              </div>
            </div>

            <div className="w-full h-[1px] bg-gray-100"></div>

            {/* 售后类型 */}
            <div className="flex items-start gap-[24px] text-[14px]">
              <div className="w-[80px] shrink-0 text-[#333333] pt-[2px]"><span className="text-[#E2231A] mr-[4px]">*</span>售后类型</div>
              <div className="flex items-center gap-[32px]">
                <div className="flex items-center gap-[16px]">
                  <label className="flex items-center gap-[6px] cursor-pointer">
                    <input type="radio" name="returnType" checked={returnType === 'return'} onChange={() => setReturnType('return')} className="accent-[#1890FF] w-[16px] h-[16px]" /> 退货
                  </label>
                  <label className="flex items-center gap-[6px] cursor-pointer">
                    <input type="radio" name="returnType" checked={returnType === 'exchange'} onChange={() => setReturnType('exchange')} className="accent-[#1890FF] w-[16px] h-[16px]" /> 换货
                  </label>
                </div>
                <div className="w-[1px] h-[14px] bg-gray-300"></div>
                <div className="flex items-center gap-[16px]">
                  <label className="flex items-center gap-[6px] cursor-pointer">
                    <input type="radio" name="returnScope" checked={returnScope === 'all'} onChange={() => setReturnScope('all')} className="accent-[#1890FF] w-[16px] h-[16px]" /> 全单
                  </label>
                  <label className="flex items-center gap-[6px] cursor-pointer">
                    <input type="radio" name="returnScope" checked={returnScope === 'part'} onChange={() => setReturnScope('part')} className="accent-[#1890FF] w-[16px] h-[16px]" /> 部分
                  </label>
                </div>
              </div>
            </div>

            {/* 退换货产品 */}
            <div className="flex flex-col gap-[12px]">
              <div className="text-[14px] text-[#333333]"><span className="text-[#E2231A] mr-[4px]">*</span>{typePrefix}产品</div>
              <div className="border-[1px] border-gray-200 rounded-[8px] overflow-hidden">
                <div className="flex items-center px-[16px] py-[12px] bg-[#FAFAFA] text-[13px] text-[#999999]">
                  <div className="flex-1">商品明细</div>
                  <div className="w-[110px] text-center">{typePrefix}数量</div>
                </div>
                <div className="flex items-center px-[16px] py-[16px] text-[14px] border-t-[1px] border-gray-100">
                  <div className="flex-1 flex items-center gap-[12px]">
                    <input type="checkbox" defaultChecked disabled={returnScope === 'all'} className="accent-[#1890FF] w-[16px] h-[16px] cursor-pointer disabled:opacity-50" />
                    <div className="flex flex-col">
                      <span className="font-medium text-[#1890FF] cursor-pointer hover:underline">{productInfo.name}</span>
                      <span className="text-[12px] text-[#999999]">SKU: {productInfo.sku} | 购买数: {productInfo.buyCount}</span>
                    </div>
                  </div>
                  <div className="w-[120px] flex justify-end">
                    <div className={`flex items-center border-[1px] rounded-[4px] overflow-hidden w-[110px] ${returnScope === 'all' ? 'border-gray-200 bg-gray-50' : 'border-gray-300'}`}>
                      <button 
                        onClick={() => setReturnCount(Math.max(1, returnCount - 1))} 
                        disabled={returnScope === 'all' || returnCount <= 1}
                        className="w-[30px] py-[4px] bg-[#F5F6F8] border-r-[1px] border-gray-200 hover:bg-[#EAEAEA] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center text-[#666666]"
                      >
                        <i className="fas fa-minus text-[10px]"></i>
                      </button>
                      <input 
                        type="text" 
                        value={returnCount} 
                        disabled={returnScope === 'all'}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          if (!isNaN(val)) {
                            setReturnCount(Math.min(productInfo.buyCount, Math.max(1, val)));
                          } else if (e.target.value === '') {
                            setReturnCount('');
                          }
                        }}
                        onBlur={() => {
                          if (returnCount === '') setReturnCount(1);
                        }}
                        className="flex-1 w-0 text-center py-[4px] outline-none text-[13px] disabled:bg-gray-50 disabled:text-[#999999]"
                      />
                      <button 
                        onClick={() => setReturnCount(Math.min(productInfo.buyCount, returnCount + 1))} 
                        disabled={returnScope === 'all' || returnCount >= productInfo.buyCount}
                        className="w-[30px] py-[4px] bg-[#F5F6F8] border-l-[1px] border-gray-200 hover:bg-[#EAEAEA] disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center text-[#666666]"
                      >
                        <i className="fas fa-plus text-[10px]"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 退换货金额 */}
            <div className="flex items-center gap-[24px] text-[14px]">
              <div className="w-[80px] shrink-0 text-[#333333]">{typePrefix}金额</div>
              <div className="text-[20px] font-bold text-[#E2231A]">¥ {totalReturnAmount}</div>
            </div>

            {/* 取件方式 */}
            <div className="flex items-center gap-[24px] text-[14px]">
              <div className="w-[80px] shrink-0 text-[#333333]"><span className="text-[#E2231A] mr-[4px]">*</span>取件方式</div>
              <div className="flex items-center gap-[24px]">
                <label className="flex items-center gap-[6px] cursor-pointer">
                  <input type="radio" name="pickupMethod" checked={pickupMethod === 'door'} onChange={() => setPickupMethod('door')} className="accent-[#1890FF] w-[16px] h-[16px]" /> 上门取件
                </label>
                <label className="flex items-center gap-[6px] cursor-pointer">
                  <input type="radio" name="pickupMethod" checked={pickupMethod === 'self'} onChange={() => setPickupMethod('self')} className="accent-[#1890FF] w-[16px] h-[16px]" /> 自行寄回
                </label>
              </div>
            </div>

            {/* 备注 */}
            <div className="flex items-start gap-[24px] text-[14px]">
              <div className="w-[80px] shrink-0 text-[#333333] pt-[8px]">备注信息</div>
              <textarea 
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="请填写补充说明 (选填)"
                className="flex-1 h-[100px] p-[12px] border-[1px] border-gray-300 rounded-[8px] outline-none focus:border-[#E2231A] resize-none text-[14px] placeholder-[#B0B0B0]"
              />
            </div>

            {/* 操作按钮 */}
            <div className="flex justify-center pt-[12px]">
              <button 
                onClick={() => setStep(2)}
                className="px-[32px] py-[10px] bg-[#C8160E] text-white rounded-[6px] text-[14px] font-medium hover:bg-[#A3120B] transition-colors"
              >
                确认提交
              </button>
            </div>
          </>
        ) : (
          /* 第二步：预览页 */
          <div className="flex flex-col items-center py-[40px] px-[60px] gap-[40px]">
            <div className="flex flex-col items-center gap-[12px]">
              <i className="fas fa-file-invoice text-[48px] text-[#52C41A]"></i>
              <h2 className="text-[20px] font-bold text-[#333333]">售后申请单预览</h2>
            </div>

            <div className="w-full max-w-[600px] grid grid-cols-2 gap-y-[24px] gap-x-[40px] text-[14px]">
              <div className="flex gap-[16px]"><span className="text-[#999999] w-[70px] shrink-0">订单编号:</span><span className="text-[#333333]">{orderId}</span></div>
              <div className="flex gap-[16px]"><span className="text-[#999999] w-[70px] shrink-0">售后类型:</span><span className="text-[#333333]">{returnType === 'return' ? '退货' : '换货'} - {returnScope === 'all' ? '全单' : '部分'}</span></div>
              <div className="flex gap-[16px]"><span className="text-[#999999] w-[70px] shrink-0">{typePrefix}商品:</span><span className="text-[#333333]">{productInfo.name} × {returnCount}</span></div>
              <div className="flex gap-[16px]"><span className="text-[#999999] w-[70px] shrink-0">取件方式:</span><span className="text-[#333333]">{pickupMethod === 'door' ? '上门取件' : '自行寄回'}</span></div>
              <div className="flex gap-[16px]"><span className="text-[#999999] w-[70px] shrink-0">{typePrefix}金额:</span><span className="text-[#E2231A]">¥ {totalReturnAmount}</span></div>
              <div className="flex gap-[16px]"><span className="text-[#999999] w-[70px] shrink-0">备注:</span><span className="text-[#333333]">{remark || '无'}</span></div>
            </div>

            <div className="flex items-center gap-[16px] pt-[20px]">
              <button 
                onClick={() => setStep(1)}
                className="px-[24px] py-[10px] border-[1px] border-gray-300 bg-white text-[#666666] rounded-[6px] text-[14px] font-medium hover:bg-[#FAFAFA] transition-colors"
              >
                返回修改
              </button>
              <button 
                className="px-[24px] py-[10px] bg-[#FFF1F0] text-[#C8160E] rounded-[6px] text-[14px] font-medium hover:bg-[#FFEAE8] transition-colors"
              >
                存入草稿
              </button>
              <button 
                onClick={() => { alert('售后申请已提交！'); onNavigate && onNavigate('returnQuery'); }}
                className="px-[24px] py-[10px] bg-[#C8160E] text-white rounded-[6px] text-[14px] font-medium hover:bg-[#A3120B] transition-colors"
              >
                发起售后
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReturnAction;
