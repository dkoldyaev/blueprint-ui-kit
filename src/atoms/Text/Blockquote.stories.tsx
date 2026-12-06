import { Blockquote, Text } from './Text';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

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

const meta: Meta<typeof Blockquote> = {
  title: 'Components/Text/Blockquote',
  component: Blockquote,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic callout and quotation component (`<blockquote>`) for highlighting architectural principles, important notes, and citations with semantic color accents (`tone`) and an optional attribution (`author`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    tone: 'accent',
    author: 'Blueprint Design System Manual',
    children:
      'Every component in the design system snaps to the 32px architecture grid and composes foundational atomic primitives without markup duplication.',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ALL_TONES,
      description: 'Semantic color tone of the vertical accent bar and blockquote surface.',
    },
    author: {
      control: 'text',
      description: 'Author or citation source rendered inside `<cite>` below the quote.',
    },
    children: {
      control: 'text',
      description: 'Main text or React content of the blockquote.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class applied to the blockquote container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Blockquote>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Blockquote` with all controls (`tone`, `author`, `children`, `className`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Blockquote — Quotation / Architectural Callout
        </Text>
        <Text variant="caption" tone="secondary">
          Semantic &lt;blockquote&gt; element with a side accent bar and optional &lt;cite&gt;
          attribution.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Blockquote {...args} />
      </div>
    </div>
  ),
};

export const PropToneAll: Story = {
  name: 'tone — All Tones (Control: children)',
  args: {
    children: 'Architectural rule enforcing strict composition of atomic primitives.',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all primary `tone` variants (`primary`, `accent`, `success`, `warning`, `danger`) simultaneously with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — All Tone Variants (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Edit the quote text in the children control to compare all semantic accent bars:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {(['primary', 'accent', 'success', 'warning', 'danger'] as const).map((t) => (
            <Blockquote key={t} tone={t} author={`tone="${t}"`}>
              {args.children}
            </Blockquote>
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
    children: 'Blockquote with an individually configurable semantic tone.',
  },
  parameters: {
    controls: {
      include: ['tone', 'children'],
    },
    docs: {
      description: {
        story: 'Single blockquote with two controls: `tone` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — Single Blockquote (Controls: tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch tone (&quot;{args.tone}&quot;) and children content:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Blockquote tone={args.tone}>{args.children}</Blockquote>
      </div>
    </div>
  ),
};

export const PropAuthor: Story = {
  name: 'author (Controls: author, children)',
  args: {
    author: 'System Architect — ADR-004',
    children: 'Zero implicit configuration fallbacks in runtime application code.',
  },
  parameters: {
    controls: {
      include: ['author', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `author` prop. Only `author` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          author (Controls: author, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Edit or clear the author field in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Blockquote tone="accent" author={args.author}>
          {args.children}
        </Blockquote>
      </div>
    </div>
  ),
};
