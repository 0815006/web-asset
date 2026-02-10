import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip } from 'recharts';
import { Product, AssetFile, Category } from '../types';
import { MOCK_TIMELINE } from '../constants';
import { CategoryTree } from '../components/Tree';
import { AssetTable } from '../components/AssetTable';
import { Clock, Share2, Activity, LayoutDashboard, FolderTree, ArrowLeft, Upload, Settings } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  files: AssetFile[];
  categories: Category[];
  onUploadClick: (productId: string) => void;
  onDownload: (file: AssetFile) => void;
  onDeleteFile: (fileId: string) => void;
}

// D3 Knowledge Graph Component
const KnowledgeGraph: React.FC<{ productName: string }> = ({ productName }) => {
    const svgRef = useRef<SVGSVGElement>(null);
    useEffect(() => {
        if (!svgRef.current) return;
        const width = 800; const height = 400;
        d3.select(svgRef.current).selectAll("*").remove();
        const svg = d3.select(svgRef.current).attr("viewBox", [0, 0, width, height]);
        
        // Data for the graph
        const nodes = [
            { id: productName, group: 1, r: 25 },
            { id: "核心系统 (CBS)", group: 2, r: 15 },
            { id: "大数据平台", group: 2, r: 15 },
            { id: "柜面系统", group: 2, r: 15 },
            { id: "监管报送", group: 3, r: 12 },
            { id: "需求规格书 V2.0", group: 4, r: 10 },
            { id: "接口定义 IDD", group: 4, r: 10 },
            { id: "缺陷分析报告", group: 4, r: 10 },
        ];
        const links = [
            { source: productName, target: "核心系统 (CBS)", label: "上游依赖" },
            { source: productName, target: "大数据平台", label: "数据推送" },
            { source: productName, target: "柜面系统", label: "交易发起" },
            { source: productName, target: "监管报送", label: "合规要求" },
            { source: productName, target: "需求规格书 V2.0", label: "定义" },
            { source: productName, target: "接口定义 IDD", label: "约束" },
            { source: productName, target: "缺陷分析报告", label: "质量" },
        ];

        const simulation = d3.forceSimulation(nodes as any)
            .force("link", d3.forceLink(links).id((d: any) => d.id).distance(120))
            .force("charge", d3.forceManyBody().strength(-400))
            .force("center", d3.forceCenter(width / 2, height / 2));

        // Arrows
        svg.append("defs").selectAll("marker")
            .data(["end"]).enter().append("marker")
            .attr("id", "arrow")
            .attr("viewBox", "0 -5 10 10")
            .attr("refX", 28).attr("refY", 0)
            .attr("markerWidth", 6).attr("markerHeight", 6)
            .attr("orient", "auto")
            .append("path").attr("d", "M0,-5L10,0L0,5").attr("fill", "#999");

        const link = svg.append("g")
            .selectAll("line")
            .data(links).join("line")
            .attr("stroke", "#999").attr("stroke-opacity", 0.6).attr("stroke-width", 1.5)
            .attr("marker-end", "url(#arrow)");

        const node = svg.append("g")
            .selectAll("circle")
            .data(nodes).join("circle")
            .attr("r", (d: any) => d.r)
            .attr("fill", (d: any) => d.group === 1 ? "#0ea5e9" : d.group === 2 ? "#64748b" : d.group === 3 ? "#eab308" : "#22c55e")
            .attr("stroke", "#fff").attr("stroke-width", 2)
            .call(d3.drag<any, any>().on("start", (e, d) => { if (!e.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
            .on("drag", (e, d) => { d.fx = e.x; d.fy = e.y; })
            .on("end", (e, d) => { if (!e.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; }) as any);

        const text = svg.append("g")
            .selectAll("text")
            .data(nodes).join("text")
            .text((d: any) => d.id)
            .attr("font-size", "12px")
            .attr("dx", 0)
            .attr("dy", (d: any) => d.r + 15)
            .attr("text-anchor", "middle")
            .style("fill", "#334155")
            .style("font-family", "sans-serif");

        simulation.on("tick", () => {
            link.attr("x1", (d: any) => d.source.x).attr("y1", (d: any) => d.source.y).attr("x2", (d: any) => d.target.x).attr("y2", (d: any) => d.target.y);
            node.attr("cx", (d: any) => d.x).attr("cy", (d: any) => d.y);
            text.attr("x", (d: any) => d.x).attr("y", (d: any) => d.y);
        });
    }, [productName]);
    return (<div className="w-full h-[450px] border rounded-lg bg-slate-50 flex items-center justify-center overflow-hidden shadow-inner"><svg ref={svgRef} className="w-full h-full"></svg></div>);
};

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, files, categories, onUploadClick, onDownload, onDeleteFile }) => {
  const [activeTab, setActiveTab] = useState<'PORTRAIT' | 'DOCS' | 'TIMELINE' | 'GRAPH'>('PORTRAIT');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // Filter files for this product
  const productFiles = files.filter(f => f.productId === product.id);
  const currentFiles = selectedCategory 
    ? productFiles.filter(f => f.categoryName === selectedCategory.name)
    : productFiles;

  // Use the categories from props (Dynamic from App state)
  const productCategories = categories.find(c => c.type === 'PRODUCT')?.children || [];

  const handleAction = (action: string, file: AssetFile) => {
    if (action === 'download') onDownload(file);
    else if (action === 'delete') onDeleteFile(file.id);
    else if (action === 'edit') alert(`正在启动 OnlyOffice 在线编辑服务...\n文件: ${file.name}`);
    else alert(`功能: ${action} - ${file.name}`);
  };

  const completenessData = [
    { subject: '功能全景', A: 95, fullMark: 100 },
    { subject: '架构文档', A: 80, fullMark: 100 },
    { subject: '缺陷分析', A: 60, fullMark: 100 },
    { subject: '业务知识', A: 90, fullMark: 100 },
    { subject: '支持文档', A: 70, fullMark: 100 },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header Area */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="返回资产大厅">
                <ArrowLeft size={20} className="text-gray-600" />
            </button>
            <div>
                <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${product.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {product.status === 'ACTIVE' ? '在运' : '停用'}
                    </span>
                </div>
                <div className="flex items-center gap-6 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><span className="font-semibold text-gray-700">简称:</span> {product.code}</span>
                    <span className="flex items-center gap-1"><span className="font-semibold text-gray-700">测试经理:</span> {product.managerName}</span>
                    <span className="flex items-center gap-1"><span className="font-semibold text-gray-700">所属部门:</span> {product.department}</span>
                </div>
            </div>
        </div>
        <div className="flex gap-3">
             <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg shadow-sm hover:bg-gray-50 flex items-center gap-2 transition-colors">
                <Settings size={16} /> 产品设置
            </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-10 px-4 rounded-t-lg">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {[
                { id: 'PORTRAIT', name: '产品画像 (Portrait)', icon: LayoutDashboard },
                { id: 'DOCS', name: '资产文档库 (Assets)', icon: FolderTree },
                { id: 'GRAPH', name: '知识图谱 (Graph)', icon: Share2 },
                { id: 'TIMELINE', name: '全生命周期 (Timeline)', icon: Clock },
            ].map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`${
                    activeTab === tab.id
                        ? 'border-bank-600 text-bank-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors`}
                >
                    <tab.icon size={18} />
                    {tab.name}
                </button>
            ))}
        </nav>
      </div>

      {/* Tab Content Area */}
      <div className="min-h-[600px]">
        
        {/* TAB 1: PORTRAIT */}
        {activeTab === 'PORTRAIT' && (
            <div className="grid grid-cols-3 gap-6 animate-fade-in">
                {/* Metrics */}
                <div className="col-span-3 grid grid-cols-4 gap-4">
                    <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <p className="text-gray-500 text-xs uppercase font-semibold tracking-wider">资产文档总数</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{productFiles.length} <span className="text-sm font-normal text-gray-400">份</span></p>
                    </div>
                     <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                         <p className="text-gray-500 text-xs uppercase font-semibold tracking-wider">资产完整度</p>
                         <div className="flex items-baseline gap-2 mt-2">
                             <p className="text-3xl font-bold text-bank-600">{product.stats.completeness}%</p>
                             <span className="text-xs text-red-500 font-medium">↓ 需补充缺陷分析</span>
                         </div>
                    </div>
                     <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                         <p className="text-gray-500 text-xs uppercase font-semibold tracking-wider">健康分</p>
                         <p className="text-3xl font-bold text-green-600 mt-2">{product.stats.healthScore}</p>
                    </div>
                     <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                         <p className="text-gray-500 text-xs uppercase font-semibold tracking-wider">最近活跃时间</p>
                         <p className="text-xl font-medium text-gray-800 mt-3">{product.stats.lastUpdate}</p>
                    </div>
                </div>

                {/* Radar Chart */}
                <div className="col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <Activity size={20} className="text-bank-600" /> 五维文档完整度模型
                    </h3>
                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={completenessData}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="subject" tick={{fontSize: 11, fill: '#64748b'}} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar name="当前状态" dataKey="A" stroke="#0284c7" fill="#0ea5e9" fillOpacity={0.5} />
                                <Legend />
                                <Tooltip />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 text-xs text-gray-500 text-center">
                        * 基于5个固定分类下的文档数量与预期值计算
                    </div>
                </div>

                {/* Recent Dynamic Activity */}
                <div className="col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="font-bold text-gray-800 mb-6">最新资产动态 (Dynamic Activity)</h3>
                    <div className="space-y-0">
                        {MOCK_TIMELINE.map((event, idx) => (
                            <div key={event.id} className="flex gap-4 group">
                                <div className="flex flex-col items-center">
                                    <div className={`w-3 h-3 rounded-full border-2 border-white shadow-sm z-10 ${event.type === 'UPLOAD' ? 'bg-blue-500' : event.type === 'VERSION' ? 'bg-green-500' : 'bg-purple-500'}`}></div>
                                    {idx !== MOCK_TIMELINE.length - 1 && <div className="w-0.5 flex-1 bg-gray-100 group-hover:bg-gray-200 transition-colors my-1"></div>}
                                </div>
                                <div className="pb-6">
                                    <div className="flex items-center gap-3 mb-1">
                                        <span className="text-sm font-bold text-gray-900">{event.title}</span>
                                        <span className="text-xs text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">{event.date}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed">{event.description}</p>
                                    <span className="inline-block mt-2 text-[10px] font-medium px-2 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200">
                                        {event.type}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {/* TAB 2: DOCS (The Core) */}
        {activeTab === 'DOCS' && (
            <div className="flex h-[650px] border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden animate-fade-in">
                {/* Left Tree */}
                <div className="w-[320px] border-r bg-gray-50 flex flex-col">
                    <div className="p-4 border-b bg-gray-100/50">
                        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">产品文档标准树</h3>
                        <p className="text-xs text-gray-500 mt-1">包含5个固定一级分类</p>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
                        <CategoryTree 
                            data={productCategories} 
                            onSelect={setSelectedCategory}
                            selectedId={selectedCategory?.id}
                        />
                    </div>
                </div>
                
                {/* Right Table */}
                <div className="flex-1 flex flex-col bg-white">
                    <div className="p-4 border-b flex justify-between items-center bg-white sticky top-0 z-10">
                        <div>
                            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                <FolderTree size={20} className="text-bank-600" />
                                {selectedCategory ? selectedCategory.name : '全部产品文档'}
                            </h3>
                            <p className="text-xs text-gray-500 mt-1">
                                {selectedCategory ? (selectedCategory.isFixed ? '🔒 固定分类 - 仅管理员可维护结构' : '自定义子分类') : '展示该产品下所有文档'}
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <button 
                                className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 rounded text-sm hover:bg-gray-50 transition shadow-sm"
                                onClick={() => alert("批量打包下载功能：\n后端将选中的文件打包成zip流返回。")}
                            >
                                批量下载
                            </button>
                            <button 
                                onClick={() => onUploadClick(product.id)}
                                className="px-4 py-1.5 bg-bank-600 text-white rounded text-sm hover:bg-bank-700 shadow-sm flex items-center gap-2 transition"
                            >
                                <Upload size={16} /> 上传文档
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
                         <AssetTable files={currentFiles} onAction={handleAction} />
                    </div>
                </div>
            </div>
        )}

        {/* TAB 3: GRAPH */}
        {activeTab === 'GRAPH' && (
            <div className="animate-fade-in flex flex-col gap-6">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-blue-900 text-sm flex gap-3">
                    <Share2 className="shrink-0" />
                    <div>
                        <strong>资产知识图谱</strong> 
                        <p className="mt-1 opacity-90">可视化展示了 <strong>{product.name} ({product.code})</strong> 与行内其他系统的依赖关系、上下游数据流向及监管合规要求。数据来源于 Solr 语义分析与人工标记。</p>
                    </div>
                </div>
                <KnowledgeGraph productName={product.name} />
            </div>
        )}

        {/* TAB 4: TIMELINE */}
        {activeTab === 'TIMELINE' && (
             <div className="max-w-4xl mx-auto py-8 animate-fade-in">
                 <div className="relative border-l-2 border-gray-200 ml-6 space-y-10">
                    {MOCK_TIMELINE.map((event, idx) => (
                         <div key={event.id} className="relative ml-8">
                            <span className={`absolute -left-[43px] top-1 w-5 h-5 rounded-full border-4 border-white shadow-sm ${event.type === 'VERSION' ? 'bg-green-500' : 'bg-blue-500'}`}></span>
                            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                                    <span className="text-sm font-mono text-gray-500 bg-gray-50 px-2 py-1 rounded border">{event.date}</span>
                                </div>
                                <p className="text-gray-600 leading-relaxed">{event.description}</p>
                                <div className="mt-4 flex gap-2">
                                    <span className="text-xs font-medium px-2 py-1 rounded bg-bank-50 text-bank-700 border border-bank-100">
                                        类型: {event.type}
                                    </span>
                                    {event.type === 'VERSION' && <span className="text-xs font-medium px-2 py-1 rounded bg-green-50 text-green-700 border border-green-100">变更已审核</span>}
                                </div>
                            </div>
                        </div>
                    ))}
                 </div>
                 <div className="text-center mt-10 text-gray-400 text-sm">已显示最近 3 条记录，加载更多...</div>
             </div>
        )}
      </div>
    </div>
  );
};
