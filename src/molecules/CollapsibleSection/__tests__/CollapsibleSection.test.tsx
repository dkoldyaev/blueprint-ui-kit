import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CollapsibleSection } from '../CollapsibleSection';

describe('CollapsibleSection molecule', () => {
  it('renders collapsed by default without accessory when not provided', () => {
    render(
      <CollapsibleSection title="System Diagnostics" expandLabel="Expand" collapseLabel="Collapse">
        <div>Section content</div>
      </CollapsibleSection>,
    );

    expect(screen.getByText('System Diagnostics')).toBeTruthy();
    expect(screen.getByText('Expand')).toBeTruthy();
    expect(screen.queryByText('Section content')).toBeNull();
  });

  it('renders optional accessory slot with arbitrary element when provided', () => {
    render(
      <CollapsibleSection
        title="Integration Settings"
        accessory={<span data-testid="custom-tag">Parameters</span>}
      >
        <div>Section content</div>
      </CollapsibleSection>,
    );

    expect(screen.getByTestId('custom-tag')).toBeTruthy();
  });

  it('expands when clicking header', () => {
    render(
      <CollapsibleSection title="System Diagnostics" expandLabel="Expand" collapseLabel="Collapse">
        <div>Section content</div>
      </CollapsibleSection>,
    );

    fireEvent.click(screen.getByText('System Diagnostics'));

    expect(screen.getByText('Section content')).toBeTruthy();
    expect(screen.getByText('Collapse')).toBeTruthy();
  });

  it('does not toggle when clicking accessory element', () => {
    const onToggle = vi.fn();
    render(
      <CollapsibleSection
        title="System Diagnostics"
        onOpenChange={onToggle}
        accessory={<button type="button">Action</button>}
      >
        <div>Section content</div>
      </CollapsibleSection>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Action' }));
    expect(onToggle).not.toHaveBeenCalled();
    expect(screen.queryByText('Section content')).toBeNull();
  });
});
