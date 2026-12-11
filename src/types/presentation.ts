import type { ComponentType } from 'react';

export type SectionId =
  | 'intro'
  | 'fundamentals'
  | 'docker'
  | 'dockerfile'
  | 'best-practices'
  | 'closing';

export interface SlideDefinition {
  id: string;
  number: number;
  title: string;
  section: SectionId;
  sectionLabel: string;
  durationMinutes: number;
  presenterNotes: string[];
  component: ComponentType;
}
