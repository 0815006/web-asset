import React, { useState } from 'react';
import { Category } from '../types';
import { ChevronRight, ChevronDown, Folder, FolderOpen, Lock } from 'lucide-react';

interface TreeProps {
  data: Category[];
  onSelect: (category: Category) => void;
  selectedId?: string;
}

const TreeNode: React.FC<{ node: Category; onSelect: (c: Category) => void; selectedId?: string; level: number }> = ({ node, onSelect, selectedId, level }) => {
  const [isOpen, setIsOpen] = useState(true);
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = node.id === selectedId;

  return (
    <div>
      <div
        className={`flex items-center py-1.5 px-2 cursor-pointer rounded-md transition-colors text-sm ${
          isSelected ? 'bg-bank-100 text-bank-800 font-medium' : 'hover:bg-gray-100 text-gray-700'
        }`}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        onClick={() => onSelect(node)}
      >
        <span
          className="mr-1 p-0.5 hover:bg-gray-200 rounded"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
        >
          {hasChildren ? (
            isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />
          ) : (
            <span className="w-[14px] inline-block" />
          )}
        </span>
        <span className="mr-2 text-yellow-500">
           {isOpen ? <FolderOpen size={16} /> : <Folder size={16} />}
        </span>
        <span className="flex-1 truncate">{node.name}</span>
        {node.isFixed && <Lock size={12} className="text-gray-400 ml-2" />}
      </div>
      {isOpen && hasChildren && (
        <div>
          {node.children!.map((child) => (
            <TreeNode key={child.id} node={child} onSelect={onSelect} selectedId={selectedId} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const CategoryTree: React.FC<TreeProps> = ({ data, onSelect, selectedId }) => {
  return (
    <div className="py-2">
      {data.map((node) => (
        <TreeNode key={node.id} node={node} onSelect={onSelect} selectedId={selectedId} level={0} />
      ))}
    </div>
  );
};
