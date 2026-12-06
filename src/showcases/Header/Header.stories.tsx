import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { Header } from './Header';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { SearchBar } from '../../molecules';

const meta: Meta<typeof Header> = {
  title: 'Showcases/Header/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'A top application `Header` component aligned to the 32px Blueprint grid. Composes `<Header.Brand>`, a centered `search` slot (which automatically hides adjacent blocks when `searchFocused` is active), a background queue status button (`queueCount`) with a spinner, a primary CTA button (`onPrimaryAction`), an action toolbar (`<Header.Actions>`), a user profile menu (`<Header.UserMenu>`), and a mobile menu toggle (`onMenuToggle`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    title: 'BLUEPRINT.UI',
    subtitle: 'DESIGN SYSTEM',
    queueCount: 2,
    queueLabel: '2 IN QUEUE',
    primaryActionLabel: 'CREATE NEW',
    refreshLabel: 'Refresh',
    showThemeToggle: true,
    theme: 'dark',
    settingsLabel: 'Settings',
    loginLabel: 'Sign in',
    logoutLabel: 'Sign out',
    menuOpen: false,
    searchFocused: false,
    user: {
      name: 'Alex Morgan',
      email: 'alex@blueprint.dev',
    },
  },
  argTypes: {
    title: { control: 'text', description: 'Primary brand title on the left side of the header.' },
    subtitle: { control: 'text', description: 'Brand subtitle below the primary title.' },
    queueCount: {
      control: { type: 'number', min: 0, max: 50, step: 1 },
      description:
        'Number of active tasks in the background queue (when `> 0`, renders a pill button with `<Spinner>`).',
    },
    queueLabel: {
      control: 'text',
      description: 'Custom label for the queue button (defaults to `"${queueCount} IN QUEUE"`).',
    },
    primaryActionLabel: {
      control: 'text',
      description: 'Label for the primary CTA action button (`onPrimaryAction`).',
    },
    showThemeToggle: {
      control: 'boolean',
      description: 'Displays the theme toggle button (`Sun` / `Moon`).',
    },
    theme: {
      control: 'inline-radio',
      options: ['dark', 'light'],
      description: 'Currently active theme for the toggle icon.',
    },
    user: {
      control: 'object',
      description: 'User profile object `HeaderUser` (`name`, `email`, `picture`, `isAnonymous`).',
    },
    menuOpen: {
      control: 'boolean',
      description: 'Mobile menu open state (`Menu` / `X`).',
    },
    searchFocused: {
      control: 'boolean',
      description: 'Forces the search focus mode (expands the centered search slot).',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Header>;

function InteractiveHeaderDemo(args: React.ComponentProps<typeof Header>): React.ReactElement {
  const [search, setSearch] = useState('');
  const [currentTheme, setCurrentTheme] = useState<'dark' | 'light'>(args.theme ?? 'dark');
  const [menuOpen, setMenuOpen] = useState(Boolean(args.menuOpen));

  return (
    <div className={layoutStyles.stackSm}>
      <Header
        {...args}
        theme={currentTheme}
        onThemeToggle={() => setCurrentTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        menuOpen={menuOpen}
        onMenuToggle={() => setMenuOpen((prev) => !prev)}
        search={
          <SearchBar
            value={search}
            onValueChange={setSearch}
            placeholder="Search resources, clusters, tags..."
            aria-label="Global search"
            expandOnFocus
          />
        }
        onPrimaryAction={() => undefined}
        onQueueClick={() => undefined}
        onRefresh={() => undefined}
        onSettingsClick={() => undefined}
        onLogin={() => undefined}
        onLogout={() => undefined}
      />
    </div>
  );
}

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `Header`. Configure `title`, `subtitle`, `queueCount`, `primaryActionLabel`, `showThemeToggle`, `theme`, `user`, and `searchFocused` via the Controls panel.',
      },
    },
  },
  render: (args) => <InteractiveHeaderDemo {...args} />,
};

export const TitleAndSubtitle: Story = {
  name: 'title & subtitle (Controls: title, subtitle)',
  args: {
    title: 'BLUEPRINT.CLOUD',
    subtitle: 'CONTROL PLANE',
  },
  parameters: {
    controls: { include: ['title', 'subtitle'] },
    docs: {
      description: {
        story:
          '`title` and `subtitle` are passed to `<Header.Brand>`. Active controls: `title` and `subtitle`.',
      },
    },
  },
  render: (args) => (
    <InteractiveHeaderDemo title={args.title} subtitle={args.subtitle} queueCount={0} />
  ),
};

export const QueueCountAndPrimaryAction: Story = {
  name: 'queueCount, queueLabel & primaryActionLabel (Controls: queueCount, queueLabel, primaryActionLabel)',
  args: {
    queueCount: 5,
    queueLabel: '5 TASKS IN QUEUE',
    primaryActionLabel: 'CREATE RECORD',
  },
  parameters: {
    controls: { include: ['queueCount', 'queueLabel', 'primaryActionLabel'] },
    docs: {
      description: {
        story:
          'When `queueCount > 0`, a queue status button with a spinner (`queueLabel`) is shown, and when `onPrimaryAction` is provided, a primary CTA button with a `Plus` icon (`primaryActionLabel`) is rendered. Active controls: `queueCount`, `queueLabel`, and `primaryActionLabel`.',
      },
    },
  },
  render: (args) => (
    <InteractiveHeaderDemo
      title="BLUEPRINT.UI"
      subtitle="DESIGN SYSTEM"
      queueCount={args.queueCount}
      queueLabel={args.queueLabel}
      primaryActionLabel={args.primaryActionLabel}
    />
  ),
};

export const UserAndGuestMode: Story = {
  name: 'user, loginLabel & logoutLabel (Controls: user, loginLabel, logoutLabel)',
  args: {
    user: {
      isAnonymous: true,
    },
    loginLabel: 'Sign in with SSO',
    logoutLabel: 'Sign out',
  },
  parameters: {
    controls: { include: ['user', 'loginLabel', 'logoutLabel'] },
    docs: {
      description: {
        story:
          'When `user.isAnonymous === true`, a sign-in button (`loginLabel`) is rendered on the right side of the header; when authenticated, the user avatar, name, and sign-out button (`logoutLabel`) are displayed. Active controls: `user`, `loginLabel`, and `logoutLabel`.',
      },
    },
  },
  render: (args) => (
    <InteractiveHeaderDemo
      title="BLUEPRINT.UI"
      user={args.user}
      loginLabel={args.loginLabel}
      logoutLabel={args.logoutLabel}
      queueCount={0}
    />
  ),
};
