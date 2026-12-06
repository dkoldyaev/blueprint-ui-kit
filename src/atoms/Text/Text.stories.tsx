import {
  Building2,
  CheckCircle2,
  DollarSign,
  Globe,
  History,
  MapPin,
  Sparkles,
} from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { StatusDot } from '../StatusDot';
import { Text } from './Text';

const ALL_VARIANTS = [
  'display',
  'heading',
  'title',
  'mono-label',
  'body',
  'body-sm',
  'caption',
  'mono',
] as const;

const ALL_SIZES = ['2xs', 'xs', 'sm', 'md', 'base', 'lg', 'xl', '2xl'] as const;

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

const ALL_WEIGHTS = ['regular', 'medium', 'semibold', 'bold'] as const;

const ICON_MAP = {
  none: undefined,
  Globe: <Icon icon={Globe} size="xs" />,
  MapPin: <Icon icon={MapPin} size="xs" />,
  DollarSign: <Icon icon={DollarSign} size="xs" />,
  Sparkles: <Icon icon={Sparkles} size="xs" />,
  History: <Icon icon={History} size="2xs" />,
  Building2: <Icon icon={Building2} size="xs" />,
  CheckCircle2: <Icon icon={CheckCircle2} size="xs" tone="success" />,
  StatusDotInfo: <StatusDot tone="info" size="sm" glow />,
} as const;

const meta: Meta<typeof Text> = {
  title: 'Components/Text/Text',
  component: Text,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Polymorphic atomic typography component `Text`. Supports semantic HTML tag switching (`as`), typographic presets (`variant`), explicit font size tokens (`size`), semantic color tones (`tone`), font weights (`weight`), leading/trailing icon slots (`startIcon`, `endIcon`), single-line truncation (`truncate`), and 32px grid snapping (`snapToGrid`, `lineHeight`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    as: 'span',
    variant: 'body',
    tone: 'primary',
    weight: 'regular',
    truncate: false,
    snapToGrid: false,
    lineHeight: 'auto',
    children: 'Blueprint architectural typography specimen.',
  },
  argTypes: {
    as: {
      control: 'select',
      options: ['span', 'p', 'div', 'h1', 'h2', 'h3', 'h4', 'label', 'code', 'strong', 'time'],
      description: 'HTML element rendered in the DOM.',
    },
    asChild: {
      control: 'boolean',
      description:
        'When `true`, delegates rendering to its single child element via Radix `<Slot>`.',
    },
    variant: {
      control: 'select',
      options: ALL_VARIANTS,
      description: 'Typographic preset (font family, size, letter spacing).',
    },
    size: {
      control: 'select',
      options: ALL_SIZES,
      description: 'Explicit font size token override along the `--ui-font-size-*` scale.',
    },
    tone: {
      control: 'select',
      options: ALL_TONES,
      description: 'Semantic color tone of the text.',
    },
    weight: {
      control: 'inline-radio',
      options: ALL_WEIGHTS,
      description: 'Font weight preset (`font-weight`).',
    },
    truncate: {
      control: 'boolean',
      description:
        'Truncates single-line overflowing text with an ellipsis (`text-overflow: ellipsis`).',
    },
    startIcon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Leading icon or status indicator rendered before the text.',
    },
    endIcon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Trailing icon or status indicator rendered after the text.',
    },
    snapToGrid: {
      control: 'boolean',
      description: 'Quantizes block height to multiples of the 32px grid cell (`--ui-grid-cell`).',
    },
    lineHeight: {
      control: 'inline-radio',
      options: ['auto', 'grid', 0.5],
      description: 'Line height mode: `auto`, `grid` (32px), or `0.5` (16px).',
    },
    children: {
      control: 'text',
      description: 'Text content of the component.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story: 'Base interactive story of `Text` exposing all props for comprehensive exploration.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Text — Foundational polymorphic typography primitive (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Universal text primitive for labels, headings, monospace telemetry, and icon-adorned
          metadata.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Text {...args} />
        </div>
      </div>
    </div>
  ),
};

export const PropSizeAll: Story = {
  name: 'size — All Sizes (Control: children)',
  args: {
    children: 'BLUEPRINT.UI // Font Size Scale 0123456789',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all `size` options (`2xs`, `xs`, `sm`, `md`, `base`, `lg`, `xl`, `2xl`) simultaneously. Only a single `children` control is exposed so you can compare the entire font size scale with custom text.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — All Font Sizes (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Enter custom text in the children control to compare all 8 steps of the --ui-font-size-*
          scale:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {ALL_SIZES.map((sz) => (
            <div key={sz} className={layoutStyles.box}>
              <Text as="div" variant="mono" size="2xs" tone="accent">
                size=&quot;{sz}&quot; (--ui-font-size-{sz})
              </Text>
              <Text as="div" size={sz}>
                {args.children}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropSizeSingle: Story = {
  name: 'size — Interactive (Controls: size, children)',
  args: {
    size: 'lg',
    children: 'Configurable font size on a single text block',
  },
  parameters: {
    controls: {
      include: ['size', 'children'],
    },
    docs: {
      description: {
        story:
          'Interactive demonstration of a single text block with two controls: `size` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — Single Block (Controls: size, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select font size (&quot;{args.size}&quot;) and edit children content:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Text as="div" size={args.size}>
            {args.children}
          </Text>
        </div>
      </div>
    </div>
  ),
};

export const PropVariantAll: Story = {
  name: 'variant — All Variants (Control: children)',
  args: {
    children: 'Blueprint Design System Typography Variant',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all `variant` options (`display`, `heading`, `title`, `mono-label`, `body`, `body-sm`, `caption`, `mono`) simultaneously with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          variant — All Presets (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Update children in Controls to compare all 8 typographic presets:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {ALL_VARIANTS.map((v) => (
            <div key={v} className={layoutStyles.box}>
              <Text as="div" variant="mono" size="2xs" tone="accent">
                variant=&quot;{v}&quot;
              </Text>
              <Text as="div" variant={v}>
                {args.children}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropVariantSingle: Story = {
  name: 'variant — Interactive (Controls: variant, children)',
  args: {
    variant: 'mono-label',
    children: 'STATUS: ACTIVE_WORKER_NODE',
  },
  parameters: {
    controls: {
      include: ['variant', 'children'],
    },
    docs: {
      description: {
        story: 'Single text block with two controls: `variant` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          variant — Single Block (Controls: variant, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch variant (&quot;{args.variant}&quot;) and edit children text:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Text variant={args.variant}>{args.children}</Text>
        </div>
      </div>
    </div>
  ),
};

export const PropToneAll: Story = {
  name: 'tone — All Tones (Control: children)',
  args: {
    children: 'Semantic color tone specimen',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Renders all semantic `tone` values (`neutral`, `primary`, `secondary`, `muted`, `accent`, `success`, `warning`, `danger`, `info`) with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — All Semantic Tones (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Edit the children control to compare all 9 semantic color tones:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {ALL_TONES.map((t) => (
            <div key={t} className={layoutStyles.row}>
              <Text variant="mono" size="xs" tone="muted">
                tone=&quot;{t}&quot;:
              </Text>
              <Text tone={t} weight="semibold">
                {args.children}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropToneSingle: Story = {
  name: 'tone — Interactive (Controls: tone, children)',
  args: {
    tone: 'success',
    children: '99.98% Uptime SLA Verified',
  },
  parameters: {
    controls: {
      include: ['tone', 'children'],
    },
    docs: {
      description: {
        story: 'Single text block with two controls: `tone` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — Single Block (Controls: tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select tone (&quot;{args.tone}&quot;) and text in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Text tone={args.tone} weight="semibold">
            {args.children}
          </Text>
        </div>
      </div>
    </div>
  ),
};

export const PropWeightAll: Story = {
  name: 'weight — All Weights (Control: children)',
  args: {
    children: 'Blueprint Font Weight Scale (400 / 500 / 600 / 700)',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all `weight` options (`regular`, `medium`, `semibold`, `bold`) with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          weight — All Font Weights (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Comparison of all 4 font-weight tokens:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          {ALL_WEIGHTS.map((w) => (
            <Text key={w} as="div" weight={w}>
              weight=&quot;{w}&quot; — {args.children}
            </Text>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropWeightSingle: Story = {
  name: 'weight — Interactive (Controls: weight, children)',
  args: {
    weight: 'bold',
    children: 'Text with configurable font weight',
  },
  parameters: {
    controls: {
      include: ['weight', 'children'],
    },
    docs: {
      description: {
        story: 'Single text block with two controls: `weight` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          weight — Single Block (Controls: weight, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch weight (&quot;{args.weight}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Text weight={args.weight}>{args.children}</Text>
        </div>
      </div>
    </div>
  ),
};

export const PropAs: Story = {
  name: 'as (Controls: as, children)',
  args: {
    as: 'time',
    children: '2026-11-27 10:00 UTC',
  },
  parameters: {
    controls: {
      include: ['as', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the polymorphic `as` prop (`span`, `p`, `div`, `h1`..`h4`, `label`, `code`, `strong`, `time`). Only `as` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          as (Controls: as, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Renders the selected semantic HTML element &lt;{args.as}&gt;:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Text as={args.as}>{args.children}</Text>
        </div>
      </div>
    </div>
  ),
};

export const PropStartAndEndIcons: Story = {
  name: 'startIcon & endIcon (Controls: startIcon, endIcon, children)',
  args: {
    startIcon: <Icon icon={Globe} size="xs" />,
    endIcon: <StatusDot tone="info" size="sm" glow />,
    children: 'Global • EU-West Cluster',
  },
  parameters: {
    controls: {
      include: ['startIcon', 'endIcon', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `startIcon` and `endIcon` slots. Only `startIcon`, `endIcon`, and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          startIcon &amp; endIcon (Controls: startIcon, endIcon, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select leading and trailing icons in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Text startIcon={args.startIcon} endIcon={args.endIcon} tone="info" variant="mono">
            {args.children}
          </Text>
        </div>
      </div>
    </div>
  ),
};

export const PropTruncate: Story = {
  name: 'truncate (Controls: truncate, children)',
  args: {
    truncate: true,
    children:
      'Long architectural heading or metadata string that cleanly truncates with an ellipsis when constrained inside a narrow 320px container',
  },
  parameters: {
    controls: {
      include: ['truncate', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates single-line ellipsis truncation (`truncate`) inside a 320px container. Only `truncate` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          truncate (Controls: truncate, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle truncate ({String(args.truncate)}) inside a 320px box:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.narrowBox}>
          <div className={layoutStyles.box}>
            <Text as="div" truncate={args.truncate}>
              {args.children}
            </Text>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const PropSnapToGridAndLineHeight: Story = {
  name: 'snapToGrid & lineHeight (Controls: snapToGrid, lineHeight, children)',
  args: {
    snapToGrid: true,
    lineHeight: 'grid',
    children: 'Height and line-height quantized to the 32px grid cell (--ui-grid-cell)',
  },
  parameters: {
    controls: {
      include: ['snapToGrid', 'lineHeight', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates snapping text height and line height to the 32px Blueprint Grid. Only `snapToGrid`, `lineHeight`, and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          snapToGrid &amp; lineHeight (Controls: snapToGrid, lineHeight, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle snapToGrid ({String(args.snapToGrid)}) and lineHeight (&quot;{args.lineHeight}
          &quot;):
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.box}>
          <Text
            as="div"
            variant="mono"
            tone="accent"
            snapToGrid={args.snapToGrid}
            lineHeight={args.lineHeight}
          >
            {args.children}
          </Text>
        </div>
      </div>
    </div>
  ),
};
