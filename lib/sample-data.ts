import { CVDocument } from './types';
import { createEmptyCV } from './storage';

export function getBlankCV(title: string = 'Untitled CV'): CVDocument {
  return createEmptyCV(title);
}
