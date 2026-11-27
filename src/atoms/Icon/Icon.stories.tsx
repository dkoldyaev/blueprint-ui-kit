import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Globe,
  Info,
  Layers,
  Search,
  Settings,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../Text';

const ALL_SIZES = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
const ALL_TONES = [
  'inherit',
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

const ICON_COMPONENTS = {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Info,
  Trash2,
  Search,
  Settings,
  Briefcase,
  Globe,
  Layers,
} as const;

const meta: Meta<typeof Icon> = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic `Icon` wrapper around SVG icons from the **`lucide-react`** library. Enforces tokenized sizes from `ICON_SIZE_PX` (`2xs` = 10px, `xs` = 12px, `sm` = 14px, `md` = 16px, `lg` = 20px, `xl` = 24px), semantic color tones (`tone`), and accessible ARIA attributes (`role="img"` when `label` is provided or `aria-hidden="true"` for decorative icons). The full catalog of all `lucide-react` icons is available under `Foundations (Tokens) / Icons`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    icon: Sparkles,
    size: 'md',
    tone: 'accent',
    label: 'Sparkles Icon',
  },
  argTypes: {
    icon: {
      control: 'select',
      options: Object.keys(ICON_COMPONENTS),
      mapping: ICON_COMPONENTS,
      description: 'SVG icon component imported from `lucide-react`.',
    },
    size: {
      control: 'inline-radio',
      options: ALL_SIZES,
      description:
        'Tokenized icon size (`2xs`: 10px, `xs`: 12px, `sm`: 14px, `md`: 16px, `lg`: 20px, `xl`: 24px).',
    },
    tone: {
      control: 'select',
      options: ALL_TONES,
      description: 'Semantic color tone (`inherit` uses the parent `currentColor`).',
    },
    label: {
      control: 'text',
      description:
        'Accessible label (`aria-label`). When provided, sets `role="img"`; when omitted, sets `aria-hidden="true"`.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Icon` with all controls (`icon`, `size`, `tone`, `label`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Icon — Atomic wrapper for lucide-react icons (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Enforces consistent stroke width (strokeWidth=2), tokenized dimensions, and semantic tones.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Icon {...args} />
        </div>
      </div>
    </div>
  ),
};

export const PropIcon: Story = {
  name: 'icon (Control: icon)',
  args: {
    icon: Sparkles,
  },
  parameters: {
    controls: {
      include: ['icon'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `icon` prop with a single `icon` selector from `lucide-react`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          icon (Control: icon)
        </Text>
        <Text variant="caption" tone="secondary">
          Select an icon from lucide-react in the icon control:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Icon icon={args.icon} size="xl" tone="accent" />
        </div>
      </div>
    </div>
  ),
};

export const PropSizeAll: Story = {
  name: 'size — All Sizes 2xs–xl (Control: icon)',
  args: {
    icon: Sparkles,
  },
  parameters: {
    controls: {
      include: ['icon'],
    },
    docs: {
      description: {
        story:
          'Displays all 6 tokenized `size` values (`2xs`, `xs`, `sm`, `md`, `lg`, `xl`) simultaneously with a single `icon` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — All Sizes (Control: icon)
        </Text>
        <Text variant="caption" tone="secondary">
          Select an icon to compare the full 10px..24px scale:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_SIZES.map((sz) => (
            <div key={sz} className={layoutStyles.box}>
              <Text variant="mono" size="2xs" tone="muted">
                {sz}
              </Text>
              <Icon icon={args.icon} size={sz} tone="accent" />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropSizeSingle: Story = {
  name: 'size — Interactive (Controls: size, icon)',
  args: {
    icon: Sparkles,
    size: 'lg',
  },
  parameters: {
    controls: {
      include: ['size', 'icon'],
    },
    docs: {
      description: {
        story: 'Single icon with two controls: `size` and `icon`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          size — Single Icon (Controls: size, icon)
        </Text>
        <Text variant="caption" tone="secondary">
          Switch size (&quot;{args.size}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Icon icon={args.icon} size={args.size} tone="accent" />
        </div>
      </div>
    </div>
  ),
};

export const PropToneAll: Story = {
  name: 'tone — All Tones (Control: icon)',
  args: {
    icon: Sparkles,
  },
  parameters: {
    controls: {
      include: ['icon'],
    },
    docs: {
      description: {
        story:
          'Displays all semantic `tone` values simultaneously with a single `icon` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — All Semantic Tones (Control: icon)
        </Text>
        <Text variant="caption" tone="secondary">
          Compare all color tones on the selected icon:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          {ALL_TONES.map((t) => (
            <div key={t} className={layoutStyles.box}>
              <Text variant="mono" size="2xs" tone="muted">
                {t}
              </Text>
              <Icon icon={args.icon} size="lg" tone={t} />
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
};

export const PropToneSingle: Story = {
  name: 'tone — Interactive (Controls: tone, icon)',
  args: {
    icon: CheckCircle2,
    tone: 'success',
  },
  parameters: {
    controls: {
      include: ['tone', 'icon'],
    },
    docs: {
      description: {
        story: 'Single icon with two controls: `tone` and `icon`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone — Single Icon (Controls: tone, icon)
        </Text>
        <Text variant="caption" tone="secondary">
          Select tone (&quot;{args.tone}&quot;) in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Icon icon={args.icon} size="xl" tone={args.tone} />
        </div>
      </div>
    </div>
  ),
};

export const PropLabel: Story = {
  name: 'label (Control: label)',
  args: {
    label: 'Synchronization status notification',
  },
  parameters: {
    controls: {
      include: ['label'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `label` (`aria-label`) prop with a single `label` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          label (Control: label)
        </Text>
        <Text variant="caption" tone="secondary">
          Current aria-label: &quot;{args.label || 'none (aria-hidden=true)'}&quot;
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <Icon icon={Info} size="lg" tone="info" label={args.label} />
        </div>
      </div>
    </div>
  ),
};
