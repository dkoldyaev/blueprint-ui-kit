import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EmptyState } from '../EmptyState';

describe('EmptyState', () => {
  it('renders the default block with a heading and a 4-cell minimum', () => {
    const { container } = render(<EmptyState title="Nothing here" />);
    const root = container.firstElementChild as HTMLElement;
    expect(screen.getByRole('heading', { name: 'Nothing here' })).toBeInTheDocument();
    expect(root.getAttribute('data-size')).toBe('default');
    expect(root.getAttribute('data-min-grids')).toBe('4');
  });

  it('renders the compact row as one grid cell without a heading', () => {
    const { container } = render(
      <EmptyState size="compact" title="No critical gaps" description="All clear" />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute('data-size')).toBe('compact');
    expect(root.getAttribute('data-min-grids')).toBe('1');
    expect(screen.queryByRole('heading')).toBeNull();
    expect(screen.getByText('No critical gaps')).toBeInTheDocument();
    expect(screen.getByText('All clear')).toBeInTheDocument();
  });
});
