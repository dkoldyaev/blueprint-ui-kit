import { Award, Ban, CheckCircle2, Clock, MapPin, Sparkles, Tag } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';
import { Icon } from '../Icon';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../Text';

const ALL_VARIANTS = ['subtle', 'solid', 'outline', 'chip', 'counter', 'ghost'] as const;
const ALL_SIZES = ['xs', 'sm', 'md', 'lg'] as const;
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
  Sparkles: <Icon icon={Sparkles} size="2xs" />,
  Award: <Icon icon={Award} size="2xs" />,
  CheckCircle2: <Icon icon={CheckCircle2} size="2xs" />,
  Clock: <Icon icon={Clock} size="2xs" />,
  Ban: <Icon icon={Ban} size="2xs" />,
  MapPin: <Icon icon={MapPin} size="2xs" />,
  Tag: <Icon icon={Tag} size="2xs" />,
} as const;

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Universal atomic `Badge` component for displaying semantic statuses, metrics, category chips, and numeric counters. Composes `<Text variant="mono">`, `<Icon>`, and `<Button>` for the optional removal trigger (`onRemove`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    tone: 'primary',
    variant: 'subtle',
    size: 'md',
    interactive: false,
    active: false,
    removeLabel: 'Remove',
    children: 'Badge Token',
  },
  argTypes: {
    tone: {
      control: 'select',
      options: ALL_TONES,
      description: 'Semantic color tone of the badge.',
    },
    variant: {
      control: 'select',
      options: ALL_VARIANTS,
      description:
        'Visual style variant (`subtle`, `solid`, `outline`, `chip`, `counter`, `ghost`).',
    },
    size: {
      control: 'inline-radio',
      options: ALL_SIZES,
      description: 'Badge size preset (`xs`, `sm`, `md`, `lg`).',
    },
    icon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Leading icon slot rendered before the label (`<Icon />`).',
    },
    endIcon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Trailing icon slot rendered after the label (`<Icon />`).',
    },
    interactive: {
      control: 'boolean',
      description:
        'Enables interactive button behavior (`role="button"`, `tabIndex=0`, hover feedback).',
    },
    active: {
      control: 'boolean',
      description: 'Marks an interactive badge as active/selected (`aria-pressed="true"`).',
    },
    removeLabel: {
      control: 'text',
      description:
        'Accessible `aria-label` for the remove action button when `onRemove` is provided.',
    },
    children: {
      control: 'text',
      description: 'Text label or numeric value rendered inside the badge.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Badge` with all controls (`variant`, `tone`, `size`, `icon`, `endIcon`, `interactive`, `active`, `children`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Badge — Universal status indicator, chip, and counter (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Use the Controls panel to interactively test all component properties.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Badge {...args} />
        </div>
      </div>
    </div>
  ),
};

export const PropVariantAll: Story = {
  name: 'variant — All Variants (Controls: tone, children)',
  args: {
    tone: 'primary',
    children: 'Badge',
  },
  parameters: {
    controls: {
      include: ['tone', 'children'],
    },
    docs: {
      description: {
        story:
          'Displays all 6 `variant` options (`subtle`, `solid`, `outline`, `chip`, `counter`, `ghost`) side by side. Only `tone` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          variant — All Variants (Controls: tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Adjust tone and children to compare all 6 visual variants:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_VARIANTS.map((v) => (
            <Badge key={v} variant={v} tone={args.tone}>
              {args.children} ({v})
            </Badge>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropVariantSingle: Story = {
  name: 'variant — Interactive (Controls: variant, children)',
  args: {
    variant: 'solid',
    children: 'Verified',
  },
  parameters: {
    controls: {
      include: ['variant', 'children'],
    },
    docs: {
      description: {
        story: 'Single interactive badge with only two controls: `variant` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          variant — Single Badge (Controls: variant, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch variant (&quot;{args.variant}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Badge variant={args.variant} tone="success">
            {args.children}
          </Badge>
        </div>
      </div>
    </div>
  ),
};

export const PropToneAll: Story = {
  name: 'tone — All Tones (Control: children)',
  args: {
    children: 'Status',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all semantic `tone` values simultaneously with a single `children` content control.',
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
          Update the children control to compare all 9 semantic tones:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_TONES.map((t) => (
            <Badge key={t} tone={t}>
              {args.children} ({t})
            </Badge>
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
    children: 'Active Node',
  },
  parameters: {
    controls: {
      include: ['tone', 'children'],
    },
    docs: {
      description: {
        story: 'Single badge with two controls: `tone` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — Single Badge (Controls: tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select tone (&quot;{args.tone}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Badge tone={args.tone}>{args.children}</Badge>
        </div>
      </div>
    </div>
  ),
};

export const PropSizeAll: Story = {
  name: 'size — All Sizes (Control: children)',
  args: {
    children: 'Size Token',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Displays all `size` options (`xs`, `sm`, `md`, `lg`) side by side with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — All Sizes (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Comparison of xs, sm, md, and lg badge sizes:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_SIZES.map((sz) => (
            <Badge key={sz} size={sz} tone="primary">
              {args.children} ({sz})
            </Badge>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropSizeSingle: Story = {
  name: 'size — Interactive (Controls: size, children)',
  args: {
    size: 'md',
    children: 'Badge Size',
  },
  parameters: {
    controls: {
      include: ['size', 'children'],
    },
    docs: {
      description: {
        story: 'Single badge with two controls: `size` and `children`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — Single Badge (Controls: size, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch size (&quot;{args.size}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Badge size={args.size} tone="primary">
            {args.children}
          </Badge>
        </div>
      </div>
    </div>
  ),
};

export const PropIconAndEndIcon: Story = {
  name: 'icon & endIcon (Controls: icon, endIcon, children)',
  args: {
    icon: <Icon icon={Award} size="2xs" />,
    endIcon: <Icon icon={Sparkles} size="2xs" />,
    children: 'Featured Module',
  },
  parameters: {
    controls: {
      include: ['icon', 'endIcon', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `icon` and `endIcon` slots. Only `icon`, `endIcon`, and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          icon &amp; endIcon (Controls: icon, endIcon, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select icons for the leading icon and trailing endIcon slots in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Badge tone="success" icon={args.icon} endIcon={args.endIcon}>
            {args.children}
          </Badge>
        </div>
      </div>
    </div>
  ),
};

export const PropInteractiveAndActive: Story = {
  name: 'interactive & active (Controls: interactive, active, children)',
  args: {
    interactive: true,
    active: true,
    children: 'TypeScript (14)',
  },
  parameters: {
    controls: {
      include: ['interactive', 'active', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates `interactive` and `active` props. Only `interactive`, `active`, and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          interactive &amp; active (Controls: interactive, active, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle interactive ({String(args.interactive)}) and active ({String(args.active)}):
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Badge
            variant="chip"
            tone={args.active ? 'accent' : 'neutral'}
            interactive={args.interactive}
            active={args.active}
          >
            {args.children}
          </Badge>
        </div>
      </div>
    </div>
  ),
};

export const PropRemoveLabel: Story = {
  name: 'onRemove & removeLabel (Controls: removeLabel, children)',
  args: {
    removeLabel: 'Remove React 19 tag',
    children: 'React 19',
  },
  parameters: {
    controls: {
      include: ['removeLabel', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the removal button inside a badge. Only `removeLabel` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          onRemove &amp; removeLabel (Controls: removeLabel, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Configure the remove button aria-label (removeLabel=&quot;{args.removeLabel}&quot;):
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Badge
            variant="chip"
            size="sm"
            tone="primary"
            removeLabel={args.removeLabel}
            onRemove={() => undefined}
          >
            {args.children}
          </Badge>
        </div>
      </div>
    </div>
  ),
};
