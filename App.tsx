import React, { useState } from 'react';
import { User, Product, AssetFile, Category } from './types';
import { CURRENT_USER, MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_FILES } from './constants';
import { ProductDetail } from './views/ProductDetail';
import { AdminConsole } from './views/AdminConsole'; // New import
import { CategoryTree } from './components/Tree';
import { AssetTable } from './components/AssetTable';
import { UploadModal } from './components/ActionModals'; // New import
import { 
    LayoutGrid, 
    Search, 
    BookOpen, 
    Settings, 
    LogOut, 
    Bell, 
    Briefcase,
    Shield
} from 'lucide-react';

// --- Inline Dashboard Component (kept for layout simplicity) ---
const Dashboard: React.FC<{ onNavigate: (view: string, id?: string) => void, products: Product[], totalFiles: number }> = ({ onNavigate, products, totalFiles }) => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">资产大厅看板</h2>
            <div className="grid grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-bank-600 to-bank-800 text-white p-6 rounded-lg shadow-md">
                    <h3 className="text-sm font-medium opacity-80">资产总数</h3>
                    <p className="text-4xl font-bold mt-2">{totalFiles}</p>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-sm font-medium text-gray-500">在管产品</h3>
                    <p className="text-4xl font-bold mt-2 text-gray-800">{products.length}</p>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-sm font-medium text-gray-500">本周新增</h3>
                    <p className="text-4xl font-bold mt-2 text-gray-800">128</p>
                    <span className="text-xs text-green-500">↑ 12% 较上周</span>
                </div>
                 <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-sm font-medium text-gray-500">我的待办</h3>
                    <p className="text-4xl font-bold mt-2 text-gray-800">5</p>
                </div>
            </div>

            <h3 className="text-xl font-semibold text-gray-700 mt-8">我的产品</h3>
            <div className="grid grid-cols-3 gap-6">
                {products.map(product => (
                    <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => onNavigate('product', product.id)}>
                        <div className="flex justify-between items-start">
                            <div className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">
                                {product.code}
                            </div>
                            <span className={`h-2 w-2 rounded-full ${product.status === 'ACTIVE' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900 mt-3 group-hover:text-bank-600">{product.name}</h4>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
                        
                        <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-2 text-sm">
                            <div>
                                <span className="block text-gray-400 text-xs">完整度</span>
                                <span className="font-medium text-gray-700">{product.stats.completeness}%</span>
                            </div>
                            <div className="text-right">
                                <span className="block text-gray-400 text-xs">文档数</span>
                                <span className="font-medium text-gray-700">{product.stats.docCount}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// 2. Global Search View
const GlobalSearch: React.FC = () => {
    const [query, setQuery] = useState('');
    const [hasSearched, setHasSearched] = useState(false);
    return (
        <div className="space-y-6">
            <div className="bg-white p-8 rounded-lg shadow-sm border text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">企业级知识检索</h2>
                <div className="max-w-2xl mx-auto relative">
                    <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="请输入关键字搜索文档、错误码或业务需求..." className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-bank-500 shadow-sm text-lg" />
                    <Search className="absolute left-4 top-4.5 text-gray-400" size={24} />
                    <button onClick={() => setHasSearched(true)} className="absolute right-2 top-2 bg-bank-600 text-white px-6 py-2 rounded-full hover:bg-bank-700 font-medium">搜索</button>
                </div>
                <div className="mt-4 flex justify-center gap-4 text-sm text-gray-500">
                    <span>推荐搜索:</span><a href="#" className="hover:text-bank-600 underline">IBAS 架构设计</a><a href="#" className="hover:text-bank-600 underline">Q3 验收报告</a>
                </div>
            </div>
            {hasSearched && (
                <div className="bg-white rounded-lg shadow-sm border p-6">
                    <h3 className="text-lg font-semibold mb-4 text-gray-700">"{query}" 的搜索结果 <span className="text-sm font-normal text-gray-500">(耗时 0.04秒，共找到 3 条结果)</span></h3>
                    <div className="space-y-6">
                        {[1, 2, 3].map(i => (<div key={i} className="border-b pb-4 last:border-0"><h4 className="text-bank-700 font-medium text-lg hover:underline cursor-pointer">{query || 'IBAS'} 模块 {i} 的系统<span className="bg-yellow-100 text-gray-900">需求规格</span>说明书</h4><p className="text-sm text-gray-600 mt-2">...根据<span className="bg-yellow-100 text-gray-900">需求</span>规定，核心交易延迟必须控制在 200ms 以内...</p></div>))}
                    </div>
                </div>
            )}
        </div>
    );
};

// 3. Public Documents View (Updated with Props)
interface PublicDocsProps {
    categories: Category[];
    files: AssetFile[];
    onUploadClick: () => void;
    onDownload: (f: AssetFile) => void;
    onDelete: (id: string) => void;
}
const PublicDocs: React.FC<PublicDocsProps> = ({ categories, files, onUploadClick, onDownload, onDelete }) => {
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const rootPublic = categories.find(c => c.type === 'PUBLIC');
    const publicFiles = files.filter(f => !f.productId); 
    const currentFiles = selectedCategory ? publicFiles.filter(f => f.categoryName === selectedCategory.name) : publicFiles;

    return (
        <div className="flex h-[calc(100vh-140px)] border rounded-lg bg-white shadow-sm overflow-hidden">
             <div className="w-1/4 border-r bg-gray-50 overflow-y-auto custom-scrollbar p-2">
                <h3 className="px-2 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">公共目录树</h3>
                <CategoryTree data={rootPublic?.children || []} onSelect={setSelectedCategory} selectedId={selectedCategory?.id} />
            </div>
             <div className="w-3/4 p-4 overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">{selectedCategory ? selectedCategory.name : '公共文档区'}</h2>
                        <p className="text-sm text-gray-500">面向全行员工开放的共享资源与标准规范。</p>
                    </div>
                    <button onClick={onUploadClick} className="bg-bank-600 text-white px-4 py-2 rounded text-sm hover:bg-bank-700">+ 上传文档</button>
                </div>
                <AssetTable files={currentFiles} onAction={(a, f) => { if(a==='download') onDownload(f); if(a==='delete') onDelete(f.id); }} />
            </div>
        </div>
    );
};


// --- Main App Component ---

const SidebarItem: React.FC<{ icon: any; label: string; active: boolean; onClick: () => void }> = ({ icon: Icon, label, active, onClick }) => (
    <div onClick={onClick} className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${active ? 'bg-bank-900 text-white border-l-4 border-bank-500' : 'text-slate-300 hover:bg-bank-800 hover:text-white'}`}>
        <Icon size={20} /> <span className="font-medium text-sm">{label}</span>
    </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  
  // --- Global State ---
  const [files, setFiles] = useState<AssetFile[]>(MOCK_FILES);
  const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES);
  const [products] = useState<Product[]>(MOCK_PRODUCTS);
  
  // --- Modal State ---
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadTargetProduct, setUploadTargetProduct] = useState<string | undefined>(undefined);

  const navigateTo = (view: string, id?: string) => {
    setCurrentView(view);
    if (id) setSelectedProductId(id);
  };

  // --- Handlers ---
  const handleUpload = (data: any) => {
    const newFile: AssetFile = {
        id: `f_${Date.now()}`,
        name: data.file.name,
        ext: data.file.name.split('.').pop() || 'file',
        size: data.file.size,
        uploader: CURRENT_USER.name,
        uploadTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
        version: data.version,
        tags: data.tags,
        categoryName: data.categoryName,
        productId: data.productId,
        downloadCount: 0
    };
    setFiles([newFile, ...files]);
    alert("上传成功！");
  };

  const handleDownload = (file: AssetFile) => {
    const confirm = window.confirm(`准备开始下载文件: ${file.name} (${(file.size/1024/1024).toFixed(2)} MB)\n\n这可能需要一点时间...`);
    if(confirm) {
        setTimeout(() => alert(`${file.name} 下载完成!`), 1000);
    }
  };

  const handleDeleteFile = (id: string) => {
    if(window.confirm('确定要删除此文件吗？此操作不可恢复。')) {
        setFiles(files.filter(f => f.id !== id));
    }
  };

  // Recursively add category
  const addCategoryRecursive = (cats: Category[], parentId: string | null, newCat: Category): Category[] => {
     if (parentId === null) return [...cats, newCat]; // Shouldn't happen in our logic logic usually, handled by type check
     return cats.map(c => {
        if (c.id === parentId) {
            return { ...c, children: [...(c.children || []), newCat] };
        } else if (c.children) {
            return { ...c, children: addCategoryRecursive(c.children, parentId, newCat) };
        }
        return c;
     });
  };

  const handleAddCategory = (parentId: string | null, name: string, isFixed: boolean, rootType: 'PUBLIC' | 'PRODUCT') => {
     const newCat: Category = {
         id: `c_${Date.now()}`,
         name,
         type: rootType,
         parentId,
         isFixed,
         children: []
     };
     // Special case: Adding to one of the two root arrays in our MOCK structure
     // In real app, structure might be flat or different. Here we have 2 fixed roots.
     const updated = categories.map(root => {
        if(root.id === parentId) {
             return { ...root, children: [...(root.children || []), newCat] };
        }
        return { ...root, children: addCategoryRecursive(root.children || [], parentId, newCat) };
     });
     setCategories(updated);
  };

  const handleEditCategory = (id: string, name: string) => {
      const updateRecursive = (list: Category[]): Category[] => {
          return list.map(c => {
              if(c.id === id) return { ...c, name };
              if(c.children) return { ...c, children: updateRecursive(c.children) };
              return c;
          });
      };
      setCategories(updateRecursive(categories));
  };

  const handleDeleteCategory = (id: string) => {
      if(!window.confirm('确定删除该分类及其子分类吗？')) return;
      const deleteRecursive = (list: Category[]): Category[] => {
          return list.filter(c => c.id !== id).map(c => ({
              ...c,
              children: c.children ? deleteRecursive(c.children) : []
          }));
      };
      setCategories(deleteRecursive(categories));
  };

  const renderContent = () => {
    switch (currentView) {
        case 'dashboard':
            return <Dashboard onNavigate={navigateTo} products={products} totalFiles={files.length} />;
        case 'search':
            return <GlobalSearch />;
        case 'public':
            return <PublicDocs 
                categories={categories} 
                files={files} 
                onUploadClick={() => { setUploadTargetProduct(undefined); setUploadModalOpen(true); }}
                onDownload={handleDownload}
                onDelete={handleDeleteFile}
            />;
        case 'product':
            const product = products.find(p => p.id === selectedProductId);
            return product ? (
                <ProductDetail 
                    product={product} 
                    onBack={() => navigateTo('dashboard')} 
                    files={files}
                    categories={categories}
                    onUploadClick={(pid) => { setUploadTargetProduct(pid); setUploadModalOpen(true); }}
                    onDownload={handleDownload}
                    onDeleteFile={handleDeleteFile}
                />
            ) : <div>未找到产品</div>;
        case 'admin':
            return <AdminConsole 
                categories={categories}
                onAddCategory={handleAddCategory}
                onEditCategory={handleEditCategory}
                onDeleteCategory={handleDeleteCategory}
            />;
        default:
            return <Dashboard onNavigate={navigateTo} products={products} totalFiles={files.length} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-20">
        <div className="p-6 flex items-center gap-2 border-b border-slate-800">
            <div className="w-8 h-8 bg-bank-500 rounded-md flex items-center justify-center font-bold text-white text-lg">B</div>
            <span className="text-xl font-bold tracking-tight">测试资产库</span>
        </div>
        <nav className="flex-1 py-6 space-y-1">
            <SidebarItem icon={LayoutGrid} label="资产大厅" active={currentView === 'dashboard'} onClick={() => navigateTo('dashboard')} />
            <SidebarItem icon={Search} label="全局搜索" active={currentView === 'search'} onClick={() => navigateTo('search')} />
            <SidebarItem icon={BookOpen} label="公共文档" active={currentView === 'public'} onClick={() => navigateTo('public')} />
            <div className="pt-4 pb-1 px-4 text-xs font-bold text-slate-500 uppercase">管理中心</div>
            <SidebarItem icon={Briefcase} label="我的产品" active={false} onClick={() => navigateTo('dashboard')} />
            <SidebarItem icon={Settings} label="管理控制台" active={currentView === 'admin'} onClick={() => navigateTo('admin')} />
        </nav>
        <div className="p-4 bg-slate-800">
            <div className="flex items-center gap-3">
                <img src={CURRENT_USER.avatar} alt="User" className="w-10 h-10 rounded-full border-2 border-slate-600" />
                <div>
                    <p className="text-sm font-medium text-white">{CURRENT_USER.name}</p>
                    <p className="text-xs text-slate-400">系统管理员</p>
                </div>
            </div>
            <button className="mt-4 w-full flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-white py-2">
                <LogOut size={14} /> 退出登录
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
            <div className="flex items-center text-gray-400 text-sm">
                <span>组织架构</span><span className="mx-2">/</span><span className="text-gray-600 font-medium">测试资产库</span>
            </div>
            <div className="flex items-center gap-4">
                <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full relative"><Bell size={20} /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span></button>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700"><Shield size={16} className="text-bank-600" /><span>安全环境</span></div>
            </div>
        </header>

        <div className="flex-1 overflow-auto p-8 custom-scrollbar">
            {renderContent()}
        </div>
      </main>

      {/* Global Modals */}
      <UploadModal 
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        onUpload={handleUpload}
        products={products}
        categories={categories}
        preSelectedProductId={uploadTargetProduct}
      />
    </div>
  );
};

export default App;
