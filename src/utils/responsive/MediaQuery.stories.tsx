import { Badge, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { MediaQuery } from './MediaQuery';

const MOBILE_SLOT_MAP = {
  none: undefined,
  MobileBadge: (
    <Badge tone="danger" variant="solid" size="md">
      Mobile Viewport (&lt; 768px)
    </Badge>
  ),
} as const;

const TABLET_SLOT_MAP = {
  none: undefined,
  TabletBadge: (
    <Badge tone="warning" variant="solid" size="md">
      Tablet Viewport (768px – 1023px)
    </Badge>
  ),
} as const;

const DESKTOP_SLOT_MAP = {
  DesktopBadge: (
    <Badge tone="success" variant="solid" size="md">
      Desktop Viewport (&gt;= 1024px)
    </Badge>
  ),
} as const;

const WIDE_SLOT_MAP = {
  none: undefined,
  WideBadge: (
    <Badge tone="info" variant="solid" size="md">
      Wide Viewport (&gt;= 1440px)
    </Badge>
  ),
} as const;

const meta: Meta<typeof MediaQuery> = {
  title: 'Utils/Responsive/MediaQuery',
  component: MediaQuery,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Declarative CSS responsive layout switcher `MediaQuery`. Uses pure CSS `@media` rules and `display: contents / none` to toggle `mobile` (< 768px), `tablet` (768px–1023px), `desktop` (>= 1024px), and `wide` (>= 1440px) slots without React re-renders or SSR hydration mismatches.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    mobile: MOBILE_SLOT_MAP.MobileBadge,
    tablet: TABLET_SLOT_MAP.TabletBadge,
    desktop: DESKTOP_SLOT_MAP.DesktopBadge,
    wide: WIDE_SLOT_MAP.WideBadge,
  },
  argTypes: {
    mobile: {
      control: 'select',
      options: Object.keys(MOBILE_SLOT_MAP),
      mapping: MOBILE_SLOT_MAP,
      description: 'Content displayed on mobile viewports (`< 768px`).',
    },
    tablet: {
      control: 'select',
      options: Object.keys(TABLET_SLOT_MAP),
      mapping: TABLET_SLOT_MAP,
      description: 'Content displayed on tablet viewports (`768px - 1023px`).',
    },
    desktop: {
      control: 'select',
      options: Object.keys(DESKTOP_SLOT_MAP),
      mapping: DESKTOP_SLOT_MAP,
      description: 'Primary content for desktop viewports (`>= 1024px`).',
    },
    wide: {
      control: 'select',
      options: Object.keys(WIDE_SLOT_MAP),
      mapping: WIDE_SLOT_MAP,
      description: 'Content for ultrawide monitors (`>= 1440px`).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof MediaQuery>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `MediaQuery`. Resize the browser window or use the Storybook Viewport toolbar and configure the `mobile`, `tablet`, `desktop`, and `wide` slots in the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          MediaQuery — Pure CSS viewport breakpoint switcher
        </Text>
        <Text variant="caption" tone="secondary">
          Switching occurs instantaneously via CSS (@media) without JavaScript listeners.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <MediaQuery {...args} />
      </div>
    </div>
  ),
};

export const MobileAndTablet: Story = {
  name: 'mobile & tablet (Controls: mobile, tablet)',
  args: {
    mobile: MOBILE_SLOT_MAP.MobileBadge,
    tablet: TABLET_SLOT_MAP.TabletBadge,
  },
  parameters: {
    controls: { include: ['mobile', 'tablet'] },
    docs: {
      description: {
        story:
          'When `tablet` is omitted (`tablet={undefined}`), the component automatically applies `.noTablet`, extending the `desktop` slot range down to 768px and above. Active controls: `mobile` and `tablet`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          mobile &amp; tablet — Controls: [mobile, tablet]
        </Text>
        <Text variant="caption" tone="secondary">
          Select none for tablet in the Controls panel to verify the desktop fallback starting at
          768px:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <MediaQuery
          mobile={args.mobile}
          tablet={args.tablet}
          desktop={DESKTOP_SLOT_MAP.DesktopBadge}
        />
      </div>
    </div>
  ),
};

export const DesktopAndWide: Story = {
  name: 'desktop & wide (Controls: desktop, wide)',
  args: {
    desktop: DESKTOP_SLOT_MAP.DesktopBadge,
    wide: WIDE_SLOT_MAP.WideBadge,
  },
  parameters: {
    controls: { include: ['desktop', 'wide'] },
    docs: {
      description: {
        story:
          'The `wide` slot overrides `desktop` on viewports 1440px and wider. Active controls: `desktop` and `wide`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          desktop &amp; wide — Controls: [desktop, wide]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch the wide slot in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <MediaQuery desktop={args.desktop} wide={args.wide} />
      </div>
    </div>
  ),
};
