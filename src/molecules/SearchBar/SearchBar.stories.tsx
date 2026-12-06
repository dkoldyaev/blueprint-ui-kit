import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useEffect, useState } from 'react';
import { SearchBar, type SearchBarProps } from './SearchBar';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const meta: Meta<typeof SearchBar> = {
  title: 'Components/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Search input molecule `SearchBar` (`role="searchbox"`) composed from `<Input mono>`, the `Search` icon from `lucide-react`, and a quick clear button (`X`). Supports focus-triggered width expansion (`expandOnFocus`) on the 32px Blueprint Grid and `Escape` key blur.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    value: 'Design Systems Architecture',
    placeholder: 'Search modules, services, tags...',
    expandOnFocus: false,
    disabled: false,
    clearLabel: 'Clear search',
  },
  argTypes: {
    value: {
      control: 'text',
      description: 'Current search query string.',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when the search query is empty.',
    },
    expandOnFocus: {
      control: 'boolean',
      description:
        'When `true`, renders a compact width at rest and smoothly expands across the grid on focus.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables input and hides the clear button.',
    },
    clearLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the quick clear (`X`) button.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SearchBar>;

function ControlledSearchBar(args: SearchBarProps): React.ReactElement {
  const [query, setQuery] = useState(args.value);

  useEffect(() => {
    setQuery(args.value);
  }, [args.value]);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          SearchBar — Search input with quick clear and Escape handling
        </Text>
        <Text variant="caption" tone="secondary">
          Type text or click the trailing X button to clear the query immediately.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <SearchBar {...args} value={query} onValueChange={setQuery} aria-label="Search records" />
      </div>
    </div>
  );
}

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `SearchBar`. Configure `value`, `placeholder`, `expandOnFocus`, `disabled`, and `clearLabel` via the Controls panel.',
      },
    },
  },
  render: (args) => <ControlledSearchBar {...args} />,
};

export const PropExpandOnFocus: Story = {
  name: 'expandOnFocus (Control: expandOnFocus)',
  args: {
    expandOnFocus: true,
  },
  parameters: {
    controls: { include: ['expandOnFocus'] },
    docs: {
      description: {
        story:
          'The `expandOnFocus` prop enables a compact header search mode that expands when focused. Only `expandOnFocus` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <ControlledSearchBar
      value="TypeScript"
      placeholder="Click to expand on focus..."
      expandOnFocus={args.expandOnFocus}
      onValueChange={() => undefined}
    />
  ),
};

export const PropValueAndClearLabel: Story = {
  name: 'value, placeholder & clearLabel (Controls: value, placeholder, clearLabel)',
  args: {
    value: 'Distributed Systems',
    placeholder: 'Enter keyword...',
    clearLabel: 'Clear search query',
  },
  parameters: {
    controls: { include: ['value', 'placeholder', 'clearLabel'] },
    docs: {
      description: {
        story:
          'When `value` is non-empty, a clear button with `aria-label={clearLabel}` appears on the right. Only `value`, `placeholder`, and `clearLabel` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <ControlledSearchBar
      value={args.value}
      placeholder={args.placeholder}
      clearLabel={args.clearLabel}
      onValueChange={() => undefined}
    />
  ),
};

export const PropDisabled: Story = {
  name: 'disabled (Control: disabled)',
  args: {
    disabled: true,
  },
  parameters: {
    controls: { include: ['disabled'] },
    docs: {
      description: {
        story:
          'The `disabled` prop locks the search input and hides the clear button. Only `disabled` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <ControlledSearchBar
      value="Locked search query"
      disabled={args.disabled}
      onValueChange={() => undefined}
    />
  ),
};
