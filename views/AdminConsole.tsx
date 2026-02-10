import React, { useState } from 'react';
import { Category } from '../types';
import { CategoryTree } from '../components/Tree';
import { FolderPlus, Trash2, Edit2, Shield, Settings, Users, FileText, Lock } from 'lucide-react';
import { CategoryModal } from '../components/ActionModals';

interface AdminConsoleProps {
  categories: Category[];
  onAddCategory: (parentId: string | null, name: string, isFixed: boolean, rootType: 'PUBLIC' | 'PRODUCT') => void;
  onEditCategory: (id: string, name: string) => void;
  onDeleteCategory: (id: string) => void;
}

export const AdminConsole: React.FC<AdminConsoleProps> = ({ categories, onAddCategory, onEditCategory, onDeleteCategory }) => {
  const [activeTab, setActiveTab] = useState<'CATEGORY' | 'USER' | 'LOGS'>('CATEGORY');
  const [selectedNode, setSelectedNode] = useState<Category | null>(null);
  const [modalState, setModalState] = useState<{ isOpen: boolean; mode: 'ADD' | 'EDIT'; targetRoot?: 'PUBLIC' | 'PRODUCT'; }>({ isOpen: false, mode: 'ADD' });

  const rootPublic = categories.find(c => c.type === 'PUBLIC');
  const rootProduct = categories.find(c => c.type === 'PRODUCT');

  const handleOpenAdd = (rootType: 'PUBLIC' | 'PRODUCT') => {
    // Logic: Product categories strict level control (simulated here)
    if (!selectedNode && !rootType) return;
    setModalState({ isOpen: true, mode: 'ADD', targetRoot: rootType });
  };

  const handleSubmit = (name: string, isFixed: boolean) => {
    const parentId = selectedNode ? selectedNode.id : (modalState.targetRoot === 'PUBLIC' ? rootPublic?.id : rootProduct?.id);
    if (modalState.mode === 'ADD') {
        onAddCategory(parentId!, name, isFixed, modalState.targetRoot || 'PUBLIC');
    } else {
        onEditCategory(selectedNode!.id, name);
    }
    setModalState({ ...modalState, isOpen: false });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div>
            <h2 className="text-2xl font-bold text-gray-800">系统管理控制台</h2>
            <p className="text-gray-500 text-sm mt-1">配置全行文档分类标准、管理用户权限及查看审计日志。</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col min-h-[600px]">
        {/* Tabs Header */}
        <div className="border-b border-gray-200 px-6 bg-gray-50/50">
            <nav className="-mb-px flex space-x-8">
                <button onClick={() => setActiveTab('CATEGORY')} className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${activeTab === 'CATEGORY' ? 'border-bank-600 text-bank-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                    <Settings size={18} /> 文档分类配置
                </button>
                <button onClick={() => setActiveTab('USER')} className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${activeTab === 'USER' ? 'border-bank-600 text-bank-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                    <Users size={18} /> 用户与权限
                </button>
                 <button onClick={() => setActiveTab('LOGS')} className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${activeTab === 'LOGS' ? 'border-bank-600 text-bank-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                    <FileText size={18} /> 审计日志
                </button>
            </nav>
        </div>

        {/* Content Area */}
        <div className="p-6 flex-1 flex flex-col">
            {activeTab === 'CATEGORY' && (
                <div className="grid grid-cols-2 gap-8 h-full flex-1">
                    {/* Left: Public Categories */}
                    <div className="border border-gray-200 rounded-lg flex flex-col shadow-sm">
                        <div className="bg-gray-100 px-4 py-3 border-b flex justify-between items-center">
                            <h3 className="font-bold text-gray-800 flex items-center gap-2"><Shield size={16} className="text-green-600"/> 公共文档体系</h3>
                            <button onClick={() => { setSelectedNode(null); handleOpenAdd('PUBLIC'); }} className="text-xs bg-white border px-2 py-1 rounded hover:bg-gray-50 shadow-sm">+ 根节点</button>
                        </div>
                        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white p-2">
                             <CategoryTree data={rootPublic?.children || []} onSelect={setSelectedNode} selectedId={selectedNode?.id} />
                        </div>
                    </div>

                    {/* Right: Product Template */}
                    <div className="border border-gray-200 rounded-lg flex flex-col shadow-sm relative">
                        <div className="bg-gray-100 px-4 py-3 border-b flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-gray-800 flex items-center gap-2"><Settings size={16} className="text-blue-600"/> 产品文档标准模板</h3>
                                <p className="text-[10px] text-gray-500 mt-0.5">包含5个固定一级分类 (全行统一标准)</p>
                            </div>
                        </div>
                        <div className="flex-1 overflow-y-auto custom-scrollbar bg-white p-2">
                             <CategoryTree data={rootProduct?.children || []} onSelect={setSelectedNode} selectedId={selectedNode?.id} />
                        </div>
                         {/* Visual overlay explanation */}
                         <div className="absolute bottom-4 right-4 bg-yellow-50 border border-yellow-200 p-3 rounded shadow-sm text-xs text-yellow-800 max-w-[250px]">
                            <p className="font-bold flex items-center gap-1"><Lock size={12}/> 说明:</p>
                            模板中的5个一级分类为系统硬编码固定，不可在此处修改或删除。新产品创建时将自动继承此结构。
                         </div>
                    </div>
                </div>
            )}

            {/* Action Bar */}
             {activeTab === 'CATEGORY' && (
                <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-between">
                    <div>
                        <span className="text-sm text-gray-500">当前选中节点: </span>
                        <span className="font-bold text-gray-800 ml-2 text-lg">{selectedNode ? selectedNode.name : '未选择'}</span>
                         {selectedNode?.isFixed && <span className="ml-3 text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded border border-gray-300 font-medium">🔒 系统固定节点</span>}
                    </div>
                    <div className="flex gap-3">
                        <button disabled={!selectedNode} onClick={() => handleOpenAdd(selectedNode?.type || 'PUBLIC')} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded shadow-sm text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-gray-700">
                            <FolderPlus size={16} /> 新建子类
                        </button>
                         <button disabled={!selectedNode || selectedNode.isFixed} onClick={() => setModalState({ isOpen: true, mode: 'EDIT' })} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded shadow-sm text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-gray-700">
                            <Edit2 size={16} /> 重命名
                        </button>
                         <button disabled={!selectedNode || selectedNode.isFixed} onClick={() => selectedNode && onDeleteCategory(selectedNode.id)} className="flex items-center gap-2 px-4 py-2 bg-white border border-red-200 text-red-600 rounded shadow-sm text-sm hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed">
                            <Trash2 size={16} /> 删除分类
                        </button>
                    </div>
                </div>
             )}

            {activeTab === 'USER' && (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                    <div className="bg-gray-100 p-6 rounded-full mb-4">
                        <Users size={48} className="text-gray-300" />
                    </div>
                    <p className="text-lg font-medium text-gray-600">用户列表与角色配置</p>
                    <p className="text-sm">当前演示账号: 陈东 (系统管理员) - 拥有所有操作权限</p>
                </div>
            )}

             {activeTab === 'LOGS' && (
                <div className="border rounded-lg overflow-hidden flex-1 flex flex-col">
                    <div className="bg-gray-50 px-4 py-3 border-b font-bold text-gray-700 text-sm flex justify-between">
                        <span>系统操作审计日志</span>
                        <button className="text-blue-600 text-xs hover:underline">导出 CSV</button>
                    </div>
                    <div className="flex-1 overflow-auto custom-scrollbar">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white border-b sticky top-0">
                                <tr>
                                    <th className="px-6 py-3 font-medium text-gray-500">时间</th>
                                    <th className="px-6 py-3 font-medium text-gray-500">操作人</th>
                                    <th className="px-6 py-3 font-medium text-gray-500">动作</th>
                                    <th className="px-6 py-3 font-medium text-gray-500">对象</th>
                                    <th className="px-6 py-3 font-medium text-gray-500">IP地址</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-3 text-gray-600">2023-10-27 10:00:00</td>
                                    <td className="px-6 py-3 font-medium">陈东</td>
                                    <td className="px-6 py-3 text-red-600">删除分类</td>
                                    <td className="px-6 py-3">旧版测试用例</td>
                                    <td className="px-6 py-3 text-gray-400">10.12.1.5</td>
                                </tr>
                                 <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-3 text-gray-600">2023-10-27 09:45:12</td>
                                    <td className="px-6 py-3 font-medium">林莎莎</td>
                                    <td className="px-6 py-3 text-blue-600">上传文件</td>
                                    <td className="px-6 py-3">IBAS_2023_Q3_功能测试报告.pdf</td>
                                    <td className="px-6 py-3 text-gray-400">10.12.5.88</td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="px-6 py-3 text-gray-600">2023-10-27 09:30:00</td>
                                    <td className="px-6 py-3 font-medium">系统任务</td>
                                    <td className="px-6 py-3 text-gray-600">Solr索引同步</td>
                                    <td className="px-6 py-3">增量同步完成</td>
                                    <td className="px-6 py-3 text-gray-400">localhost</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
      </div>

      <CategoryModal 
        isOpen={modalState.isOpen} 
        onClose={() => setModalState({...modalState, isOpen: false})} 
        onSubmit={handleSubmit}
        parentNodeName={selectedNode?.name}
        mode={modalState.mode}
        initialName={modalState.mode === 'EDIT' ? selectedNode?.name : ''}
      />
    </div>
  );
};
