import React from 'react';
import { AssetFile } from '../types';
import { FileText, Download, Eye, Trash2, Edit3, MoreHorizontal } from 'lucide-react';

interface AssetTableProps {
  files: AssetFile[];
  onAction: (action: string, file: AssetFile) => void;
}

export const AssetTable: React.FC<AssetTableProps> = ({ files, onAction }) => {
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getIcon = (ext: string) => {
    // Simplified icon logic
    return <FileText className="text-gray-500" size={18} />;
  };

  return (
    <div className="overflow-x-auto border rounded-lg shadow-sm bg-white">
      <table className="w-full text-sm text-left text-gray-600">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-3">文件名</th>
            <th className="px-6 py-3">版本</th>
            <th className="px-6 py-3">大小</th>
            <th className="px-6 py-3">上传人</th>
            <th className="px-6 py-3">上传日期</th>
            <th className="px-6 py-3 text-right">操作</th>
          </tr>
        </thead>
        <tbody>
          {files.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                该分类下暂无文档。
              </td>
            </tr>
          ) : (
            files.map((file) => (
              <tr key={file.id} className="bg-white border-b hover:bg-gray-50 transition-colors">
                <td className="px-6 py-3 font-medium text-gray-900 flex items-center gap-3">
                  {getIcon(file.ext)}
                  <div className="flex flex-col">
                    <span>{file.name}</span>
                    <div className="flex gap-1 mt-0.5">
                      {file.tags.map(tag => (
                        <span key={tag} className="px-1.5 py-0.5 rounded text-[10px] bg-blue-100 text-blue-800 border border-blue-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2 py-0.5 rounded border border-gray-200">
                    {file.version}
                  </span>
                </td>
                <td className="px-6 py-3">{formatSize(file.size)}</td>
                <td className="px-6 py-3">{file.uploader}</td>
                <td className="px-6 py-3">{file.uploadTime}</td>
                <td className="px-6 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => onAction('preview', file)} className="p-1 hover:bg-gray-200 rounded text-gray-600" title="预览">
                      <Eye size={16} />
                    </button>
                    <button onClick={() => onAction('edit', file)} className="p-1 hover:bg-gray-200 rounded text-blue-600" title="在线编辑">
                      <Edit3 size={16} />
                    </button>
                    <button onClick={() => onAction('download', file)} className="p-1 hover:bg-gray-200 rounded text-green-600" title="下载">
                      <Download size={16} />
                    </button>
                     <button onClick={() => onAction('delete', file)} className="p-1 hover:bg-red-100 rounded text-red-600" title="删除">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
