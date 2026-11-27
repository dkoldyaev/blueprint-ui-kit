import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { SortButton, type SortButtonProps, type SortDirection } from './SortButton';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../Text';

const ALL_DIRECTIONS = ['none', 'asc', 'desc'] as const;

const meta: Meta<typeof SortButton> = {
  title: 'Components/Button/SortButton',
  component: SortButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic column sort trigger `SortButton` composed from `<Button variant="ghost">`, `<Text variant="mono">`, and directional icons (`ArrowUp`, `ArrowDown`, `ArrowUpDown` from `lucide-react`). Automatically manages `aria-sort` and `aria-pressed` accessibility attributes.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    direction: 'asc',
    size: 'sm',
    tone: 'neutral',
    iconPosition: 'end',
    disabled: false,
    children: 'UPDATED_AT',
  },
  argTypes: {
    direction: {
      control: 'inline-radio',
      options: ALL_DIRECTIONS,
      description:
        'Current sort direction: `none` (unsorted), `asc` (ascending), `desc` (descending).',
    },
    active: {
      control: 'boolean',
      description: 'Explicit override for the active visual state.',
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md'],
      description: 'Sort button size preset (`sm` or `md`).',
    },
    tone: {
      control: 'select',
      options: [
        'neutral',
        'primary',
        'secondary',
        'muted',
        'accent',
        'success',
        'warning',
        'danger',
        'info',
      ],
      description: 'Semantic color tone for the label and directional arrow icon.',
    },
    iconPosition: {
      control: 'inline-radio',
      options: ['start', 'end'],
      description: 'Placement of the sort arrow icon relative to the label (`start` or `end`).',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables interaction and sort toggling.',
    },
    children: {
      control: 'text',
      description: 'Column or field label.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SortButton>;

function InteractiveSortButtonDemo(args: SortButtonProps): React.ReactElement {
  const [dir, setDir] = useState<SortDirection>(args.direction ?? 'asc');

  React.useEffect(() => {
    if (args.direction !== undefined) {
      setDir(args.direction);
    }
  }, [args.direction]);

  return (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          SortButton — Interactive column sort trigger (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Click the button to toggle asc ↔ desc or adjust properties in the Controls panel.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <SortButton {...args} direction={dir} onToggle={(next) => setDir(next)}>
            {args.children} ({dir.toUpperCase()})
          </SortButton>
        </div>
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
          'Base interactive demonstration of `SortButton` with all controls (`direction`, `size`, `tone`, `iconPosition`, `disabled`, `children`).',
      },
    },
  },
  render: (args) => <InteractiveSortButtonDemo {...args} />,
};

export const PropDirectionAll: Story = {
  name: 'direction — All States (Control: children)',
  args: {
    children: 'SCORE_VALUE',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all 3 `direction` states (`none`, `asc`, `desc`) side by side with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          direction — All Directions (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Edit the column label in the children control:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_DIRECTIONS.map((d) => (
            <SortButton key={d} direction={d}>
              {args.children} ({d})
            </SortButton>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropDirectionSingle: Story = {
  name: 'direction — Interactive (Controls: direction, children)',
  args: {
    direction: 'asc',
    children: 'SCORE_VALUE',
  },
  parameters: {
    controls: {
      include: ['direction', 'children'],
    },
    docs: {
      description: {
        story: 'Single sort button with two controls: `direction` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          direction — Single SortButton (Controls: direction, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch direction (&quot;{args.direction}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <SortButton direction={args.direction}>{args.children}</SortButton>
        </div>
      </div>
    </div>
  ),
};

export const PropIconPosition: Story = {
  name: 'iconPosition (Controls: iconPosition, children)',
  args: {
    iconPosition: 'start',
    children: 'LATENCY_MS',
  },
  parameters: {
    controls: {
      include: ['iconPosition', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `iconPosition` prop (`start` or `end`). Only `iconPosition` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          iconPosition (Controls: iconPosition, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch iconPosition (&quot;{args.iconPosition}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <SortButton direction="desc" iconPosition={args.iconPosition}>
            {args.children}
          </SortButton>
        </div>
      </div>
    </div>
  ),
};

export const PropSizeAndTone: Story = {
  name: 'size & tone (Controls: size, tone, children)',
  args: {
    size: 'md',
    tone: 'success',
    children: 'PRIORITY_RANK',
  },
  parameters: {
    controls: {
      include: ['size', 'tone', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `size` and `tone` props. Only `size`, `tone`, and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size &amp; tone (Controls: size, tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Adjust size (&quot;{args.size}&quot;) and semantic tone (&quot;{args.tone}&quot;):
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <SortButton direction="asc" size={args.size} tone={args.tone}>
            {args.children}
          </SortButton>
        </div>
      </div>
    </div>
  ),
};
