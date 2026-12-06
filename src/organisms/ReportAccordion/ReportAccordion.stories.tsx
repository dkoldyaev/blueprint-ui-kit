import type { Meta, StoryObj } from '@storybook/react-vite';
import { ReportAccordion, type ReportSectionGroup } from './ReportAccordion';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const SAMPLE_SECTIONS: readonly ReportSectionGroup[] = [
  {
    id: 'passed',
    title: 'VERIFIED SPECIFICATIONS',
    tone: 'success',
    defaultExpandedIds: ['m1'],
    items: [
      {
        id: 'm1',
        title: 'Strict Design Token Validation & 32px Grid Alignment',
        content:
          'All UI components pass automated token linting with zero hardcoded pixel or color values.',
      },
      {
        id: 'm2',
        title: 'Core Web Vitals & Bundle Size Budget',
        content: 'Reduced production bundle payload by 42% and maintained LCP below 1.1s.',
      },
    ],
  },
  {
    id: 'warnings',
    title: 'ADVISORY WARNINGS',
    tone: 'warning',
    items: [
      {
        id: 'g1',
        title: 'Optional WebAssembly Acceleration Module',
        content: 'Using standard JavaScript fallback parser when WASM SIMD is unavailable.',
      },
    ],
  },
  {
    id: 'critical',
    title: 'CRITICAL BLOCKERS',
    tone: 'danger',
    items: [
      {
        id: 'c1',
        title: 'Hardware Security Module (HSM) Attestation',
        content: 'Remote attestation certificate expired on the secondary standby node.',
      },
    ],
  },
];

const meta: Meta<typeof ReportAccordion> = {
  title: 'Components/ReportAccordion',
  component: ReportAccordion,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A structured diagnostic report component `ReportAccordion` aligned to the 32px Blueprint grid. Composes a primary `<SectionHeader>` with a `Sparkles` icon, an overall score badge (`scoreLabel`, `scoreTone`), and a re-run action button (`onAction`, `actionLabel`, `actionLoading`), a summary block (`summary`), and categorized section groups (`sections`), each containing its own `<SectionHeader>` and `<Accordion>`.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    title: 'COMPLIANCE DIAGNOSTIC REPORT',
    scoreLabel: '88% Score',
    scoreTone: 'success',
    summary:
      'High compliance across frontend architecture, TypeScript design tokens, and automated test coverage.',
    sections: SAMPLE_SECTIONS,
    actionLabel: 'Re-run Check',
    actionLoading: false,
    defaultActionLabel: 'Evidence',
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Main report title in the top `<SectionHeader>`.',
    },
    scoreLabel: {
      control: 'text',
      description: 'Score badge label displayed next to the main title.',
    },
    scoreTone: {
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
      description: 'Semantic color tone of the score badge (`scoreLabel`).',
    },
    summary: {
      control: 'text',
      description:
        'Executive summary text displayed in the highlighted callout box below the report header.',
    },
    sections: {
      control: 'object',
      description:
        'Array of report section groups `ReportSectionGroup[]` (`id`, `title`, `tone`, `items`, `defaultExpandedIds`).',
    },
    actionLabel: {
      control: 'text',
      description: 'Label for the re-run action button in the right header slot.',
    },
    actionLoading: {
      control: 'boolean',
      description: 'Enables the loading spinner on the action button (`onAction`).',
    },
    defaultActionLabel: {
      control: 'text',
      description: 'Default expand button label for accordion items.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ReportAccordion>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `ReportAccordion`. Configure `title`, `scoreLabel`, `scoreTone`, `summary`, `actionLabel`, `actionLoading`, and `defaultActionLabel` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ReportAccordion — Structured analytical report with categorized accordions
        </Text>
        <Text variant="caption" tone="secondary">
          Used for displaying categorized audit, diagnostic, and compliance inspection results.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ReportAccordion {...args} onAction={() => undefined} />
      </div>
    </div>
  ),
};

export const TitleScoreAndSummary: Story = {
  name: 'title, scoreLabel, scoreTone & summary (Controls: title, scoreLabel, scoreTone, summary)',
  args: {
    title: 'SYSTEM AUDIT REPORT',
    scoreLabel: '55% Partial',
    scoreTone: 'warning',
    summary:
      'Core infrastructure passes baseline checks, but secondary nodes require certificate renewal.',
  },
  parameters: {
    controls: { include: ['title', 'scoreLabel', 'scoreTone', 'summary'] },
    docs: {
      description: {
        story:
          '`title`, `scoreLabel`, and `scoreTone` configure the top report header bar, while `summary` renders the introductory assessment paragraph. Active controls: `title`, `scoreLabel`, `scoreTone`, and `summary`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          title, scoreLabel, scoreTone &amp; summary — Controls: [title, scoreLabel, scoreTone,
          summary]
        </Text>
        <Text variant="caption" tone="secondary">
          Edit title, scoreLabel, scoreTone, and summary in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ReportAccordion
          title={args.title}
          scoreLabel={args.scoreLabel}
          scoreTone={args.scoreTone}
          summary={args.summary}
          sections={SAMPLE_SECTIONS}
        />
      </div>
    </div>
  ),
};

export const ActionAndLoading: Story = {
  name: 'actionLabel, actionLoading & defaultActionLabel (Controls: actionLabel, actionLoading, defaultActionLabel)',
  args: {
    actionLabel: 'Running diagnostics...',
    actionLoading: true,
    defaultActionLabel: 'Trace Log',
  },
  parameters: {
    controls: { include: ['actionLabel', 'actionLoading', 'defaultActionLabel'] },
    docs: {
      description: {
        story:
          'When `onAction` is provided, a button with a `RefreshCw` icon, `actionLabel` text, and `actionLoading` spinner state appears in the report header. Active controls: `actionLabel`, `actionLoading`, and `defaultActionLabel`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          actionLabel, actionLoading &amp; defaultActionLabel — Controls: [actionLabel,
          actionLoading, defaultActionLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle actionLoading in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <ReportAccordion
          title="COMPLIANCE DIAGNOSTIC REPORT"
          scoreLabel="88% Score"
          scoreTone="success"
          sections={SAMPLE_SECTIONS}
          actionLabel={args.actionLabel}
          actionLoading={args.actionLoading}
          defaultActionLabel={args.defaultActionLabel}
          onAction={() => undefined}
        />
      </div>
    </div>
  ),
};
