import { Flex, Text } from '../../atoms';
import { cn } from '../../utils';
import React from 'react';
import styles from './Header.module.css';

export interface HeaderBrandProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  readonly title?: React.ReactNode;
  readonly subtitle?: React.ReactNode;
  readonly brandIcon?: React.ReactNode;
  readonly className?: string;
  readonly children?: React.ReactNode;
}

export function HeaderBrand({
  title = 'BLUEPRINT.UI',
  subtitle = 'DESIGN SYSTEM',
  brandIcon,
  className,
  children,
  ...rest
}: HeaderBrandProps): React.ReactElement {
  return (
    <Flex align="center" gap="md" className={cn(styles.brand, className)} {...rest}>
      <Flex align="center" justify="center" className={styles.brandIcon}>
        {brandIcon !== undefined ? (
          brandIcon
        ) : (
          <span className={styles.blueprintMark} aria-hidden="true" />
        )}
      </Flex>
      <Flex direction="column" justify="center" className={styles.brandText}>
        <Text as="h1" variant="mono-label" className={styles.brandTitle}>
          {title}
        </Text>
        {subtitle !== undefined && (
          <Text as="p" variant="caption" tone="muted" className={styles.brandSubtitle}>
            {subtitle}
          </Text>
        )}
      </Flex>
      {children}
    </Flex>
  );
}
