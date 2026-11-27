import { Heading, Text } from './Text';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const ALL_LEVELS = [1, 2, 3, 4, 5, 6] as const;
const ALL_TONES = [
  'neutral',
  'primary',
  'secondary',
  'muted',
  'accent',
  'success',
  'warning',
  'danger',
  'info',
] as const;

const meta: Meta<typeof Heading> = {
  title: 'Components/Text/Heading',
  component: Heading,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Semantic heading component (`<h1>`–`<h6>`) aligned to the Blueprint Design System typographic scale.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    level: 2,
    tone: 'primary',
    children: 'Blueprint System Architecture Heading',
  },
  argTypes: {
    level: {
      control: 'inline-radio',
      options: ALL_LEVELS,
      description: 'HTML heading rank (`1` -> `<h1>`, ..., `6` -> `<h6>`).',
    },
    tone: {
      control: 'select',
      options: ALL_TONES,
      description: 'Semantic color tone of the heading.',
    },
    children: {
      control: 'text',
      description: 'Heading text content.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class applied to the heading element.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story: 'Base interactive demonstration of `Heading` with all controls (`level`, `tone`, `children`, `className`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Heading — Semantic section heading (&lt;h1&gt;–&lt;h6&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Automatically selects the h1..h6 HTML tag and corresponding typographic size token.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Heading {...args} />
      </div>
    </div>
  ),
};

export const PropLevelAll: Story = {
  name: 'level — All Levels h1–h6 (Control: children)',
  args: {
    children: 'Blueprint Architecture Heading Specimen',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all heading levels `level={1..6}` simultaneously with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          level — All Levels H1–H6 (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Edit the children control to compare the full heading hierarchy:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {ALL_LEVELS.map((lvl) => (
            <div key={lvl} className={layoutStyles.box}>
              <Text variant="mono" size="2xs" tone="accent">
                &lt;Heading level={'{'}
                {lvl}
                {'}'}&gt; (&lt;h{lvl}&gt;)
              </Text>
              <Heading level={lvl}>{args.children}</Heading>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropLevelSingle: Story = {
  name: 'level — Interactive (Controls: level, children)',
  args: {
    level: 2,
    children: 'Interactive heading of the selected level',
  },
  parameters: {
    controls: {
      include: ['level', 'children'],
    },
    docs: {
      description: {
        story:
          'Single heading with two controls: `level` (`1`..`6`) and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          level — Single Heading (Controls: level, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch level (currently &lt;h{args.level}&gt;) and children text:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Heading level={args.level}>{args.children}</Heading>
        </div>
      </div>
    </div>
  ),
};

export const PropToneAll: Story = {
  name: 'tone — All Tones (Control: children)',
  args: {
    children: 'Heading with semantic color tone',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all semantic `tone` values for a heading with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — All Tones (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Compare all heading color tones with shared children text:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {ALL_TONES.map((t) => (
            <Heading key={t} level={4} tone={t}>
              tone=&quot;{t}&quot; — {args.children}
            </Heading>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropToneSingle: Story = {
  name: 'tone — Interactive (Controls: tone, children)',
  args: {
    tone: 'accent',
    children: 'Accent Section Heading',
  },
  parameters: {
    controls: {
      include: ['tone', 'children'],
    },
    docs: {
      description: {
        story: 'Single heading with two controls: `tone` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — Single Heading (Controls: tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select tone (&quot;{args.tone}&quot;) and heading text:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Heading level={3} tone={args.tone}>
            {args.children}
          </Heading>
        </div>
      </div>
    </div>
  ),
};
