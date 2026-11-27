import { Building2, FileText, Globe } from 'lucide-react';
import { Link, Text } from './Text';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon';
import layoutStyles from '../../stories/StoryLayout.module.css';

const ICON_MAP = {
  none: undefined,
  Globe: <Icon icon={Globe} size="xs" />,
  Building2: <Icon icon={Building2} size="xs" />,
  FileText: <Icon icon={FileText} size="xs" />,
} as const;

const meta: Meta<typeof Link> = {
  title: 'Components/Text/Link',
  component: Link,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic hyperlink component (`<a>`) in Blueprint style. Supports automatic external link attributes and trailing icon (`external`), leading icon slot (`startIcon`), typographic presets (`variant`), and semantic color tones (`tone`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    href: 'https://example.com/architecture',
    external: true,
    variant: 'body',
    tone: 'accent',
    children: 'Blueprint Architecture Specification',
  },
  argTypes: {
    href: {
      control: 'text',
      description: 'Target URL (`href`).',
    },
    external: {
      control: 'boolean',
      description:
        'When `true`, opens the link in a new tab (`target="_blank" rel="noopener noreferrer"`) and appends a trailing `ExternalLink` icon.',
    },
    variant: {
      control: 'select',
      options: ['body', 'body-sm', 'caption', 'mono', 'mono-label', 'title', 'heading', 'display'],
      description: 'Typographic preset applied to the link text.',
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
      description: 'Semantic color tone of the link.',
    },
    startIcon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description: 'Optional leading icon rendered before the link text (`<Icon />`).',
    },
    children: {
      control: 'text',
      description: 'Link label text.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Link>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `Link` with all controls (`href`, `external`, `variant`, `tone`, `startIcon`, `children`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Link — Hyperlink (&lt;a&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Semantic &lt;a&gt; element with icon slots and safe external navigation attributes.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Link {...args} />
        </div>
      </div>
    </div>
  ),
};

export const PropHref: Story = {
  name: 'href (Controls: href, children)',
  args: {
    href: 'https://github.com/dkoldyaev/blueprint-ui-kit',
    children: 'GitHub Repository',
  },
  parameters: {
    controls: {
      include: ['href', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `href` prop. Only `href` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          href (Controls: href, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Target destination URL: <code>{args.href}</code>
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Link href={args.href}>{args.children}</Link>
        </div>
      </div>
    </div>
  ),
};

export const PropExternal: Story = {
  name: 'external (Controls: external, children)',
  args: {
    external: true,
    children: 'External Documentation (with ExternalLink icon)',
  },
  parameters: {
    controls: {
      include: ['external', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `external` prop. Only `external` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          external (Controls: external, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle external ({String(args.external)}) to show or hide the trailing external link icon:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Link href="https://example.com" external={args.external}>
            {args.children}
          </Link>
        </div>
      </div>
    </div>
  ),
};

export const PropStartIcon: Story = {
  name: 'startIcon (Controls: startIcon, children)',
  args: {
    startIcon: <Icon icon={Building2} size="xs" />,
    children: 'Organization Portal',
  },
  parameters: {
    controls: {
      include: ['startIcon', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `startIcon` slot. Only `startIcon` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          startIcon (Controls: startIcon, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select an icon in the startIcon control:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Link href="https://example.com" startIcon={args.startIcon} external>
            {args.children}
          </Link>
        </div>
      </div>
    </div>
  ),
};
