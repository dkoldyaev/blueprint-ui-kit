import { ArrowRight, Plus, RefreshCw, Sparkles, Trash2 } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { Icon } from '../Icon';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../Text';

const ALL_VARIANTS = ['primary', 'secondary', 'ghost'] as const;
const ALL_SIZES = ['sm', 'md', 'lg'] as const;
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

const ICON_MAP = {
  none: undefined,
  Sparkles: <Icon icon={Sparkles} size="sm" />,
  Plus: <Icon icon={Plus} size="sm" />,
  Trash2: <Icon icon={Trash2} size="sm" />,
  RefreshCw: <Icon icon={RefreshCw} size="sm" />,
  ArrowRight: <Icon icon={ArrowRight} size="sm" />,
} as const;

const meta: Meta<typeof Button> = {
  title: 'Components/Button/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic `Button` component snapped to the 32px Blueprint Grid (`--ui-grid-cell`). Supports visual variants (`primary`, `secondary`, `ghost`), semantic color tones (`tone`), sizes (`sm`, `md`, `lg`, `icon`, `icon-sm`, `icon-xs`), asynchronous `loading` state with `<Spinner>`, full-width expansion (`fullWidth`), and icon slots (`startIcon`, `endIcon`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    variant: 'primary',
    size: 'md',
    tone: 'neutral',
    loading: false,
    disabled: false,
    fullWidth: false,
    children: 'Execute Action',
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ALL_VARIANTS,
      description:
        'Visual style variant: `primary` (solid fill), `secondary` (outlined), `ghost` (transparent).',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'icon', 'icon-sm', 'icon-xs'],
      description:
        'Button height on the 32px grid (`sm` = 24px, `md` = 32px, `lg` = 40px, plus square icon button presets).',
    },
    tone: {
      control: 'select',
      options: ALL_TONES,
      description:
        'Semantic color tone (`danger` for destructive actions, `success` for confirmations, etc.).',
    },
    loading: {
      control: 'boolean',
      description:
        'Displays `<Spinner size="sm" />` and prevents duplicate clicks (`aria-busy="true"`).',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables button interaction (`disabled`).',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Expands the button to 100% of its parent container width.',
    },
    startIcon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Leading icon rendered before the button label (`<Icon />`).',
    },
    endIcon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Trailing icon rendered after the button label (`<Icon />`).',
    },
    asChild: {
      control: 'boolean',
      description: 'Delegates rendering to the single child element via Radix `<Slot>`.',
    },
    children: {
      control: 'text',
      description: 'Button text label.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Button` with all controls (`variant`, `tone`, `size`, `loading`, `disabled`, `fullWidth`, `startIcon`, `endIcon`, `children`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Button — Primary interactive action trigger (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Strictly aligned to the 32px grid with support for icons, semantic tones, and loading
          states.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Button {...args} />
        </div>
      </div>
    </div>
  ),
};

export const PropVariantAll: Story = {
  name: 'variant — All Variants (Control: children)',
  args: {
    children: 'Execute Action',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all 3 `variant` styles (`primary`, `secondary`, `ghost`) simultaneously with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          variant — All Variants (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Update the children control to compare primary, secondary, and ghost variants:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_VARIANTS.map((v) => (
            <Button key={v} variant={v}>
              {args.children} ({v})
            </Button>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropVariantSingle: Story = {
  name: 'variant — Interactive (Controls: variant, children)',
  args: {
    variant: 'primary',
    children: 'Configurable Button Variant',
  },
  parameters: {
    controls: {
      include: ['variant', 'children'],
    },
    docs: {
      description: {
        story: 'Single button with two controls: `variant` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          variant — Single Button (Controls: variant, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch variant (&quot;{args.variant}&quot;) and children label:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Button variant={args.variant}>{args.children}</Button>
        </div>
      </div>
    </div>
  ),
};

export const PropToneAll: Story = {
  name: 'tone — Across All Variants (Controls: tone, children)',
  args: {
    tone: 'danger',
    children: 'Action',
  },
  parameters: {
    controls: {
      include: ['tone', 'children'],
    },
    docs: {
      description: {
        story:
          'Shows how the selected semantic `tone` applies across all 3 button variants (`primary`, `secondary`, `ghost`). Only `tone` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone (Controls: tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select tone (&quot;{args.tone}&quot;) in Controls to preview it across primary, secondary,
          and ghost buttons:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Button variant="primary" tone={args.tone}>
            Primary ({args.tone}): {args.children}
          </Button>
          <Button variant="secondary" tone={args.tone}>
            Secondary ({args.tone}): {args.children}
          </Button>
          <Button variant="ghost" tone={args.tone}>
            Ghost ({args.tone}): {args.children}
          </Button>
        </div>
      </div>
    </div>
  ),
};

export const PropSizeAll: Story = {
  name: 'size — All Sizes (Control: children)',
  args: {
    children: 'Button Scale',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all `size` options (`sm`, `md`, `lg`, `icon`, `icon-sm`, `icon-xs`) with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — All 32px Grid Sizes (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Comparison of all text and icon button sizes:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_SIZES.map((sz) => (
            <Button key={sz} size={sz} variant="primary">
              {args.children} ({sz})
            </Button>
          ))}
          <Button size="icon" variant="secondary" aria-label="icon 32px">
            <Icon icon={Plus} size="sm" />
          </Button>
          <Button size="icon-sm" variant="secondary" aria-label="icon-sm 24px">
            <Icon icon={Plus} size="xs" />
          </Button>
          <Button size="icon-xs" variant="secondary" aria-label="icon-xs 20px">
            <Icon icon={Plus} size="2xs" />
          </Button>
        </div>
      </div>
    </div>
  ),
};

export const PropSizeSingle: Story = {
  name: 'size — Interactive (Controls: size, children)',
  args: {
    size: 'md',
    children: 'Sized Button',
  },
  parameters: {
    controls: {
      include: ['size', 'children'],
    },
    docs: {
      description: {
        story: 'Single button with two controls: `size` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — Single Button (Controls: size, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch size (&quot;{args.size}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Button size={args.size} variant="primary">
            {args.children}
          </Button>
        </div>
      </div>
    </div>
  ),
};

export const PropLoading: Story = {
  name: 'loading (Controls: loading, children)',
  args: {
    loading: true,
    children: 'Processing Task...',
  },
  parameters: {
    controls: {
      include: ['loading', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `loading` prop. Only `loading` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          loading (Controls: loading, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle loading ({String(args.loading)}) to test the inline spinner across button variants:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Button variant="primary" loading={args.loading}>
            {args.children}
          </Button>
          <Button variant="secondary" loading={args.loading}>
            {args.children}
          </Button>
        </div>
      </div>
    </div>
  ),
};

export const PropDisabled: Story = {
  name: 'disabled (Controls: disabled, children)',
  args: {
    disabled: true,
    children: 'Action Locked',
  },
  parameters: {
    controls: {
      include: ['disabled', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `disabled` prop. Only `disabled` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          disabled (Controls: disabled, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle disabled ({String(args.disabled)}) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Button variant="primary" disabled={args.disabled}>
            {args.children}
          </Button>
          <Button variant="secondary" disabled={args.disabled}>
            {args.children}
          </Button>
        </div>
      </div>
    </div>
  ),
};

export const PropFullWidth: Story = {
  name: 'fullWidth (Controls: fullWidth, children)',
  args: {
    fullWidth: true,
    children: 'Full-Width Container Button',
  },
  parameters: {
    controls: {
      include: ['fullWidth', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `fullWidth` prop. Only `fullWidth` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          fullWidth (Controls: fullWidth, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle fullWidth ({String(args.fullWidth)}) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <Button variant="primary" fullWidth={args.fullWidth}>
          {args.children}
        </Button>
      </div>
    </div>
  ),
};

export const PropStartAndEndIcons: Story = {
  name: 'startIcon & endIcon (Controls: startIcon, endIcon, children)',
  args: {
    startIcon: <Icon icon={Sparkles} size="sm" />,
    endIcon: <Icon icon={ArrowRight} size="sm" />,
    children: 'Run Automated Analysis',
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
          Select icons in startIcon and endIcon in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Button variant="primary" startIcon={args.startIcon} endIcon={args.endIcon}>
            {args.children}
          </Button>
        </div>
      </div>
    </div>
  ),
};
