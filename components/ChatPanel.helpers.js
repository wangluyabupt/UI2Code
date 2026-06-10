import { COMPARE_PRODUCT_IMAGE_MAP } from './ChatPanel.constants';

export const buildIndustryReport = (query, industry) => {
  let core = '';
  let table = null;
  let supplement = '';
  let suggestions = [];
  if (query.includes('品牌份额') || query.includes('品牌偏好')) {
    core = '2025 年华东国网 10KV 真空断路器采购中，人民电器份额位居第一，头部 3 品牌占比超 65%';
    table = {
      headers: ['品牌名称', '采购份额占比', '采购金额区间'],
      rows: [
        ['人民电器', '32%', '¥2800 万～3100 万'],
        ['正泰电器', '21%', '¥1800 万～2000 万'],
        ['施耐德', '14%', '¥1200 万～1400 万'],
        ['其他品牌', '33%', '¥2800 万～3200 万']
      ]
    };
    supplement = '国产品牌在华东国网招标中占比超 80%，进口品牌仅在高压重点项目中占比较高';
    suggestions = ['同品类价位对标', '同行业趋势', '同区域竞品调研'];
  } else if (query.includes('单价') || query.includes('采购价') || query.includes('价位')) {
    core = '上季度华南风电行业风机专用变压器同行采购均价集中在 ¥11.8 万～15.6 万，头部企业采购成本较行业中位低 12%';
    table = {
      headers: ['企业分层', '采购单价区间', '占行业比例'],
      rows: [
        ['头部 20% 企业', '¥11.8 万～13.2 万', '28%'],
        ['行业中位企业', '¥13.3 万～14.5 万', '47%'],
        ['中小长尾企业', '¥14.6 万～15.6 万', '25%']
      ]
    };
    supplement = '头部企业因集中采购规模优势，单价显著低于行业平均水平';
    suggestions = ['同品类历史走势', '同品牌其他产品', '同行业区域对比'];
  } else if (query.includes('走势') || query.includes('趋势') || query.includes('涨跌') || query.includes('预测') || query.includes('预判')) {
    core = '过去一年全国高压电缆价格整体呈震荡上行趋势，全年均价涨幅 8.7%，预计下季度价格维持平稳';
    table = {
      headers: ['统计月份', '平均单价(/米)', '环比涨跌'],
      rows: [
        ['2025 年 1 月', '¥186', '+2.1%'],
        ['2025 年 2 月', '¥182', '-2.2%'],
        ['2025 年 3 月', '¥191', '+4.9%'],
        ['2025 年 4 月', '¥195', '+2.1%']
      ]
    };
    supplement = '建议下半年预算按均价 ¥195~200 / 米编制，预留 5% 价格波动空间';
    suggestions = ['品类年度预算参考', '上下游配件行情', '异地同行业数据'];
  } else {
    core = '已为您检索相关行业数据，建议您补充统计周期、分析区域或具体品类，以便输出更精准的结构化报告';
    table = null;
    supplement = '可参考下方推荐问题进一步发起调研';
    suggestions = ['电力器材年度成本', '电网设备品牌偏好', '风电变压器单价'];
  }
  return { core, table, supplement, suggestions, industry: industry || '' };
};

export const getQueryOrderId = (text) => {
  const matched = text.match(/[A-Z]{1,4}\d{8,18}/i);
  return matched ? matched[0].toUpperCase() : '';
};

export const getQuickQueryTarget = (text) => {
  const orderId = getQueryOrderId(text);
  if (text.includes('物流') || text.includes('快递') || text.includes('配送') || text.includes('轨迹')) {
    return { key: 'logisticsTrace', params: orderId ? { orderId } : {}, label: '物流跟踪' };
  }
  if (text.includes('发票') || text.includes('开票') || text.includes('票据')) {
    return { key: 'invoiceManage', params: orderId ? { orderId } : {}, label: '发票管理' };
  }
  if (text.includes('售后') || text.includes('退货') || text.includes('换货') || text.includes('维修') || text.includes('退款')) {
    return { key: 'returnQuery', params: orderId ? { orderId } : {}, label: '售后历史' };
  }
  return { key: 'orderQuery', params: orderId ? { orderId } : {}, label: '订单管理' };
};

export const getGeneralInputActionCards = (text) => {
  const orderId = getQueryOrderId(text) || 'JD20260528000326';
  if (text.includes('物流') || text.includes('快递') || text.includes('配送') || text.includes('轨迹')) {
    return {
      content: `已为您匹配到订单 ${orderId} 的物流跟踪入口，点击卡片可查看最新配送轨迹。`,
      cards: [{ title: '查看物流跟踪', icon: 'fa-truck', desc: '当前状态: 运输中｜承运商: 京东物流', buttonText: '查看轨迹', actionKey: 'logisticsTrace', actionParams: { orderId } }]
    };
  }
  if (text.includes('发票') || text.includes('开票') || text.includes('票据')) {
    return {
      content: `已为您匹配到订单 ${orderId} 的发票管理入口，点击卡片可查看开票状态与下载文件。`,
      cards: [{ title: '查看发票管理', icon: 'fa-file-invoice', desc: '发票状态: 已开票｜支持下载', buttonText: '查看发票', actionKey: 'invoiceManage', actionParams: { orderId } }]
    };
  }
  if (text.includes('售后') || text.includes('退货') || text.includes('换货') || text.includes('维修') || text.includes('退款')) {
    return {
      content: `已为您匹配到订单 ${orderId} 的售后查询入口，点击卡片可查看退换货记录与处理进度。`,
      cards: [{ title: '查看售后历史', icon: 'fa-history', desc: '查看退换货记录、退款状态与售后进度', buttonText: '前往查询', actionKey: 'returnQuery', actionParams: { orderId } }]
    };
  }
  if (text.includes('找货') || text.includes('物料') || text.includes('清单') || text.includes('型号') || text.includes('匹配商品')) {
    return {
      content: '已为您匹配到智能找货入口，点击卡片可进入物料解析与商品匹配流程。',
      cards: [{ title: '智能找货', icon: 'fa-layer-group', desc: '支持物料描述、型号、清单解析与商品推荐', buttonText: '去找货', actionKey: 'materialParse' }]
    };
  }
  if (text.includes('订单') || text.includes('查单') || text.includes('订单号')) {
    return {
      content: `已为您匹配到订单 ${orderId} 的订单管理入口，点击卡片可查看订单状态、金额和后续操作。`,
      cards: [{ title: '查看订单管理', icon: 'fa-box', desc: `订单编号: ${orderId}`, buttonText: '查看订单', actionKey: 'orderQuery', actionParams: { orderId } }]
    };
  }
  return null;
};

export const getCompareCardTitle = (text) => {
  const cleanedText = text.replace(/帮我|对比|比价|一下|这款|这个|商品|产品|采购|需要|想要|价格|能不能|可以/g, '').replace(/[，。！？、\s]/g, '').trim();
  return `${cleanedText.slice(0, 12) || '工业品'}同品比价`;
};

export const normalizeCompareProductForOrder = (product, index) => {
  const priceValue = Number(String(product.price || '').replace('¥', '')) || 0;
  return {
    id: `compare-final-${product.id || index}`,
    skuId: product.skuId || `JDIC${String(index + 1).padStart(6, '0')}`,
    name: product.name,
    shopName: product.shopName || product.shop || '京东工业品优选供应商',
    brand: product.brand,
    specs: product.specs || product.model,
    quantity: product.quantity || 20,
    price: priceValue,
    deliveryTime: product.deliveryTime || product.delivery || '预计 2 个工作日内送达',
    returnPolicy: product.returnPolicy || '支持质量问题退换',
    image: product.image || COMPARE_PRODUCT_IMAGE_MAP[product.brand] || COMPARE_PRODUCT_IMAGE_MAP['正泰']
  };
};

export const getCompareFinalProducts = (userInput, products) => {
  if (!products || !products.length) return [];
  const normalizedInput = userInput.toLowerCase();
  const matchedProducts = products.filter(item => {
    const text = `${item.name || ''} ${item.brand || ''} ${item.model || ''}`.toLowerCase();
    return normalizedInput.includes((item.brand || '').toLowerCase()) || normalizedInput.includes((item.model || '').toLowerCase()) || normalizedInput.includes((item.name || '').toLowerCase()) || text.includes(normalizedInput);
  });
  const selectedProducts = matchedProducts.length > 0 ? matchedProducts : [products.reduce((prev, current) => (Number(String(current.price || '').replace('¥', '')) < Number(String(prev.price || '').replace('¥', '')) ? current : prev), products[0])];
  return selectedProducts.map((item, index) => normalizeCompareProductForOrder(item, index));
};
