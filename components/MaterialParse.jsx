import React, { useState, useEffect } from 'react';

// 模块级缓存，保留页面切换前的数据
let _cachedState = {
  parsedData: [],
  inputValue: '',
  showWarning: false,
  activeTab: '产品图找品'
};

function MaterialParse({ onClose, onFullScreen, isFullScreen, onNavigate }) {
  const [activeTab, setActiveTab] = useState(_cachedState.activeTab);
  const [searchType, setSearchType] = useState('');
  const [parsing, setParsing] = useState(false);
  const [parsedData, setParsedData] = useState(_cachedState.parsedData);
  const [showWarning, setShowWarning] = useState(_cachedState.showWarning);
  const [inputValue, setInputValue] = useState(_cachedState.inputValue);
  const [expandedPkId, setExpandedPkId] = useState(null);
  const [showUnconfirmedModal, setShowUnconfirmedModal] = useState(false);
  const [selectedPkItems, setSelectedPkItems] = useState({});
  const [aiNotice, setAiNotice] = useState('');

  useEffect(() => {
    _cachedState.parsedData = parsedData;
    _cachedState.inputValue = inputValue;
    _cachedState.showWarning = showWarning;
    _cachedState.activeTab = activeTab;
  }, [parsedData, inputValue, showWarning, activeTab]);

  const handleQuantityChange = (id, value) => {
    const normalizedValue = Math.max(1, Number(value) || 1);
    setParsedData(prev => prev.map(item => item.id === id ? { ...item, quantity: normalizedValue } : item));
  };

  const handleTogglePk = (itemId, pkIndex) => {
    setSelectedPkItems(prev => {
      const current = prev[itemId] || [];
      if (current.includes(pkIndex)) {
        return { ...prev, [itemId]: current.filter(i => i !== pkIndex) };
      } else {
        return { ...prev, [itemId]: [...current, pkIndex] };
      }
    });
  };

  const handleAskAI = (itemId) => {
    const count = (selectedPkItems[itemId] || []).length;
    if (count === 0) {
      setAiNotice('请先勾选商品');
      return;
    }
    setAiNotice('已发送指令：请对比已选的 ' + count + ' 个商品的发货时间、售后服务等信息。');
  };

  const cardDataMap = {
    '工程图找品': [
      {
        id: 'e1',
        image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一张机械零件的CAD工程图纸居中显示?width=512&height=512',
        text: '"根据工程图纸拆解物料清单"',
        tag: 'AI找产品'
      }
    ],
    '产品图找品': [
      {
        id: 'p1',
        image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个工业包装纸箱居中摆放在纯白背景上?width=512&height=512',
        text: '"帮我能做图中商品的供应商"',
        tag: 'AI找供应商'
      },
      {
        id: 'p2',
        image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一组南孚电池居中摆放在纯白背景上?width=512&height=512',
        text: '"我需要和图中型号相同的商品"',
        tag: 'AI找产品'
      },
      {
        id: 'p3',
        image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个SATA世达手电钻居中摆放在纯白背景上?width=512&height=512',
        text: '"我需要图中的商品"',
        tag: 'AI找产品'
      }
    ],
    'BOM单找品': [
      {
        id: 'b1',
        image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个Excel表格图标带有数据清单示意纯白背景?width=512&height=512',
        text: '"上传BOM清单批量解析采购物料"',
        tag: 'AI找产品'
      }
    ]
  };

  const handleParse = (text = '') => {
    if (text) setInputValue(text);
    setParsing(true);
    setShowWarning(false);
    setTimeout(() => {
      setParsedData([
        { id: 'mp-1', skuId: '10008865231', model: '施耐德 iC65N 1P C16A', name: '施耐德 Schneider 小型断路器 iC65N 1P C16A', shopName: '施耐德京东自营专区', brand: '施耐德', specs: '1P C16A 6kA', unit: '个', quantity: 10, status: '已确认', price: 24.50, deliveryTime: '预计明天(06月04日)送达', returnPolicy: '支持15天质量换货', image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个白色小型工业断路器产品居中摆放在纯白背景上，带有清晰的开关拨杆和工业电气端子结构，专业工业品棚拍摄影风格，光线均匀，背景干净，适合企业采购系统商品清单预览，没有文字没有水印?width=512&height=512', isDeleted: false },
        { id: 'mp-2', skuId: '10009974682', model: '西门子 交流接触器 3RT2015', name: '西门子 Siemens 交流接触器 3RT2015 工业控制器件', shopName: '西门子工业品旗舰店', brand: '西门子', specs: '3RT2015 220V 控制线圈', unit: '台', quantity: 5, status: '待确认', price: 112.00, deliveryTime: '预计后天(06月05日)送达', returnPolicy: '支持7天质量退换', image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个灰白色工业交流接触器产品居中摆放在纯白背景上，接线端子和按钮结构清楚可见，专业工业控制电气元件棚拍摄影风格，光线柔和，画面简洁，适合企业采购商品清单展示，没有文字没有水印?width=512&height=512', isDeleted: false },
        { id: 'mp-3', skuId: '10008864219', model: '德力西 漏电保护器 DZ47LE', name: '德力西 DZ47LE 漏电保护器 2P 32A 30mA', shopName: '德力西电气京东自营旗舰店', brand: '德力西', specs: '2P 32A 30mA', unit: '个', quantity: 20, status: '已确认', price: 35.00, deliveryTime: '预计明天(06月04日)送达', returnPolicy: '支持15天质量换货', image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个白色工业漏电保护器产品居中摆放在纯白背景上，蓝色测试按钮和黑色开关细节清晰，专业工业电气元件商品摄影风格，光线柔和，画面简洁，适合企业采购卡片展示，没有文字没有水印?width=512&height=512', isDeleted: false },
      ]);
      setShowWarning(true);
      setParsing(false);
    }, 1500);
  };

  const handleConfirmItem = (id) => {
    setParsedData(prev => prev.map(item => item.id === id ? { ...item, status: '已确认' } : item));
  };

  const handleDeleteItem = (id) => {
    setParsedData(prev => prev.map(item => item.id === id ? { ...item, isDeleted: true } : item));
  };

  const handleReplaceItem = (id, newPk) => {
    setParsedData(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          name: newPk.productName,
          price: newPk.price,
          brand: newPk.brand,
          specs: newPk.specs,
          status: '待确认',
        };
      }
      return item;
    }));
  };

  const handlePlaceOrder = () => {
    const hasUnconfirmed = parsedData.some(item => !item.isDeleted && item.status === '待确认');
    if (hasUnconfirmed) {
      setShowUnconfirmedModal(true);
    } else {
      if (onNavigate) onNavigate('placeOrder', { products: parsedData.filter(i => !i.isDeleted), source: 'materialParse' });
    }
  };

  return (
    <div className="w-full h-full bg-[#F7F8FA] flex flex-col relative" data-ai-alt="智能找货面板">
      {/* 头部 */}
      

      <div className="flex-1 overflow-y-auto flex flex-col">
        {/* 第一行：标签 */}
        <div className="bg-white px-[16px] border-b-[1px] border-[#EAEAEA]">
          <div className="flex items-center gap-[24px]">
            {['工程图找品', '产品图找品', 'BOM单找品'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-[12px] text-[15px] font-medium transition-colors relative ${activeTab === tab ? 'text-[#333333]' : 'text-[#999999] hover:text-[#666666]'}`}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[32px] h-[2px] bg-[#FF9900] rounded-full"></div>}
              </button>
            ))}
          </div>
        </div>

        <div className="p-[16px] flex flex-col gap-[16px]">
          {/* 第二区块：卡片流 */}
          <div className="flex gap-[16px] overflow-x-auto pb-[4px] snap-x" data-ai-list="true">
            {cardDataMap[activeTab].map(item => (
              <button
                key={item.id}
                onClick={() => handleParse(item.text)}
                className="shrink-0 w-[240px] p-[12px] bg-gradient-to-br from-[#FFF0F0] to-[#FFFAFA] rounded-[8px] flex flex-col gap-[12px] border-[1px] border-[#FFE8E8] text-left hover:shadow-md transition-shadow snap-start"
              >
                <div className="w-[80px] h-[80px] bg-white rounded-[4px] self-start flex items-center justify-center border-[1px] border-[#EEEEEE]">
                  <img src={item.image} alt="示例" className="max-w-full max-h-full object-contain" />
                </div>
                <p className="text-[14px] text-[#333333] font-medium leading-snug">{item.text}</p>
                <div className="mt-auto flex items-center justify-between text-[#999999] w-full">
                  <span className="text-[13px]">{item.tag}</span>
                  <i className="fas fa-arrow-circle-right text-[#FF9900] text-[18px]"></i>
                </div>
              </button>
            ))}
            <div className="shrink-0 flex items-center justify-center w-[40px]">
              <button className="w-[32px] h-[32px] rounded-full bg-white shadow-sm flex items-center justify-center text-[#999999] hover:text-[#333333]">
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </div>

          {/* 上传与输入面板 */}
          <div className="bg-[#FAFBFC] p-[20px] rounded-[12px] border-[1px] border-dashed border-[#CCCCCC] flex flex-col gap-[16px]">
            <div className="flex items-center gap-[12px]">
              <div className="flex-1 h-[44px] bg-white rounded-[8px] flex items-center px-[16px] shadow-sm border-[1px] border-[#EAEAEA]">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && searchType && handleParse(inputValue)}
                  placeholder="手动输入物料名称、型号或粘贴清单内容..." 
                  className="w-full h-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-[#333333] text-[14px] placeholder-[#999999]" 
                />
                <button className="text-[#999999] hover:text-[#0055FF]">
                  <i className="fas fa-microphone"></i>
                </button>
              </div>
              <button 
                onClick={() => handleParse(inputValue)}
                disabled={!searchType}
                className={`h-[44px] px-[24px] text-white text-[14px] font-medium rounded-[8px] transition-colors shrink-0 shadow-sm ${searchType ? 'bg-[#FF9900] hover:bg-[#E68A00]' : 'bg-[#CCCCCC] cursor-not-allowed'}`}
              >
                立即解析
              </button>
            </div>

            <div className="relative flex items-end min-h-[80px]">
              <div className="flex items-center gap-[24px] pl-[4px] pb-[4px]">
                <label className="flex items-center gap-[6px] cursor-pointer">
                  <input 
                    type="radio" 
                    name="searchType" 
                    value="整机" 
                    checked={searchType === '整机'} 
                    onChange={() => setSearchType('整机')} 
                    className="w-[14px] h-[14px] text-[#FF9900] cursor-pointer"
                  />
                  <span className="text-[13px] text-[#666666]">找整机</span>
                </label>
                <label className="flex items-center gap-[6px] cursor-pointer">
                  <input 
                    type="radio" 
                    name="searchType" 
                    value="零件" 
                    checked={searchType === '零件'} 
                    onChange={() => setSearchType('零件')} 
                    className="w-[14px] h-[14px] text-[#FF9900] cursor-pointer"
                  />
                  <span className="text-[13px] text-[#666666]">找零件</span>
                </label>
              </div>

              <div className="absolute left-1/2 bottom-0 -translate-x-1/2 flex justify-center gap-[48px] items-center">
                <button className="flex flex-col items-center gap-[10px] text-[#666666] hover:text-[#0055FF] transition-colors">
                  <div className="w-[48px] h-[48px] rounded-full bg-white shadow-sm border-[1px] border-[#EAEAEA] flex items-center justify-center hover:border-[#0055FF] hover:bg-[#F0F5FF]">
                    <i className="fas fa-cloud-upload-alt text-[20px] text-[#0055FF]"></i>
                  </div>
                  <span className="text-[13px] font-medium">上传文件 / 图片</span>
                </button>
                <button className="flex flex-col items-center gap-[10px] text-[#666666] hover:text-[#FF9900] transition-colors">
                  <div className="w-[48px] h-[48px] rounded-full bg-white shadow-sm border-[1px] border-[#EAEAEA] flex items-center justify-center hover:border-[#FF9900] hover:bg-[#FFF8F0]">
                    <i className="fas fa-camera text-[20px] text-[#FF9900]"></i>
                  </div>
                <span className="text-[13px] font-medium">拍照识别</span>
              </button>
            </div>
          </div>
          </div>


          {/* 结果区 */}
          {parsing ? (
            <div className="flex-1 min-h-[200px] flex flex-col items-center justify-center gap-[12px] text-[#999999]">
              <i className="fas fa-circle-notch fa-spin text-[28px] text-[#FF9900]"></i>
              <span className="text-[14px]">正在通过 AI 极速解析...</span>
            </div>
          ) : parsedData.length > 0 ? (
            <div className="flex flex-col gap-[12px] bg-white p-[16px] rounded-[12px] border-[1px] border-[#EAEAEA] min-w-0" data-ai-alt="结果卡片">
              <div className="flex items-center justify-between" data-ai-alt="结果标题">
                <span className="text-[15px] font-bold text-[#333333]" data-ai-alt="结果数量">解析结果 ({parsedData.length}项)</span>
              </div>
              <div className="border-[1px] border-[#EAEAEA] rounded-[8px] overflow-x-auto overflow-y-hidden max-w-full" data-ai-alt="结果表格区" data-ai-clip="true">
                <table className="w-full min-w-[760px] text-left border-collapse" data-ai-alt="解析表格">
                  <thead className="bg-[#F8F9FA] text-[#666666] text-[13px]">
                    <tr>
                      <th className="py-[10px] px-[12px] font-medium border-b-[1px] border-[#EAEAEA]">物料名称</th>
                      <th className="py-[10px] px-[12px] font-medium border-b-[1px] border-[#EAEAEA]">规格参数</th>
                      <th className="py-[10px] px-[12px] font-medium border-b-[1px] border-[#EAEAEA]">需求单位</th>
                      <th className="py-[10px] px-[12px] font-medium border-b-[1px] border-[#EAEAEA]">采购数量</th>
                      <th className="py-[10px] px-[12px] font-medium border-b-[1px] border-[#EAEAEA]">状态</th>
                      <th className="py-[10px] px-[12px] font-medium border-b-[1px] border-[#EAEAEA]">操作</th>
                    </tr>
                  </thead>
                  <tbody className="text-[13px] text-[#333333]">
                    {parsedData.map(item => (
                      <React.Fragment key={item.id}>
                        <tr className={`hover:bg-[#F9F9F9] ${item.isDeleted ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
                          <td className="py-[12px] px-[12px] border-b-[1px] border-[#EAEAEA] max-w-[200px] truncate" title={item.name}>{item.name}</td>
                          <td className="py-[12px] px-[12px] border-b-[1px] border-[#EAEAEA]">{item.specs}</td>
                          <td className="py-[12px] px-[12px] border-b-[1px] border-[#EAEAEA] text-[#666666]">{item.unit}</td>
                          <td className="py-[12px] px-[12px] border-b-[1px] border-[#EAEAEA]">
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={e => handleQuantityChange(item.id, e.target.value)}
                              className="w-[72px] h-[30px] px-[8px] rounded-[6px] border-[1px] border-[#D9D9D9] bg-white text-[13px] text-[#333333] outline-none focus:border-[#E2231A] focus:ring-[1px] focus:ring-[#FFE4E0]"
                              data-ai-alt="采购数量"
                            />
                          </td>
                          <td className="py-[12px] px-[12px] border-b-[1px] border-[#EAEAEA]">
                            <span className={`px-[6px] py-[2px] rounded-[4px] ${item.status === '已确认' ? 'bg-[#F6FFED] text-[#52C41A] border-[#B7EB8F]' : 'bg-[#FFF2E8] text-[#FA8C16] border-[#FFD591]'} border-[1px] text-[12px]`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="py-[12px] px-[12px] border-b-[1px] border-[#EAEAEA]">
                            <div className="flex gap-[12px] text-[#0055FF]">
                              {item.status !== '已确认' && (
                                <button onClick={() => handleConfirmItem(item.id)} className="hover:underline">确认</button>
                              )}
                              <button onClick={() => setExpandedPkId(expandedPkId === item.id ? null : item.id)} className="hover:underline">
                                {expandedPkId === item.id ? '收起PK' : '同品PK'}
                              </button>
                              <button onClick={() => handleDeleteItem(item.id)} className="hover:underline text-[#E2231A]">删除</button>
                            </div>
                          </td>
                        </tr>
                        {expandedPkId === item.id && !item.isDeleted && (
                          <tr className="bg-[#FAFAFA]">
                            <td colSpan={6} className="p-[16px] border-b-[1px] border-[#EAEAEA]">
                              <div className="bg-white p-[16px] rounded-[8px] border-[1px] border-[#EAEAEA] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                                <div className="flex items-center justify-between mb-[12px]">
                                  <h4 className="text-[14px] font-bold text-[#333333]"><i className="fas fa-balance-scale text-[#E2231A] mr-[6px]"></i>同品PK详情</h4>
                                  <span className="text-[12px] text-[#999999]">AI 为您找到 3 款同类比价商品</span>
                                </div>
                                <div className="flex gap-[16px]">
                                  {[
                                    { name: '供应商A自营', tag: '价格最低', price: item.price * 0.85, delivery: '后天送达', productName: `正泰 交流接触器 NXC系列`, brand: '正泰', specs: item.specs },
                                    { name: '供应商B优选', tag: '时效最快', price: item.price * 0.95, delivery: '明日送达', productName: `施耐德 电动机控制接触器 LC1D`, brand: '施耐德', specs: item.specs },
                                    { name: '供应商C专营', tag: '品质认证', price: item.price * 1.05, delivery: '明日送达', productName: `西门子 Sirius 工业接触器`, brand: '西门子', specs: item.specs }
                                  ].map((pk, idx) => {
                                    const isSelected = (selectedPkItems[item.id] || []).includes(idx);
                                    return (
                                    <div key={idx} onClick={() => handleTogglePk(item.id, idx)} className={`flex-1 p-[12px] border-[1px] ${isSelected ? 'border-[#E2231A] bg-[#FFF5F5]' : 'border-[#F0F0F0] bg-[#FFFBFB]'} rounded-[6px] hover:border-[#E2231A] hover:shadow-sm transition-all cursor-pointer flex flex-col relative`}>
                                      <div className="flex justify-between items-center mb-[8px]">
                                        <div className="flex items-center gap-[6px]">
                                          <div className={`w-[16px] h-[16px] rounded-[2px] border-[1px] flex items-center justify-center shrink-0 transition-colors ${isSelected ? 'border-[#E2231A] bg-[#E2231A]' : 'border-[#CCCCCC] bg-white'}`} data-ai-alt="勾选框">
                                            {isSelected && <i className="fas fa-check text-[10px] text-white" data-ai-alt="选中图标"></i>}
                                          </div>
                                          <span className="text-[10px] px-[4px] py-[2px] bg-[#FFE4E0] text-[#E2231A] rounded-[4px]">{pk.tag}</span>
                                        </div>
                                        <span className="text-[12px] text-[#666666]"><i className="fas fa-truck mr-[4px]"></i>{pk.delivery}</span>
                                      </div>
                                      <div className="font-medium text-[13px] text-[#333333] mb-[6px] line-clamp-2" title={pk.productName}>{pk.productName}</div>
                                      <div className="flex items-center gap-[6px] mb-[6px]">
                                        <span className="text-[12px] text-[#999999] truncate" title={pk.specs}>规格: {pk.specs}</span>
                                      </div>
                                      <div className="flex justify-between items-end mt-auto pt-[8px]">
                                        <div className="text-[18px] text-[#E2231A] font-bold">¥{pk.price.toFixed(2)}</div>
                                        <button onClick={(e) => { e.stopPropagation(); handleReplaceItem(item.id, pk); }} className="text-[12px] text-[#0055FF] hover:underline font-medium z-10">替换</button>
                                      </div>
                                    </div>
                                  );
                                  })}
                                </div>
                                <div className="mt-[12px] flex justify-between items-center bg-[#F9F9F9] p-[10px] rounded-[6px] border-[1px] border-[#EAEAEA]">
                                  <span className="text-[12px] text-[#666666]">已选择 {(selectedPkItems[item.id] || []).length} 个商品用于对比</span>
                                  <div className="flex gap-[12px]">
                                    <button onClick={() => handleAskAI(item.id)} className={`px-[16px] py-[6px] rounded-[4px] border-[1px] text-[12px] font-medium transition-colors ${(selectedPkItems[item.id] || []).length > 0 ? 'border-[#E2231A] text-[#E2231A] bg-white hover:bg-[#FFF5F5]' : 'border-[#EAEAEA] text-[#999999] bg-transparent cursor-not-allowed'}`} data-ai-alt="AI对比">
                                      <i className="fas fa-balance-scale mr-[6px]"></i>AI对比
                                    </button>
                                    <button onClick={() => handleAskAI(item.id)} className={`px-[16px] py-[6px] rounded-[4px] text-[12px] font-medium transition-colors ${(selectedPkItems[item.id] || []).length > 0 ? 'bg-[#E2231A] text-white hover:bg-[#C8160E]' : 'bg-[#EAEAEA] text-[#999999] cursor-not-allowed'}`} data-ai-alt="批量询问AI">
                                      <i className="fas fa-robot mr-[6px]"></i>批量询问AI
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-end mt-[8px]" data-ai-alt="底部操作">
                <button 
                  onClick={handlePlaceOrder} 
                  className="px-[24px] py-[10px] bg-[#E2231A] text-white text-[14px] font-medium rounded-[8px] hover:bg-[#D01F16] shadow-md transition-colors"
                >
                  去下单
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {aiNotice && (
        <div className="absolute right-[24px] bottom-[24px] z-40 max-w-[360px] px-[16px] py-[10px] rounded-[8px] bg-[#333333] text-white text-[13px] shadow-[0_4px_16px_rgba(0,0,0,0.18)] flex items-center gap-[8px]" data-ai-alt="AI提示">
          <i className="fas fa-info-circle w-[14px] h-[14px] flex items-center justify-center" data-ai-alt="提示图标"></i>
          <span data-ai-alt="提示文案">{aiNotice}</span>
          <button onClick={() => setAiNotice('')} className="ml-[4px] w-[18px] h-[18px] flex items-center justify-center rounded-full hover:bg-white/10" data-ai-alt="关闭提示">
            <i className="fas fa-times w-[10px] h-[10px] flex items-center justify-center text-[10px]" data-ai-alt="关闭图标"></i>
          </button>
        </div>
      )}

      {/* 待确认拦截弹窗 */}
      {showUnconfirmedModal && (
        <div className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center">
          <div className="bg-white rounded-[12px] w-[360px] p-[24px] flex flex-col gap-[16px] shadow-lg">
            <div className="flex items-center gap-[12px]">
              <i className="fas fa-exclamation-circle text-[24px] text-[#FA8C16]"></i>
              <h3 className="text-[16px] font-bold text-[#333333]">无法直接下单</h3>
            </div>
            <p className="text-[14px] text-[#666666] leading-relaxed">
              当前解析结果中存在<span className="text-[#FA8C16] font-medium px-[4px]">待确认</span>的物料。请先确认其规格参数是否无误，或直接将其删除后再进行下单操作。
            </p>
            <div className="flex justify-end mt-[8px]">
              <button 
                onClick={() => setShowUnconfirmedModal(false)}
                className="px-[20px] py-[8px] bg-[#FA8C16] text-white text-[14px] font-medium rounded-[6px] hover:bg-[#D46B08] transition-colors"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MaterialParse;
