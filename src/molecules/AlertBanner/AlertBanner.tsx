import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { Button, Flex, Icon, Text } from '../../atoms';
import { cn } from '../../utils';
import React from 'react';
import type { SemanticTone } from '../../tokens';
import styles from './AlertBanner.module.css';
import { useBlueprintGrid } from '../../hooks';

export type AlertBannerTone = SemanticTone;

export interface AlertBannerProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  readonly tone?: AlertBannerTone;
  readonly title?: React.ReactNode;
  readonly onDismiss?: () => void;
  readonly dismissLabel?: string;
}

const TONE_ICONS: Record<SemanticTone, typeof Info> = {
  neutral: Info,
  primary: Info,
  secondary: Info,
  muted: Info,
  accent: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: AlertCircle,
};

/**
 * AlertBanner molecule replacing inline status/error/warning banners across pages and modals.
 * Composes `<Flex>`, `<Icon>`, `<Text>`, and `<Button>` and snaps to multiples of the 32px Blueprint grid.
 */
export function AlertBanner({
  tone = 'info',
  title,
  onDismiss,
  dismissLabel = 'Dismiss alert',
  className,
  children,
  ...rest
}: AlertBannerProps): React.ReactElement {
  const bannerRef = useBlueprintGrid<HTMLDivElement>([title, children, tone]);
  const IconComponent = TONE_ICONS[tone];
  const ariaRole = tone === 'danger' || tone === 'warning' ? 'alert' : 'status';

  return (
    <Flex
      ref={bannerRef}
      role={ariaRole}
      align="center"
      justify="between"
      gap="md"
      fullWidth
      data-bp-snap=""
      className={cn(
        styles.banner,
        styles[`tone-${tone}`],
        onDismiss !== undefined && styles.hasDismiss,
        className,
      )}
      {...rest}
    >
      <Flex align="center" gap="md" flex="1" minWidthZero className={styles.body}>
        <Icon icon={IconComponent} size="md" className={styles.icon} />
        <Flex
          direction="column"
          justify="center"
          gap="2xs"
          minWidthZero
          className={styles.textStack}
        >
          {title !== undefined && (
            <Text as="div" variant="mono-label" tone="primary">
              {title}
            </Text>
          )}
          <Text as="div" variant="body" tone="primary">
            {children}
          </Text>
        </Flex>
      </Flex>
      {onDismiss !== undefined && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className={styles.dismissButton}
        >
          <Icon icon={X} size="sm" />
        </Button>
      )}
    </Flex>
  );
}
