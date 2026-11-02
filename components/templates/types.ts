import { CVDocument } from '@/lib/types';
import { PaginatedPage } from '@/lib/pagination';

export interface TemplateProps {
  cv: CVDocument;
  pages: PaginatedPage[];
  totalPages: number;
}
