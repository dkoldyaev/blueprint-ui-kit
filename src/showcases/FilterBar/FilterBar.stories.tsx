import { Button, Icon, Text } from '../../atoms';
import { FilterBar, type FilterBarProps } from './FilterBar';
import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { SlidersHorizontal } from 'lucide-react';

const SAMPLE_TAGS = [
  { label: 'TypeScript', count: 14 },
  { label: 'React', count: 12 },
  { label: 'Node.js', count: 8 },
  { label: 'Design Systems', count: 6 },
  { label: 'Infrastructure', count: 4 },
] as const;

const meta: Meta<typeof FilterBar> = {
  title: 'Showcases/FilterBar/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Filtering toolbar molecule `FilterBar` (`role="toolbar"`) snapped to the 32px Blueprint Grid. Composes `<Select variant="filter">` dropdowns, `<Text>` dividers, `<TokenList>` + `<Badge variant="chip">` tag filters, and a `<FilterBar.Reset>` button.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    tags: SAMPLE_TAGS,
    selectedTags: ['TypeScript'],
    tagPrefix: '#',
    maxVisibleTags: 5,
    resetLabel: 'Reset',
  },
  argTypes: {
    selects: {
      control: 'object',
      description: 'Array of dropdown filter configurations `FilterBarSelectConfig`.',
    },
    tags: {
      control: 'object',
      description:
        'Array of `FilterBarTagItem` objects (`label`, `count`) for quick click filtering.',
    },
    selectedTags: {
      control: 'object',
      description: 'Array of currently selected tag label strings.',
    },
    tagPrefix: {
      control: 'text',
      description: 'Prefix displayed before each tag label (e.g. `"#"`).',
    },
    maxVisibleTags: {
      control: { type: 'number', min: 1, max: 10, step: 1 },
      description: 'Maximum number of tag chips displayed in the toolbar.',
    },
    hasActiveFilters: {
      control: 'boolean',
      description: 'Explicit flag indicating active filters (controls reset button visibility).',
    },
    resetLabel: {
      control: 'text',
      description: 'Text label of the reset filters button.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof FilterBar>;

function InteractiveFilterBarDemo(args: FilterBarProps): React.ReactElement {
  const [region, setRegion] = useState('eu');
  const [tier, setTier] = useState('');
  const [selectedTags, setSelectedTags] = useState<readonly string[]>(
    args.selectedTags ?? ['TypeScript'],
  );

  const handleToggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const handleReset = () => {
    setRegion('');
    setTier('');
    setSelectedTags([]);
  };

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          FilterBar — Combined filtering toolbar (Selects + Tags + Reset)
        </Text>
        <Text variant="caption" tone="secondary">
          Select a dropdown filter or click tag chips. When any filter is active, the reset trigger
          appears on the right.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <FilterBar
          {...args}
          selects={[
            {
              id: 'region',
              ariaLabel: 'Cluster region',
              value: region,
              onChange: setRegion,
              options: [
                { value: '', label: 'All Regions' },
                { value: 'eu', label: 'Europe (EU-West)' },
                { value: 'us', label: 'North America (US-East)' },
                { value: 'apac', label: 'Asia Pacific (APAC)' },
              ],
            },
            {
              id: 'tier',
              ariaLabel: 'Priority tier',
              value: tier,
              onChange: setTier,
              options: [
                { value: '', label: 'Any Tier' },
                { value: 'p0', label: 'P0 Critical' },
                { value: 'p1', label: 'P1 High' },
              ],
            },
          ]}
          selectedTags={selectedTags}
          onToggleTag={handleToggleTag}
          onReset={handleReset}
        />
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
          'Base interactive demonstration of `FilterBar`. Configure `tagPrefix`, `maxVisibleTags`, `resetLabel`, and `tags` via the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveFilterBarDemo {...args} />,
};

export const PropTagsAndTagPrefix: Story = {
  name: 'tags, selectedTags, tagPrefix & maxVisibleTags (Controls: tags, selectedTags, tagPrefix, maxVisibleTags)',
  args: {
    tags: SAMPLE_TAGS,
    selectedTags: ['TypeScript', 'React'],
    tagPrefix: '#',
    maxVisibleTags: 3,
  },
  parameters: {
    controls: { include: ['tags', 'selectedTags', 'tagPrefix', 'maxVisibleTags'] },
    docs: {
      description: {
        story:
          'The `tags`, `selectedTags`, `tagPrefix`, and `maxVisibleTags` props control the interactive tag chips with counters. Only those four controls are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <InteractiveFilterBarDemo
      tags={args.tags}
      selectedTags={args.selectedTags}
      tagPrefix={args.tagPrefix}
      maxVisibleTags={args.maxVisibleTags}
    />
  ),
};

export const PropResetAndActionsSlot: Story = {
  name: 'resetLabel & hasActiveFilters (Controls: resetLabel, hasActiveFilters)',
  args: {
    hasActiveFilters: true,
    resetLabel: 'Clear all',
  },
  parameters: {
    controls: { include: ['resetLabel', 'hasActiveFilters'] },
    docs: {
      description: {
        story:
          'The `resetLabel` prop sets the reset button text, `hasActiveFilters` forces the reset button to be visible, and `actionsSlot` adds custom trailing action buttons. Only `resetLabel` and `hasActiveFilters` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <InteractiveFilterBarDemo
      tags={SAMPLE_TAGS}
      selectedTags={['TypeScript']}
      hasActiveFilters={args.hasActiveFilters}
      resetLabel={args.resetLabel}
      actionsSlot={
        <Button
          variant="secondary"
          size="sm"
          startIcon={<Icon icon={SlidersHorizontal} size="xs" />}
        >
          More Filters
        </Button>
      }
    />
  ),
};
