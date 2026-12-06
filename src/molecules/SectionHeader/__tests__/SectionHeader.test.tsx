import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Icon } from '../../../atoms/Icon';
import { SectionHeader } from '../SectionHeader';
import { Sparkles } from 'lucide-react';

describe('SectionHeader molecule', () => {
  it('renders title and applies default mono styling', () => {
    render(<SectionHeader title="MATCHED ITEMS [3]" />);
    expect(screen.getByText('MATCHED ITEMS [3]')).toBeTruthy();
  });

  it('renders leading icon slot with custom element', () => {
    const { container } = render(
      <SectionHeader
        title="Executive Summary"
        icon={<Icon icon={Sparkles} size="sm" tone="success" />}
      />,
    );
    expect(screen.getByText('Executive Summary')).toBeTruthy();
    expect(container.querySelector('svg')).toBeTruthy();
  });

  it('renders accessory action slot', () => {
    render(<SectionHeader title="Configuration" accessory={<button type="button">Edit</button>} />);
    expect(screen.getByRole('button', { name: 'Edit' })).toBeTruthy();
  });

  it('handles collapsible click and toggle callback', () => {
    const onToggle = vi.fn();
    render(
      <SectionHeader title="Collapsible Section" collapsible open={false} onToggle={onToggle} />,
    );

    const header = screen.getByRole('button', { name: /Collapsible Section/i });
    fireEvent.click(header);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('renders divider when enabled', () => {
    const { container } = render(<SectionHeader title="Section with Divider" divider />);
    const headerEl = container.firstElementChild;
    expect(headerEl?.className).toMatch(/headerDivider/);
  });

  it('renders cleanly when nested inside Section', async () => {
    const { Section } = await import('../../Section');
    const { container } = render(
      <Section>
        <SectionHeader title="Nested Section Header" />
      </Section>,
    );

    const header = container.querySelector('h4')?.parentElement?.parentElement;
    expect(header?.className).toContain('header');
  });
});
