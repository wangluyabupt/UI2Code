import React, { useState } from 'react';

const defaultAddress = {
  receiver: '张大伟',
  department: '采购部',
  phone: '138****5678',
  province: '北京市',
  city: '北京市',
  district: '大兴区',
  street: '亦庄经济开发区',
  detail: '科创十一街 18 号院京东总部大楼',
  label: '公司',
  isDefault: true
};

const addressCandidates = [
  {
    id: 'addr-1',
    receiver: '张大伟',
    phone: '138****5678',
    address: '北京市 大兴区 亦庄经济开发区 科创十一街 18 号院京东总部大楼',
    label: '公司',
    active: true
  },
  {
    id: 'addr-2',
    receiver: '刘*',
    phone: '139****2316',
    address: '上海市 嘉定区 江桥镇 华江公路采购中心',
    label: '仓库',
    active: false
  }
];

function AddressEdit({ initialAddress, products, onNavigate }) {
  const mergedAddress = { ...defaultAddress, ...(initialAddress || {}) };
  const [formData, setFormData] = useState(mergedAddress);
  const [selectedId, setSelectedId] = useState('addr-1');

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const goBackToOrder = () => {
    if (onNavigate) {
      onNavigate('placeOrder', { products: products || [], address: formData }, { replace: true });
    }
  };

  return (
    <div className="w-full h-full bg-[#F5F6F8] flex flex-col relative" data-ai-alt="地址修改页">
      <div className="flex-1 overflow-y-auto px-[24px] py-[20px] pb-[104px]" data-ai-alt="地址内容区" data-ai-clip="true">
        <div className="max-w-[960px] mx-auto flex flex-col gap-[16px]" data-ai-alt="地址主容器">
          <div className="bg-white rounded-[12px] shadow-sm p-[20px] flex flex-col gap-[14px]" data-ai-alt="地址选择卡">
            <div className="flex items-center justify-between" data-ai-alt="选择标题行">
              <div className="flex items-center gap-[8px]" data-ai-alt="选择标题">
                <i className="fas fa-location-dot w-[18px] h-[18px] flex items-center justify-center text-[#E2231A]" data-ai-alt="定位图标"></i>
                <h3 className="text-[16px] font-bold text-[#333333]" data-ai-alt="标题文字">常用收货地址</h3>
              </div>
              <button className="text-[13px] text-[#E2231A] hover:text-[#C81623]" data-ai-alt="新增地址" data-module="newAddressBtn" type="button">
                新增地址
              </button>
            </div>
            <div className="flex flex-col gap-[10px]" data-ai-list="true" data-ai-alt="地址列表">
              {addressCandidates.map(item => (
                <button key={item.id} type="button" onClick={() => setSelectedId(item.id)} className={`w-full text-left rounded-[10px] border-[1px] px-[16px] py-[14px] flex items-start justify-between transition-colors ${selectedId === item.id ? 'border-[#E2231A] bg-[#FFF7F6]' : 'border-gray-200 bg-white hover:border-[#E2231A]/40'}`} data-ai-alt="地址选项" data-module="addressCard">
                  <div className="flex flex-col gap-[6px]" data-ai-alt="地址文字">
                    <div className="flex items-center gap-[8px]" data-ai-alt="联系人行">
                      <span className="text-[15px] font-bold text-[#333333]" data-ai-alt="联系人">{item.receiver}</span>
                      <span className="text-[13px] text-[#666666]" data-ai-alt="联系电话">{item.phone}</span>
                      <span className="px-[6px] py-[2px] bg-[#F2F3F5] text-[#666666] text-[12px] rounded-[4px]" data-ai-alt="地址标签">{item.label}</span>
                      {item.active && <span className="px-[6px] py-[2px] bg-[#E2231A]/10 text-[#E2231A] text-[12px] rounded-[4px]" data-ai-alt="默认标签">默认</span>}
                    </div>
                    <p className="text-[13px] text-[#666666] leading-[20px]" data-ai-alt="地址详情">{item.address}</p>
                  </div>
                  <i className={`fas ${selectedId === item.id ? 'fa-circle-check text-[#E2231A]' : 'fa-circle text-[#D8D8D8]'} w-[18px] h-[18px] flex items-center justify-center mt-[2px]`} data-ai-alt="选择状态"></i>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[12px] shadow-sm p-[20px] flex flex-col gap-[18px]" data-ai-alt="地址表单卡">
            <div className="flex items-center justify-between pb-[14px] border-b-[1px] border-gray-100" data-ai-alt="表单标题行">
              <h3 className="text-[16px] font-bold text-[#333333]" data-ai-alt="表单标题">编辑收货信息</h3>
              <span className="text-[12px] text-[#999999]" data-ai-alt="安全提示">信息已脱敏展示</span>
            </div>

            <div className="flex flex-col gap-[16px]" data-ai-alt="表单区域">
              <div className="flex gap-[16px]" data-ai-alt="联系人表单行">
                <label className="flex-1 flex flex-col gap-[8px]" data-ai-alt="姓名字段">
                  <span className="text-[13px] text-[#666666]" data-ai-alt="姓名标题">收货人</span>
                  <input value={formData.receiver} onChange={(e) => updateField('receiver', e.target.value)} className="h-[40px] rounded-[8px] border-[1px] border-gray-200 px-[12px] text-[14px] text-[#333333] outline-none focus:border-[#E2231A]" data-ai-alt="姓名输入" />
                </label>
                <label className="flex-1 flex flex-col gap-[8px]" data-ai-alt="部门字段">
                  <span className="text-[13px] text-[#666666]" data-ai-alt="部门标题">部门</span>
                  <input value={formData.department} onChange={(e) => updateField('department', e.target.value)} className="h-[40px] rounded-[8px] border-[1px] border-gray-200 px-[12px] text-[14px] text-[#333333] outline-none focus:border-[#E2231A]" data-ai-alt="部门输入" />
                </label>
                <label className="flex-1 flex flex-col gap-[8px]" data-ai-alt="电话字段">
                  <span className="text-[13px] text-[#666666]" data-ai-alt="电话标题">联系电话</span>
                  <input value={formData.phone} onChange={(e) => updateField('phone', e.target.value)} className="h-[40px] rounded-[8px] border-[1px] border-gray-200 px-[12px] text-[14px] text-[#333333] outline-none focus:border-[#E2231A]" data-ai-alt="电话输入" />
                </label>
              </div>

              <div className="flex gap-[16px]" data-ai-alt="区域表单行">
                <label className="flex-1 flex flex-col gap-[8px]" data-ai-alt="省份字段">
                  <span className="text-[13px] text-[#666666]" data-ai-alt="省份标题">省份</span>
                  <select value={formData.province} onChange={(e) => updateField('province', e.target.value)} className="h-[40px] rounded-[8px] border-[1px] border-gray-200 px-[12px] text-[14px] text-[#333333] outline-none focus:border-[#E2231A] bg-white" data-ai-alt="省份选择">
                    <option value="北京市" data-ai-alt="北京选项">北京市</option>
                    <option value="上海市" data-ai-alt="上海选项">上海市</option>
                    <option value="广东省" data-ai-alt="广东选项">广东省</option>
                  </select>
                </label>
                <label className="flex-1 flex flex-col gap-[8px]" data-ai-alt="城市字段">
                  <span className="text-[13px] text-[#666666]" data-ai-alt="城市标题">城市</span>
                  <select value={formData.city} onChange={(e) => updateField('city', e.target.value)} className="h-[40px] rounded-[8px] border-[1px] border-gray-200 px-[12px] text-[14px] text-[#333333] outline-none focus:border-[#E2231A] bg-white" data-ai-alt="城市选择">
                    <option value="北京市" data-ai-alt="北京城项">北京市</option>
                    <option value="上海市" data-ai-alt="上海城项">上海市</option>
                    <option value="广州市" data-ai-alt="广州城项">广州市</option>
                  </select>
                </label>
                <label className="flex-1 flex flex-col gap-[8px]" data-ai-alt="区县字段">
                  <span className="text-[13px] text-[#666666]" data-ai-alt="区县标题">区县</span>
                  <select value={formData.district} onChange={(e) => updateField('district', e.target.value)} className="h-[40px] rounded-[8px] border-[1px] border-gray-200 px-[12px] text-[14px] text-[#333333] outline-none focus:border-[#E2231A] bg-white" data-ai-alt="区县选择">
                    <option value="大兴区" data-ai-alt="大兴选项">大兴区</option>
                    <option value="朝阳区" data-ai-alt="朝阳选项">朝阳区</option>
                    <option value="嘉定区" data-ai-alt="嘉定选项">嘉定区</option>
                  </select>
                </label>
              </div>

              <div className="flex gap-[16px]" data-ai-alt="街道表单行">
                <label className="w-[280px] flex flex-col gap-[8px]" data-ai-alt="街道字段">
                  <span className="text-[13px] text-[#666666]" data-ai-alt="街道标题">街道 / 园区</span>
                  <input value={formData.street} onChange={(e) => updateField('street', e.target.value)} className="h-[40px] rounded-[8px] border-[1px] border-gray-200 px-[12px] text-[14px] text-[#333333] outline-none focus:border-[#E2231A]" data-ai-alt="街道输入" />
                </label>
                <label className="flex-1 flex flex-col gap-[8px]" data-ai-alt="详细字段">
                  <span className="text-[13px] text-[#666666]" data-ai-alt="详细标题">详细地址</span>
                  <input value={formData.detail} onChange={(e) => updateField('detail', e.target.value)} className="h-[40px] rounded-[8px] border-[1px] border-gray-200 px-[12px] text-[14px] text-[#333333] outline-none focus:border-[#E2231A]" data-ai-alt="详细输入" />
                </label>
              </div>

              <label className="flex flex-col gap-[8px]" data-ai-alt="备注字段">
                <span className="text-[13px] text-[#666666]" data-ai-alt="备注标题">配送备注</span>
                <textarea value="工作日 09:00-18:00 收货，需提前电话联系采购部。" readOnly className="h-[72px] rounded-[8px] border-[1px] border-gray-200 px-[12px] py-[10px] text-[14px] text-[#333333] outline-none bg-[#FAFAFA] resize-none" data-ai-alt="备注输入"></textarea>
              </label>
            </div>
          </div>

          <div className="bg-[#FFF7F6] border-[1px] border-[#FAD7D4] rounded-[12px] p-[16px] flex items-start gap-[10px]" data-ai-alt="配送提示">
            <i className="fas fa-truck-fast w-[18px] h-[18px] flex items-center justify-center text-[#E2231A] mt-[1px]" data-ai-alt="配送图标"></i>
            <div className="flex flex-col gap-[4px]" data-ai-alt="提示文字">
              <p className="text-[14px] font-medium text-[#333333]" data-ai-alt="提示标题">预计不影响当前订单配送时效</p>
              <p className="text-[12px] text-[#666666] leading-[18px]" data-ai-alt="提示说明">保存后将同步更新采购下单页顶部收货地址，商品清单和结算金额保持不变。</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-white border-t-[1px] border-gray-200 px-[24px] py-[16px] flex items-center justify-end gap-[12px] shadow-[0_-4px_16px_rgba(0,0,0,0.05)]" data-ai-alt="底部操作栏">
        <button type="button" onClick={goBackToOrder} className="h-[40px] px-[24px] rounded-[8px] border-[1px] border-gray-200 text-[14px] text-[#666666] hover:border-[#E2231A]/50 hover:text-[#E2231A]" data-ai-alt="取消按钮" data-action="go-back" data-module="cancelAddressBtn">
          取消
        </button>
        <button type="button" onClick={goBackToOrder} className="h-[40px] px-[28px] rounded-[8px] bg-[#E2231A] text-white text-[14px] font-bold hover:bg-[#C81623] shadow-md shadow-red-500/20" data-ai-alt="保存按钮" data-action="go-placeOrder" data-module="saveAddressBtn">
          保存并使用
        </button>
      </div>
    </div>
  );
}

export default AddressEdit;
