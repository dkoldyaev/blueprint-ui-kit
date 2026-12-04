import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeaderUserMenu } from './HeaderUserMenu';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Text } from '../../atoms';

const meta: Meta<typeof HeaderUserMenu> = {
  title: 'Components/Header/HeaderUserMenu',
  component: HeaderUserMenu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'User profile subcomponent `HeaderUserMenu` (`Header.UserMenu`). When authenticated, displays the user avatar (or name initial), monospace display name, and sign-out button with a `LogOut` icon. In guest mode (`user.isAnonymous === true`), renders a sign-in button with a `LogIn` icon.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    user: {
      name: 'Dmitry Koldyaev',
      email: 'dmitry@blueprint.dev',
      isAnonymous: false,
    },
    loginLabel: 'Sign in',
    logoutLabel: 'Sign out of account',
  },
  argTypes: {
    user: {
      control: 'object',
      description: 'User profile object `HeaderUser` (`name`, `email`, `picture`, `isAnonymous`).',
    },
    loginLabel: {
      control: 'text',
      description: 'Sign-in button text for guest users (`user.isAnonymous === true`).',
    },
    logoutLabel: {
      control: 'text',
      description: 'Tooltip `title` and `aria-label` for the sign-out button.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof HeaderUserMenu>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `HeaderUserMenu`. Edit fields of the `user` object (`name`, `email`, `isAnonymous`), `loginLabel`, and `logoutLabel` via the Controls panel.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          HeaderUserMenu — User profile and authentication menu in the header
        </Text>
        <Text variant="caption" tone="secondary">
          Automatically generates a user initial badge when no avatar URL (picture) is provided.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <HeaderUserMenu {...args} onLogin={() => undefined} onLogout={() => undefined} />
        </div>
      </div>
    </div>
  ),
};

export const UserAuthenticatedVsAnonymous: Story = {
  name: 'user (Control: user)',
  args: {
    user: {
      isAnonymous: true,
    },
  },
  parameters: {
    controls: { include: ['user'] },
    docs: {
      description: {
        story:
          '`user` determines the display mode: when `user.isAnonymous = true`, a sign-in button is rendered; when `isAnonymous = false`, the user profile pill and sign-out button are shown. Only the `user` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          user (HeaderUser) — Controls: [user]
        </Text>
        <Text variant="caption" tone="secondary">
          Comparison of guest mode (isAnonymous=true) and an authenticated user profile:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <HeaderUserMenu
            user={args.user}
            loginLabel="Sign in with SSO"
            onLogin={() => undefined}
            onLogout={() => undefined}
          />
          <HeaderUserMenu
            user={{ name: 'Alex Morgan', email: 'alex@blueprint.dev' }}
            onLogout={() => undefined}
          />
        </div>
      </div>
    </div>
  ),
};

export const LoginAndLogoutLabels: Story = {
  name: 'loginLabel & logoutLabel (Controls: loginLabel, logoutLabel)',
  args: {
    loginLabel: 'Sign In',
    logoutLabel: 'End session',
  },
  parameters: {
    controls: { include: ['loginLabel', 'logoutLabel'] },
    docs: {
      description: {
        story:
          '`loginLabel` and `logoutLabel` configure the visible text and `aria-label` attributes of the authentication buttons. Active controls: `loginLabel` and `logoutLabel`.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          loginLabel &amp; logoutLabel — Controls: [loginLabel, logoutLabel]
        </Text>
        <Text variant="caption" tone="secondary">
          Customize the button labels in the Controls panel:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div className={layoutStyles.row}>
          <HeaderUserMenu
            user={{ isAnonymous: true }}
            loginLabel={args.loginLabel}
            onLogin={() => undefined}
          />
          <HeaderUserMenu
            user={{ name: 'Elena Architect', email: 'elena@blueprint.dev' }}
            logoutLabel={args.logoutLabel}
            onLogout={() => undefined}
          />
        </div>
      </div>
    </div>
  ),
};
