export type UserRole = 'ADMIN' | 'PRODUCT_MANAGER' | 'USER';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string; // e.g., "Insurance Business System"
  code: string; // e.g., "IBAS"
  department: string; // e.g., "Dev Dept 1"
  description: string;
  managerId: string;
  managerName: string;
  status: 'ACTIVE' | 'INACTIVE';
  stats: {
    docCount: number;
    completeness: number; // 0-100
    healthScore: number; // 0-100
    lastUpdate: string;
  };
}

export interface Category {
  id: string;
  name: string;
  type: 'PUBLIC' | 'PRODUCT';
  parentId: string | null;
  productId?: string;
  isFixed?: boolean;
  children?: Category[];
}

export interface AssetFile {
  id: string;
  name: string;
  ext: string; // pdf, docx, xlsx
  size: number; // in bytes
  uploader: string;
  uploadTime: string;
  version: string; // V1.0
  tags: string[];
  categoryName: string;
  productId?: string;
  downloadCount: number;
}

export interface AuditLog {
  id: string;
  action: 'UPLOAD' | 'DOWNLOAD' | 'DELETE' | 'EDIT';
  user: string;
  target: string; // Filename or Product Name
  time: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'UPLOAD' | 'VERSION' | 'MILESTONE';
}
