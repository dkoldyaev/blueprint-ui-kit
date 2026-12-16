import { createContext, useContext } from 'react';

/** Header min height: one 32px grid cell, or one line of the title. */
export type AccordionHeaderMinHeight = 'cell' | 'line';

export interface AccordionContextValue {
  readonly activeExpandedIds: readonly string[];
  readonly toggleItem: (id: string) => void;
  readonly defaultActionLabel?: string;
  readonly bullet?: boolean;
  readonly snapHeaders?: boolean;
  readonly headerMinHeight?: AccordionHeaderMinHeight;
}

export const AccordionContext = createContext<AccordionContextValue | null>(null);

export function useAccordionContext(): AccordionContextValue {
  const ctx = useContext(AccordionContext);
  if (!ctx) {
    throw new Error('Accordion subcomponents must be used within an <Accordion>');
  }
  return ctx;
}
