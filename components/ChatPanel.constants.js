export const INDUSTRY_LIST = ['能源电力', '煤炭油气', '装备制造', '汽车制造', '电子电气', '冶金化工', '消费制造', '轨道交通', '工程建设', '区域制造', '海外业务'];

export const INDUSTRY_QUERY_BUBBLES = [
  '本年度华东国网10KV断路器品牌份额',
  '上季度华南风电变压器采购单价',
  '电力行业高压电缆年度均价',
  '全年全国电力高压电缆价格走势分析',
  '近半年华北地区防爆电气采购量走势',
  '当前国产工业机器人伺服电机市场占有率',
  '煤炭行业矿用输送带月度价格波动',
  '轨道交通信号系统年度中标金额预测',
  '海外市场光伏逆变器出口均价情况',
  '新能源汽车电池管理系统采购周期',
  '冶金行业特种耐火材料供应分布',
  '长三角消费电子包装耗材价格趋势'
];

export const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'assistant',
    content: '您好，我是工小采。请问今天需要什么帮助？您可以直接描述需求，或者通过下方快捷操作唤起对应面板。'
  },
  {
    id: 2,
    role: 'user',
    content: '我有一批设备维保的物料需要采购，有清单和图片，该怎么处理？'
  },
  {
    id: 3,
    role: 'assistant',
    content: '我已收到您的需求。针对您的物料清单和图片，推荐您使用以下专属工具进行处理：',
    actionCards: [
      {
        title: '实物识图',
        icon: 'fa-image',
        desc: '上传物料图片，AI自动识别型号并匹配库内商品。',
        buttonText: '前往识图',
        actionKey: 'imageSearch'
      },
      {
        title: '清单解析',
        icon: 'fa-file-excel',
        desc: '上传Excel格式BOM表，批量匹配并生成报价单。',
        buttonText: '前往解析',
        actionKey: 'bomParse'
      }
    ]
  },
  {
    id: 4,
    role: 'user',
    content: '帮我查一下订单 JD20260528000326 的信息'
  },
  {
    id: 5,
    role: 'assistant',
    content: '为您查询到该订单的数据，请点击下方卡片查看详细信息：',
    actionCards: [
      {
        title: '查看订单详情',
        icon: 'fa-box',
        desc: '订单编号: JD20260528000326',
        buttonText: '查看',
        actionKey: 'orderQuery',
        actionParams: { orderId: 'JD20260528000326' }
      }
    ]
  },
  {
    id: 6,
    role: 'user',
    content: '查一下订单 JD20260528000326 的物流'
  },
  {
    id: 7,
    role: 'assistant',
    content: '为您查询到该订单的物流信息，请点击下方卡片查看最新轨迹：',
    actionCards: [
      {
        title: '查看物流跟踪',
        icon: 'fa-truck',
        desc: '当前状态: 运输中 (京东物流)',
        buttonText: '查看轨迹',
        actionKey: 'logisticsTrace',
        actionParams: { orderId: 'JD20260528000326' }
      }
    ]
  },
  {
    id: 8,
    role: 'user',
    content: '那发票开出来了么？'
  },
  {
    id: 9,
    role: 'assistant',
    content: '为您查询到该订单的发票状态，请点击下方卡片查看详情并下载：',
    actionCards: [
      {
        title: '查看发票管理',
        icon: 'fa-file-invoice',
        desc: '发票状态: 已开票',
        buttonText: '查看发票',
        actionKey: 'invoiceManage',
        actionParams: { orderId: 'JD20260528000326' }
      }
    ]
  },
  {
    id: 10,
    role: 'user',
    content: '我想查询一下之前的退换货信息'
  },
  {
    id: 11,
    role: 'assistant',
    content: '您可以直接进入售后历史页面查询所有的退换货记录：',
    actionCards: [
      {
        title: '查看售后历史',
        icon: 'fa-history',
        desc: '查看所有退换货记录与进度',
        buttonText: '前往查询',
        actionKey: 'returnQuery'
      }
    ]
  },
  {
    id: 12,
    role: 'user',
    content: '这个订单 JD20260528000326 有点问题我要退货'
  },
  {
    id: 13,
    role: 'assistant',
    content: '为您跳转至该订单的退换货申请页面，部分基础信息已自动抓取并带入：',
    actionCards: [
      {
        title: '发起退换货',
        icon: 'fa-undo',
        desc: '订单编号: JD20260528000326',
        buttonText: '去申请',
        actionKey: 'returnAction',
        actionParams: { orderId: 'JD20260528000326' }
      }
    ]
  },
  {
    id: 14,
    role: 'user',
    content: '帮我查一下资质'
  },
  {
    id: 15,
    role: 'assistant',
    content: '好的，请问您想查什么资质？您可以直接进入资质查询页面自行检索：',
    actionCards: [
      {
        title: '资质查询',
        icon: 'fa-certificate',
        desc: '支持查询商家、品牌、商品的资质信息',
        buttonText: '去查询',
        actionKey: 'bizQuery'
      }
    ]
  },
  {
    id: 16,
    role: 'user',
    content: '查一下订单 JD20260528000326 的资质信息'
  },
  {
    id: 17,
    role: 'assistant',
    content: '为您查询到该订单相关的资质情况与授权检测文件，请点击下方卡片查看：',
    actionCards: [
      {
        title: '查看资质详情',
        icon: 'fa-certificate',
        desc: '订单: JD20260528000326',
        buttonText: '查看',
        actionKey: 'bizQuery',
        actionParams: { query: '订单 JD20260528000326' }
      }
    ]
  },
  {
    id: 18,
    role: 'user',
    content: '这款交流接触器能不能帮我比一下价格？'
  },
  {
    id: 19,
    role: 'assistant',
    content: '可以，我已基于当前采购规格锁定同品类候选商品，您可以点击下方入口进入比价分屏选择需要对比的商品：',
    actionCards: [
      {
        title: '交流接触器同品比价',
        icon: 'fa-balance-scale',
        desc: 'Top10 同品不同品牌推荐，支持选择 1-2 个商品对比',
        buttonText: '同品PK',
        actionKey: 'priceCompare'
      }
    ]
  }
];

export const RECOMMENDED_PRODUCTS = [
  { id: 'rec-1', skuId: '10009988776', name: '施耐德 Schneider 交流接触器 LC1D18M7C 220V', shopName: '施耐德京东自营专区', brand: '施耐德', specs: '18A 220V 1NO+1NC', quantity: 20, price: 128.00, deliveryTime: '预计明天(06月03日)送达', returnPolicy: '支持15天无理由换货', image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个白色工业交流接触器产品居中摆放在纯白背景上，带有清晰的接线端子和蓝色型号标识，专业工业品棚拍摄影风格，光线均匀，背景干净，适合企业采购系统商品推荐卡片展示，没有文字没有水印?width=512&height=512' },
  { id: 'rec-2', skuId: '10005544332', name: 'NSK 深沟球轴承 6204-2Z 高速静音电机轴承', shopName: 'NSK工业品旗舰店', brand: 'NSK', specs: '内径20 外径47 厚度14', quantity: 100, price: 35.50, deliveryTime: '预计明天(06月03日)送达', returnPolicy: '支持7天质量退换', image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个银色金属深沟球轴承产品居中摆放在纯白背景上，金属滚珠和内外圈结构清楚可见，专业工业品摄影风格，柔和棚拍光线，边缘锐利，适合企业采购系统商品卡片展示，没有文字没有水印?width=512&height=512' },
  { id: 'rec-3', skuId: '10008864219', name: '德力西 DZ47LE 漏电保护器 2P 32A 30mA', shopName: '德力西电气京东自营旗舰店', brand: '德力西', specs: '2P 32A 30mA', quantity: 30, price: 35.00, deliveryTime: '预计后天(06月04日)送达', returnPolicy: '支持15天换货', image: 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个白色工业漏电保护器产品居中摆放在纯白背景上，蓝色测试按钮和黑色开关细节清晰，专业工业电气元件商品摄影风格，光线柔和，画面简洁，适合企业采购卡片展示，没有文字没有水印?width=512&height=512' }
];

export const HOT_BEARING_COMPARE_PRODUCTS = [
  { id: 'bearing-1', name: 'NSK 深沟球轴承 6204-2Z 高速静音电机轴承', brand: 'NSK', specs: '内径 20mm 外径 47mm 厚度 14mm', price: '¥35.50', delivery: '次日达', shop: 'NSK 工业品旗舰店', tags: ['京东热销', '高速静音'] },
  { id: 'bearing-2', name: 'SKF 深沟球轴承 6204-2RS1 双面密封轴承', brand: 'SKF', specs: '内径 20mm 外径 47mm 橡胶密封', price: '¥42.80', delivery: '隔日达', shop: 'SKF 授权工业品店', tags: ['进口品牌', '密封防尘'] },
  { id: 'bearing-3', name: 'FAG 深沟球轴承 6204-C-2HRS 高转速轴承', brand: 'FAG', specs: '20mm × 47mm × 14mm 高转速', price: '¥39.90', delivery: '2 天内送达', shop: '舍弗勒工业旗舰店', tags: ['高转速', '稳定供货'] }
];

export const COMPARE_PRODUCT_IMAGE_MAP = {
  '正泰': 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个白色工业交流接触器产品居中摆放在纯白背景上，带有清晰的黑色触点结构和橙色按钮细节，专业工业电气元件棚拍摄影风格，光线均匀，背景纯白干净，适合企业采购系统商品卡片展示，没有文字没有水印?width=512&height=512',
  '德力西': 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个白色工业接触器产品居中摆放在纯白背景上，外壳有蓝色按钮和标准接线端子，专业工业控制元件商品摄影风格，柔和棚拍光线，主体清晰，适合采购确认卡片展示，没有文字没有水印?width=512&height=512',
  '天正': 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个小型白色低压交流接触器产品居中摆放在纯白背景上，结构紧凑端子清晰，专业工业电气元件棚拍摄影风格，光线干净均匀，画面简洁，适合企业采购商品列表展示，没有文字没有水印?width=512&height=512',
  '人民电器': 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个国产品牌工业交流接触器产品居中摆放在纯白背景上，白色外壳黑色底座和金属接线端子清晰可见，专业工业品摄影风格，背景简洁光线均匀，适合采购系统商品确认卡片，没有文字没有水印?width=512&height=512',
  '施耐德': 'https://l-api.jd.com/relay-aigc/design/image/prompt/一个灰白色工业交流接触器产品居中摆放在纯白背景上，带有绿色按钮和清晰端子结构，专业工业控制电气元件棚拍摄影风格，光线柔和，画面整洁，适合企业采购商品确认展示，没有文字没有水印?width=512&height=512'
};
