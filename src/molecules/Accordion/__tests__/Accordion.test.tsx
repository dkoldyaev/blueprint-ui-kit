import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Accordion } from '../Accordion';

describe('Accordion molecule', () => {
  const items = [
    {
      id: 'item1',
      title: 'Zero Implicit Fallbacks Architecture',
      content: 'Strict configuration validation across all runtime services.',
      actionLabel: 'Details',
    },
    {
      id: 'item2',
      title: 'Design System Token Compliance',
      content: 'Automated static verification of canonical CSS custom properties.',
      actionLabel: 'Details',
    },
  ];

  it('renders accordion items with titles and bullets', () => {
    render(<Accordion items={items} />);
    expect(screen.getByText('Zero Implicit Fallbacks Architecture')).toBeTruthy();
    expect(screen.getByText('Design System Token Compliance')).toBeTruthy();
    expect(screen.getAllByText('Details')).toHaveLength(2);
  });

  it('toggles item content when clicking row header', () => {
    render(<Accordion items={items} />);
    expect(
      screen.queryByText('Strict configuration validation across all runtime services.'),
    ).toBeNull();

    const row = screen.getByText('Zero Implicit Fallbacks Architecture');
    fireEvent.click(row);

    expect(
      screen.getByText('Strict configuration validation across all runtime services.'),
    ).toBeTruthy();

    fireEvent.click(row);
    expect(
      screen.queryByText('Strict configuration validation across all runtime services.'),
    ).toBeNull();
  });

  it('calls onToggleItem callback when item state changes', () => {
    const onToggle = vi.fn();
    render(<Accordion items={items} onToggleItem={onToggle} />);

    fireEvent.click(screen.getByText('Zero Implicit Fallbacks Architecture'));
    expect(onToggle).toHaveBeenCalledWith('item1', true);
  });

  it('supports defaultExpandedIds', () => {
    render(<Accordion items={items} defaultExpandedIds={['item2']} />);
    expect(
      screen.getByText('Automated static verification of canonical CSS custom properties.'),
    ).toBeTruthy();
    expect(
      screen.queryByText('Strict configuration validation across all runtime services.'),
    ).toBeNull();
  });

  it('supports hiding bullets', () => {
    const { container } = render(<Accordion items={items} bullet={false} />);
    expect(container.textContent).not.toContain('•');
  });
});
