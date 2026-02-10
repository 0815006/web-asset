import React, { useState, useEffect } from 'react';
import { X, UploadCloud, FolderPlus } from 'lucide-react';
import { Category, Product } from '../types';

// --- Upload Modal ---
interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (data: any) => void;
  products: Product[];
  categories: Category[];
  preSelectedProductId?: string;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUpload, products, categories, preSelectedProductId }) => {
  const [file, setFile] = useState<File | null>(null);
  const [productId, setProductId] = useState(preSelectedProductId || '');
  const [categoryName, setCategoryName] = useState('');
  const [tags, setTags] = useState('');
  const [version, setVersion] = useState('V1.0');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if(preSelectedProductId) setProductId(preSelectedProductId);
  }, [preSelectedProductId]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !categoryName) {
        alert("请选择文件并指定分类");
        return;
    }
    
    setIsUploading(true);
    // Simulate network delay
    setTimeout(() => {
        onUpload({
            file,
            productId: productId || undefined,
            categoryName,
            tags: tags.split(',').map(t => t.trim()).filter(t => t),
            version
        });
        setIsUploading(false);
        setFile(null);
        setTags('');
        onClose();
    }, 1500);
  };

  // Flatten categories for dropdown (simplified)
  const flattenCategories = (cats: Category[]): string[] => {
    let res: string[] = [];
    cats.forEach(c => {
        if(c.type === (productId ? 'PRODUCT' : 'PUBLIC')) {
             res.push(c.name);
             if(c.children) res = [...res, ...flattenCategories(c.children)];
        }
    });
    return [...new Set(res)]; // Unique
  };

  const availableCategories = flattenCategories(categories);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[500px] shadow-xl animate-fade-in">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-lg font-bold text-gray-800">上传新文档</h3>
          <button onClick={onClose}><X size={20} className="text-gray-500 hover:text-gray-700" /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* File Input */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
            <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <div className="flex flex-col items-center">
                <UploadCloud size={32} className="text-bank-500 mb-2" />
                <p className="text-sm text-gray-600 font-medium">
                    {file ? file.name : '点击或拖拽文件至此'}
                </p>
                <p className="text-xs text-gray-400 mt-1">支持 PDF, Word, Excel (最大 50MB)</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">所属产品 (可选)</label>
                <select 
                    value={productId} 
                    onChange={e => setProductId(e.target.value)}
                    className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-bank-500 outline-none"
                >
                    <option value="">-- 公共文档 --</option>
                    {products.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">版本号</label>
                <input 
                    type="text" 
                    value={version}
                    onChange={e => setVersion(e.target.value)}
                    className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-bank-500 outline-none"
                />
              </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">所属分类 <span className="text-red-500">*</span></label>
            <select 
                value={categoryName}
                onChange={e => setCategoryName(e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-bank-500 outline-none"
            >
                <option value="">请选择分类...</option>
                {availableCategories.map(c => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">标签 (逗号分隔)</label>
            <input 
                type="text" 
                value={tags}
                onChange={e => setTags(e.target.value)}
                placeholder="例如: 2023, 验收材料"
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-bank-500 outline-none"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
             <button type="button" onClick={onClose} className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50 text-sm">取消</button>
             <button 
                type="submit" 
                disabled={isUploading}
                className="px-6 py-2 bg-bank-600 text-white rounded hover:bg-bank-700 text-sm flex items-center gap-2 disabled:bg-gray-400"
            >
                {isUploading ? '上传中...' : '开始上传'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Category Modal ---
interface CategoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (name: string, isFixed: boolean) => void;
    parentNodeName?: string;
    mode: 'ADD' | 'EDIT';
    initialName?: string;
}

export const CategoryModal: React.FC<CategoryModalProps> = ({ isOpen, onClose, onSubmit, parentNodeName, mode, initialName }) => {
    const [name, setName] = useState('');
    const [isFixed, setIsFixed] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setName(initialName || '');
            setIsFixed(false);
        }
    }, [isOpen, initialName]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-[400px] shadow-xl">
                <div className="flex justify-between items-center p-4 border-b">
                    <h3 className="text-lg font-bold text-gray-800">{mode === 'ADD' ? '新建子分类' : '编辑分类'}</h3>
                    <button onClick={onClose}><X size={20} className="text-gray-500 hover:text-gray-700" /></button>
                </div>
                <div className="p-6 space-y-4">
                    {mode === 'ADD' && (
                        <div className="text-sm text-gray-500 mb-2">
                            父节点: <span className="font-medium text-gray-800">{parentNodeName || '根目录'}</span>
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">分类名称</label>
                        <input 
                            type="text" 
                            value={name} 
                            onChange={e => setName(e.target.value)} 
                            className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-bank-500 outline-none"
                            placeholder="请输入分类名称"
                            autoFocus
                        />
                    </div>
                     <div className="flex items-center gap-2">
                        <input 
                            type="checkbox" 
                            id="isFixed" 
                            checked={isFixed} 
                            onChange={e => setIsFixed(e.target.checked)}
                            className="rounded text-bank-600 focus:ring-bank-500"
                        />
                        <label htmlFor="isFixed" className="text-sm text-gray-700">设为固定分类 (不可删除)</label>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button onClick={onClose} className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50 text-sm">取消</button>
                        <button 
                            onClick={() => onSubmit(name, isFixed)}
                            className="px-6 py-2 bg-bank-600 text-white rounded hover:bg-bank-700 text-sm"
                        >
                            确定
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
