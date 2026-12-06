import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeaderActions } from './HeaderActions';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const meta: Meta<typeof HeaderActions> = {
  title: 'Showcases/Header/HeaderActions',
  component: HeaderActions,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Icon action buttons subcomponent `HeaderActions` (`Header.Actions`). Renders action buttons for refreshing data (`onRefresh`, `RefreshCw`), toggling the color theme (`showThemeToggle`, `theme`, `Sun`/`Moon`), and opening settings (`onSettingsClick`, `Settings`) using `lucide-react` icons.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    refreshLabel: 'Refresh data',
    showThemeToggle: true,
    theme: 'dark',
    settingsLabel: 'Open settings',
  },
  argTypes: {
    refreshLabel: {
      control: 'text',
      description: 'Tooltip `title` and `aria-label` for the refresh button.',
    },
    showThemeToggle: {
      control: 'boolean',
      description: 'Shows or hides the theme toggle button (`Sun` / `Moon`).',
    },
    theme: {
      control: 'inline-radio',
      options: ['dark', 'light'],
      description: 'Current theme (`dark` shows the `Sun` icon, `light` shows the `Moon` icon).',
    },
    settingsLabel: {
      control: 'text',
      description: 'Tooltip `title` and `aria-label` for the settings button.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof HeaderActions>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `HeaderActions`. Configure `showThemeToggle`, `theme`, `refreshLabel`, and `settingsLabel` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          HeaderActions — Header system utility actions (Refresh, Theme, Settings)
        </Text>
        <Text variant="caption" tone="secondary">
          Renders 32x32px icon buttons aligned to the Blueprint grid.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <HeaderActions
            {...args}
            onRefresh={() => undefined}
            onThemeToggle={() => undefined}
            onSettingsClick={() => undefined}
          />
        </div>
      </div>
    </div>
  ),
};

export const ShowThemeToggleAndTheme: Story = {
  name: 'showThemeToggle & theme (Controls: showThemeToggle, theme)',
  args: {
    showThemeToggle: true,
    theme: 'dark',
  },
  parameters: {
    controls: { include: ['showThemeToggle', 'theme'] },
    docs: {
      description: {
        story:
          '`showThemeToggle` enables the theme switcher button, while `theme` (`"dark" | "light"`) toggles the icon between `Sun` and `Moon`. Active controls: `showThemeToggle` and `theme`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          showThemeToggle &amp; theme — Controls: [showThemeToggle, theme]
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle theme (&quot;dark&quot; / &quot;light&quot;) and showThemeToggle in the Controls
          panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <HeaderActions
            showThemeToggle={args.showThemeToggle}
            theme={args.theme}
            onThemeToggle={() => undefined}
          />
        </div>
      </div>
    </div>
  ),
};

export const RefreshAndSettingsLabels: Story = {
  name: 'refreshLabel & settingsLabel (Controls: refreshLabel, settingsLabel)',
  args: {
    refreshLabel: 'Synchronize workspace data',
    settingsLabel: 'Workspace preferences and columns',
  },
  parameters: {
    controls: { include: ['refreshLabel', 'settingsLabel'] },
    docs: {
      description: {
        story:
          'The refresh and settings buttons are rendered when `onRefresh` and `onSettingsClick` handlers are provided, and their `aria-label`/`title` attributes are controlled by `refreshLabel` and `settingsLabel`. Active controls: `refreshLabel` and `settingsLabel`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          refreshLabel &amp; settingsLabel — Controls: [refreshLabel, settingsLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Hover over the buttons to inspect their title / aria-label attributes:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <HeaderActions
            refreshLabel={args.refreshLabel}
            settingsLabel={args.settingsLabel}
            showThemeToggle={false}
            onRefresh={() => undefined}
            onSettingsClick={() => undefined}
          />
        </div>
      </div>
    </div>
  ),
};
