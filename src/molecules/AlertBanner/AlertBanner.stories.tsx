import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlertBanner } from './AlertBanner';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const meta: Meta<typeof AlertBanner> = {
  title: 'Components/AlertBanner',
  component: AlertBanner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Molecule `AlertBanner` — informational or status notification banner quantized to the 32px Blueprint Grid. Automatically selects the matching `lucide-react` icon (`Info`, `CheckCircle2`, `AlertTriangle`, `AlertCircle`) and ARIA live role (`role="status"` or `role="alert"`) based on the semantic `tone`. Composes `<Icon>`, `<Text>`, and a dismiss `<Button>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    tone: 'info',
    title: 'EVENT STREAM CONNECTED',
    children: 'Real-time background worker telemetry stream is active.',
    dismissLabel: 'Dismiss notification',
  },
  argTypes: {
    tone: {
      control: 'inline-radio',
      options: ['info', 'success', 'warning', 'danger'],
      description:
        'Semantic banner tone (`info`, `success`, `warning`, `danger`), determining color, icon, and ARIA `role` (`status` / `alert`).',
    },
    title: {
      control: 'text',
      description: 'Monospace banner heading (`<Text variant="mono-label">`).',
    },
    children: {
      control: 'text',
      description: 'Main message body text.',
    },
    dismissLabel: {
      control: 'text',
      description: 'Accessible `aria-label` for the dismiss button.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof AlertBanner>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `AlertBanner`. Configure `tone`, `title`, `children`, and `dismissLabel` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          AlertBanner — System notification and alert banner (All Controls)
        </Text>
        <Text variant="caption" tone="secondary">
          Quantized to multiples of 32px (--ui-grid-cell) with an optional dismiss trigger.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <AlertBanner {...args} onDismiss={() => undefined} />
      </div>
    </div>
  ),
};

export const PropToneAll: Story = {
  name: 'tone — All 4 Tones (Control: children)',
  args: {
    children: 'Sample notification message for comparing all 4 semantic banner tones.',
  },
  parameters: {
    controls: { include: ['children'] },
    docs: {
      description: {
        story:
          'Showcase of all 4 `tone` values: `info`, `success`, `warning`, `danger`. Only `children` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone (All 4 tones simultaneously) — Controls: [children]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit the children text in Controls across all 4 banners:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.stackSm}>
          <AlertBanner tone="info" title="tone='info'">
            {args.children}
          </AlertBanner>
          <AlertBanner tone="success" title="tone='success'">
            {args.children}
          </AlertBanner>
          <AlertBanner tone="warning" title="tone='warning'">
            {args.children}
          </AlertBanner>
          <AlertBanner tone="danger" title="tone='danger'">
            {args.children}
          </AlertBanner>
        </div>
      </div>
    </div>
  ),
};

export const PropToneSingle: Story = {
  name: 'tone — Interactive (Controls: tone, children)',
  args: {
    tone: 'warning',
    children: 'Configuration was modified after the last verification run. Please re-run analysis.',
  },
  parameters: {
    controls: { include: ['tone', 'children'] },
    docs: {
      description: {
        story:
          'Interactive `tone` configuration on a single banner. Only `tone` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone (Single banner) — Controls: [tone, children]
        </Text>
        <Text variant="caption" tone="secondary">
          Switch tone and message text in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <AlertBanner tone={args.tone} title="CONFIGURATION NOTICE">
          {args.children}
        </AlertBanner>
      </div>
    </div>
  ),
};

export const PropTitleAndChildren: Story = {
  name: 'title & children (Controls: title, children)',
  args: {
    title: 'SNAPSHOT #4 GENERATED',
    children: 'Schema validation score increased to 94%.',
  },
  parameters: {
    controls: { include: ['title', 'children'] },
    docs: {
      description: {
        story:
          'The `title` prop renders an optional top monospace heading, while `children` renders the main message body. Only `title` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          title &amp; children — Controls: [title, children]
        </Text>
        <Text variant="caption" tone="secondary">
          Comparison of a banner with a heading (title) and a compact single-line banner without
          title:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <AlertBanner tone="success" title={args.title}>
          {args.children}
        </AlertBanner>
        <AlertBanner tone="success" title={undefined}>
          {args.children}
        </AlertBanner>
      </div>
    </div>
  ),
};

export const PropOnDismissAndDismissLabel: Story = {
  name: 'onDismiss & dismissLabel (Control: dismissLabel)',
  args: {
    dismissLabel: 'Dismiss error alert',
  },
  parameters: {
    controls: { include: ['dismissLabel'] },
    docs: {
      description: {
        story:
          'When `onDismiss` is provided, a trailing close button with the `X` icon and `aria-label={dismissLabel}` is rendered. Only `dismissLabel` is exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          onDismiss &amp; dismissLabel — Controls: [dismissLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Configure dismissLabel in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <AlertBanner
          tone="danger"
          title="RATE LIMIT EXCEEDED"
          dismissLabel={args.dismissLabel}
          onDismiss={() => undefined}
        >
          Task has been queued for an automatic retry in 60 seconds.
        </AlertBanner>
      </div>
    </div>
  ),
};
