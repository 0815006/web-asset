import { Product, Category, AssetFile, User, TimelineEvent } from './types';

// 1. 更新当前用户为陈东 (系统管理员)
export const CURRENT_USER: User = {
  id: 'u_admin_001',
  name: '陈东',
  role: 'ADMIN', 
  avatar: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%220284c7%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2248%22 fill=%22white%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-weight=%22bold%22%3E陈%3C/text%3E%3C/svg%3E'
};

// 2. 模拟产品数据
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '银行保险业务系统',
    code: 'IBAS',
    department: '渠道开发二部',
    description: '负责全行代理保险业务的销售、契约管理、佣金结算及与保险公司核心的交互。',
    managerId: 'm1',
    managerName: '林莎莎',
    status: 'ACTIVE',
    stats: { docCount: 1240, completeness: 92, healthScore: 98, lastUpdate: '2023-10-27' }
  },
  {
    id: 'p2',
    name: '核心银行业务系统',
    code: 'CBS',
    department: '核心开发一部',
    description: '银行心脏系统，处理存款、贷款、支付结算等基础金融交易。',
    managerId: 'm2',
    managerName: '王大伟',
    status: 'ACTIVE',
    stats: { docCount: 5600, completeness: 99, healthScore: 95, lastUpdate: '2023-10-26' }
  },
  {
    id: 'p3',
    name: '新一代手机银行',
    code: 'MBANK',
    department: '移动金融部',
    description: '面向零售客户的移动端服务渠道，支持iOS与Android平台。',
    managerId: 'm3',
    managerName: '张建国',
    status: 'ACTIVE',
    stats: { docCount: 890, completeness: 85, healthScore: 90, lastUpdate: '2023-10-25' }
  }
];

// 3. 模拟分类数据 (核心：包含5个固定分类)
export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'c_root_pub',
    name: '公共文档库',
    type: 'PUBLIC',
    parentId: null,
    isFixed: true,
    children: [
      { id: 'c_pol', name: '全行测试管理办法', type: 'PUBLIC', parentId: 'c_root_pub', isFixed: false, children: [] },
      { id: 'c_temp', name: '标准测试文档模板', type: 'PUBLIC', parentId: 'c_root_pub', isFixed: false, children: [] },
      { id: 'c_tool', name: '测试工具与脚本', type: 'PUBLIC', parentId: 'c_root_pub', isFixed: false, children: [] },
    ]
  },
  {
    id: 'c_root_prod_template',
    name: '产品文档标准树 (IBAS示例)',
    type: 'PRODUCT',
    parentId: null,
    isFixed: true,
    children: [
      { 
        id: 'c_fixed_1', 
        name: '1. 产品功能全景及功能测试指南', 
        type: 'PRODUCT', 
        parentId: 'c_root_prod_template', 
        isFixed: true, 
        children: [
             { id: 'c_f1_sub1', name: '功能地图 (XMind)', type: 'PRODUCT', parentId: 'c_fixed_1', isFixed: false, children: [] }
        ] 
      },
      { 
        id: 'c_fixed_2', 
        name: '2. 产品架构及关联产品', 
        type: 'PRODUCT', 
        parentId: 'c_root_prod_template', 
        isFixed: true, 
        children: [
            { id: 'c_f2_sub1', name: '接口定义文档 (IDD)', type: 'PRODUCT', parentId: 'c_fixed_2', isFixed: false, children: [] },
            { id: 'c_f2_sub2', name: '系统部署架构图', type: 'PRODUCT', parentId: 'c_fixed_2', isFixed: false, children: [] }
        ] 
      },
      { 
        id: 'c_fixed_3', 
        name: '3. 产品缺陷分析', 
        type: 'PRODUCT', 
        parentId: 'c_root_prod_template', 
        isFixed: true, 
        children: [
            { id: 'c_f3_sub1', name: '生产事件复盘', type: 'PRODUCT', parentId: 'c_fixed_3', isFixed: false, children: [] },
            { id: 'c_f3_sub2', name: 'UAT 缺陷统计', type: 'PRODUCT', parentId: 'c_fixed_3', isFixed: false, children: [] }
        ] 
      },
      { 
        id: 'c_fixed_4', 
        name: '4. 产品业务知识', 
        type: 'PRODUCT', 
        parentId: 'c_root_prod_template', 
        isFixed: true, 
        children: [
             { id: 'c_f4_sub1', name: '保险业务术语表', type: 'PRODUCT', parentId: 'c_fixed_4', isFixed: false, children: [] }
        ] 
      },
      { 
        id: 'c_fixed_5', 
        name: '5. 产品其他支持类文档', 
        type: 'PRODUCT', 
        parentId: 'c_root_prod_template', 
        isFixed: true, 
        children: [
            { id: 'c_f5_sub1', name: '运维操作手册', type: 'PRODUCT', parentId: 'c_fixed_5', isFixed: false, children: [] }
        ] 
      },
    ]
  }
];

export const MOCK_FILES: AssetFile[] = [
  { id: 'f1', name: 'IBAS_2023_Q3_功能测试报告.pdf', ext: 'pdf', size: 2048576, uploader: '林莎莎', uploadTime: '2023-10-26 14:30', version: 'V1.2', tags: ['验收', 'Q3'], categoryName: '1. 产品功能全景及功能测试指南', productId: 'p1', downloadCount: 12 },
  { id: 'f2', name: 'IBAS_核心接口规格说明书_V2.0.docx', ext: 'docx', size: 1024000, uploader: '陈东', uploadTime: '2023-10-25 09:15', version: 'V2.0', tags: ['架构', '接口'], categoryName: '接口定义文档 (IDD)', productId: 'p1', downloadCount: 45 },
  { id: 'f3', name: '2023年9月_生产缺陷根因分析.pptx', ext: 'pptx', size: 5242880, uploader: '张建国', uploadTime: '2023-10-20 11:00', version: 'V1.0', tags: ['复盘'], categoryName: '生产事件复盘', productId: 'p1', downloadCount: 89 },
  { id: 'f4', name: '全行测试环境管理规范_2023版.pdf', ext: 'pdf', size: 3145728, uploader: '陈东', uploadTime: '2023-09-15 16:45', version: 'V3.0', tags: ['规范'], categoryName: '全行测试管理办法', downloadCount: 150 },
  { id: 'f5', name: '寿险新规业务培训材料.mp4', ext: 'mp4', size: 45000000, uploader: '林莎莎', uploadTime: '2023-10-26 10:00', version: 'V1.0', tags: ['培训', '视频'], categoryName: '4. 产品业务知识', productId: 'p1', downloadCount: 5 },
];

export const MOCK_TIMELINE: TimelineEvent[] = [
  { id: 't1', date: '2023-10-27', title: '生产缺陷复盘归档', description: '上传了《920理财赎回异常事件根因分析报告》。', type: 'UPLOAD' },
  { id: 't2', date: '2023-10-25', title: '版本投产里程碑', description: 'IBAS R2023.10 版本成功投产，文档库已封板。', type: 'MILESTONE' },
  { id: 't3', date: '2023-10-20', title: '接口文档更新', description: '根据核心系统变更，更新了7个存贷款接口定义。', type: 'VERSION' },
];
