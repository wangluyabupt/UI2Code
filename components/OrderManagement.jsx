import React, { useState, useEffect } from 'react';

function OrderManagement({ initialQuery = '', onNavigate }) {
  const [expandedRow, setExpandedRow] = useState(null);
  const [searchText, setSearchText] = useState(initialQuery);
  const [inputValue, setInputValue] = useState(initialQuery);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    setSearchText(initialQuery);
    setInputValue(initialQuery);
  }, [initialQuery]);

  const mockOrders = [
    { 
      id: 'JD20260528000326', 
      date: '2026-05-28 14:30', 
      status: '运输中', 
      statusColor: 'text-[#1890FF] bg-[#E6F7FF]', 
      amount: '¥ 274,950', 
      payStatus: '部分付款',
      skus: [
        { skuId: '10001234', brand: 'ABB', name: 'ABB 交流接触器 AF09-30-10-13', spec: 'AF09-30-10-13 100-250V', price: '¥ 125.00', qty: 200 },
        { skuId: '10005678', brand: '施耐德', name: '施耐德 断路器 A9F18216', spec: '2P 16A C型', price: '¥ 45.50', qty: 500 }
      ]
    },
    { 
      id: 'JD20260527000218', 
      date: '2026-05-27 09:15', 
      status: '已签收', 
      statusColor: 'text-[#52C41A] bg-[#F6FFED]', 
      amount: '¥ 20,670', 
      payStatus: '已付款',
      skus: [
        { skuId: '20008899', brand: '通用', name: '定制螺栓 M12*50', spec: 'M12*50 碳钢', price: '¥ 2.50', qty: 1000 }
      ]
    },
    { 
      id: 'JD20260525000165', 
      date: '2026-05-25 16:45', 
      status: '待发货', 
      statusColor: 'text-[#1890FF] bg-[#E6F7FF]', 
      amount: '¥ 25,600', 
      payStatus: '待付款',
      skus: [
        { skuId: '30004567', brand: 'SKF', name: '深沟球轴承 6205-2RS', spec: '6205-2RS', price: '¥ 15.00', qty: 100 }
      ]
    },
    { 
      id: 'JD20260520000156', 
      date: '2026-05-20 11:20', 
      status: '退换售后', 
      statusColor: 'text-[#1890FF] bg-[#E6F7FF]', 
      amount: '¥ 10,998', 
      payStatus: '已退款',
      skus: []
    },
    { 
      id: 'JD20260515000088', 
      date: '2026-05-15 08:00', 
      status: '已取消', 
      statusColor: 'text-[#999999] bg-[#F5F5F5]', 
      amount: '¥ 3,288', 
      payStatus: '无需付款',
      skus: []
    }
  ];

  const filteredOrders = mockOrders.filter(order => {
    const matchText = order.id.toLowerCase().includes(searchText.toLowerCase());
    let matchDate = true;
    const orderDate = order.date.substring(0, 10);
    if (startDate && orderDate < startDate) matchDate = false;
    if (endDate && orderDate > endDate) matchDate = false;
    return matchText && matchDate;
  });

  const toggleRow = (id) => {
    if (expandedRow === id) {
      setExpandedRow(null);
    } else {
      setExpandedRow(id);
    }
  };

  return (
    <div className="flex-1 h-full bg-[#F5F6F8] p-[24px] flex flex-col overflow-hidden" data-ai-alt="订单管理主容器">
      <div className="bg-white rounded-[12px] p-[20px] shadow-sm flex flex-col flex-1 overflow-hidden" data-ai-alt="订单面板内容">
        <div className="mb-[20px]" data-ai-alt="搜索栏区域">
          <div className="flex flex-wrap items-center justify-between gap-[12px] mb-[12px]">
            <div className="text-[14px] font-bold text-[#333333]">订单编号检索</div>
            <div className="flex items-center gap-[8px]" data-ai-alt="时间筛选区域">
              <span className="text-[13px] text-[#666666]">下单时间：</span>
              <div className="flex items-center border-[1px] border-gray-300 rounded-[4px] focus-within:border-[#E2231A] transition-colors bg-white px-[4px]">
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border-none outline-none py-[6px] px-[4px] text-[13px] text-[#333333] bg-transparent cursor-pointer w-[110px]"
                  data-ai-alt="开始日期选择框"
                />
                <span className="text-[#999999] text-[12px] px-[4px]">至</span>
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border-none outline-none py-[6px] px-[4px] text-[13px] text-[#333333] bg-transparent cursor-pointer w-[110px]"
                  data-ai-alt="结束日期选择框"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center border-[1px] border-gray-300 rounded-[4px] overflow-hidden focus-within:border-[#E2231A] transition-colors">
            <div className="px-[12px] text-[#999999]">
              <i className="fas fa-search"></i>
            </div>
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="输入订单编号查询"
              className="flex-1 py-[10px] text-[14px] outline-none text-[#333333] placeholder-[#B0B0B0]"
              data-ai-alt="订单搜索框"
            />
            <button 
              onClick={() => setSearchText(inputValue)}
              className="px-[24px] py-[10px] text-[#E2231A] font-medium border-l-[1px] border-gray-300 hover:bg-[#FEECEB] transition-colors"
            >
              查询
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-auto relative min-w-0" data-ai-alt="订单列表区域">
          <div className="min-w-[800px] flex flex-col gap-[12px] pb-[20px]" data-ai-list="true">
            {/* 表头 */}
            <div className="flex items-center px-[20px] py-[12px] text-[13px] text-[#666666] font-medium bg-[#FAFAFA] rounded-[6px]">
              <div className="w-[180px] shrink-0">订单编号</div>
              <div className="w-[140px] shrink-0">下单时间</div>
              <div className="w-[100px] shrink-0">订单状态</div>
              <div className="w-[120px] shrink-0">订单金额</div>
              <div className="w-[100px] shrink-0">付款状态</div>
              <div className="flex-1 text-right">操作</div>
            </div>
            
            {/* 列表项 */}
            {filteredOrders.map(order => (
              <div key={order.id} className="flex flex-col border-[1px] border-gray-200 rounded-[8px] bg-white hover:shadow-md transition-shadow" data-ai-alt="订单卡片">
                <div className="flex items-center px-[20px] py-[16px] text-[14px] text-[#333333]">
                  <div className="w-[180px] font-medium shrink-0">{order.id}</div>
                  <div className="w-[140px] text-[#666666] shrink-0">{order.date}</div>
                  <div className="w-[100px] shrink-0">
                    <span className={`px-[8px] py-[2px] rounded-[4px] text-[12px] ${order.statusColor}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="w-[120px] font-bold text-[#E2231A] shrink-0">{order.amount}</div>
                  <div className="w-[100px] text-[#666666] shrink-0">{order.payStatus}</div>
                  <div className="flex-1 flex items-center justify-end gap-[16px]">
                    <div className="flex items-center gap-[12px] text-[#E2231A]">
                      <button 
                        onClick={() => onNavigate && onNavigate('logisticsTrace', { orderId: order.id })}
                        className="hover:bg-[#FEECEB] p-[6px] rounded-[4px] transition-colors"
                        title="物流跟踪"
                        data-ai-alt="物流按钮"
                        data-action="go-logisticsTrace"
                      >
                        <i className="fas fa-truck"></i>
                      </button>
                      <button onClick={() => onNavigate && onNavigate('invoiceManage', { orderId: order.id })} className="hover:bg-[#FEECEB] p-[6px] rounded-[4px] transition-colors" title="发票管理" data-ai-alt="发票按钮" data-action="go-invoiceManage"><i className="fas fa-file-invoice"></i></button>
                      <button 
                        onClick={() => onNavigate && onNavigate('returnAction', { orderId: order.id })} 
                        className="hover:bg-[#FEECEB] p-[6px] rounded-[4px] transition-colors" 
                        title="退换货" 
                        data-ai-alt="退换货按钮" 
                        data-action="go-returnAction"
                      >
                        <i className="fas fa-undo"></i>
                      </button>
                    </div>
                    <div className="w-[1px] h-[14px] bg-gray-200"></div>
                    <button 
                      onClick={() => toggleRow(order.id)}
                      className="flex items-center gap-[4px] text-[#666666] hover:text-[#333333] text-[13px]"
                      data-ai-alt="展开收起按钮"
                    >
                      展开 <i className={`fas fa-chevron-${expandedRow === order.id ? 'up' : 'down'} text-[10px]`}></i>
                    </button>
                  </div>
                </div>

                {/* 展开的 SKU 区域 */}
                {expandedRow === order.id && order.skus.length > 0 && (
                  <div className="bg-[#FAFAFA] p-[16px] border-t-[1px] border-gray-100 flex flex-col gap-[12px] rounded-b-[8px]" data-ai-alt="子订单详情">
                    <div className="text-[12px] font-medium text-[#999999] px-[12px] flex">
                      <div className="w-[120px] shrink-0">SKU ID</div>
                      <div className="flex-1 min-w-[200px]">商品名称</div>
                      <div className="w-[100px] shrink-0">品牌</div>
                      <div className="w-[150px] shrink-0">参数规格</div>
                      <div className="w-[80px] shrink-0">数量</div>
                      <div className="w-[100px] shrink-0 text-right">单价</div>
                    </div>
                    {order.skus.map((sku, idx) => (
                      <div key={idx} className="flex items-center bg-white border-[1px] border-gray-100 p-[12px] rounded-[6px] text-[13px]">
                        <div className="w-[120px] shrink-0 text-[#666666]">{sku.skuId}</div>
                        <div className="flex-1 min-w-[200px] text-[#333333] font-medium truncate pr-[16px]" title={sku.name}>{sku.name}</div>
                        <div className="w-[100px] shrink-0 text-[#666666]">{sku.brand}</div>
                        <div className="w-[150px] shrink-0 text-[#999999] text-[12px] truncate pr-[16px]" title={sku.spec}>{sku.spec}</div>
                        <div className="w-[80px] shrink-0 text-[#666666]">{sku.qty}</div>
                        <div className="w-[100px] shrink-0 text-[#666666] text-right">{sku.price}</div>
                      </div>
                    ))}
                  </div>
                )}
                {expandedRow === order.id && order.skus.length === 0 && (
                  <div className="bg-[#FAFAFA] p-[24px] border-t-[1px] border-gray-100 text-center text-[#999999] text-[13px] rounded-b-[8px]">
                    暂无明细数据
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderManagement;
