import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Button, Flex, Icon, Text } from '../../atoms';
import { cn } from '../../utils';
import React from 'react';
import styles from './Modal.module.css';
import { useModalContext } from './ModalContext';
import { X } from 'lucide-react';

export interface ModalHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  readonly title?: React.ReactNode;
  readonly description?: React.ReactNode;
  /** Primary icon displayed alongside title in the header */
  readonly icon?: React.ReactNode;
  readonly actions?: React.ReactNode;
  readonly meta?: React.ReactNode;
  readonly tabs?: React.ReactNode;
  readonly hideCloseButton?: boolean;
  readonly closeLabel?: string;
  readonly onClose?: () => void;
  readonly children?: React.ReactNode;
  readonly className?: string;
}

export interface ModalHeaderMetaProps extends React.HTMLAttributes<HTMLElement> {
  readonly children: React.ReactNode;
  readonly className?: string;
}

/**
 * Metadata row subcomponent inside ModalHeader for badges and indicators.
 */
export function ModalHeaderMeta({
  children,
  className,
  ...restProps
}: ModalHeaderMetaProps): React.ReactElement {
  return (
    <Flex wrap align="center" gap="sm" className={cn(styles.headerMeta, className)} {...restProps}>
      {children}
    </Flex>
  );
}

/**
 * Accessible header organism for modal dialogs and inspect panels.
 * Decomposes the dialog header into standard title/description/action zones,
 * metadata badges, and tabs while preserving Radix UI ARIA wiring.
 */
function ModalHeaderRoot({
  title,
  description,
  icon,
  actions,
  meta,
  tabs,
  hideCloseButton = false,
  closeLabel,
  onClose,
  children,
  className,
  ...restProps
}: ModalHeaderProps): React.ReactElement {
  const modalContext = useModalContext();
  const effectiveOnClose = onClose ?? modalContext?.onClose;
  const effectiveCloseLabel = closeLabel ?? modalContext?.closeLabel ?? 'Close modal';
  const isInsideDialog = modalContext !== null;
  const hasTabs = tabs !== undefined;

  const showTopRow =
    title !== undefined ||
    actions !== undefined ||
    (!hideCloseButton && effectiveOnClose !== undefined);

  return (
    <Flex
      direction="column"
      justify="between"
      gap="md"
      data-bp-snap=""
      data-min-grids="2"
      className={cn(styles.header, 'bp-snap', hasTabs && styles.headerWithTabs, className)}
      {...restProps}
    >
      <Flex direction="column" gap="md" className={styles.headerBeforeTabs}>
        {showTopRow && (
          <Flex align="start" justify="between" gap="lg" fullWidth className={styles.headerTop}>
            <Flex direction="column" gap="xs" minWidthZero className={styles.titleGroup}>
              {title !== undefined && (
                <Flex align="center" gap="sm" className={styles.titleRow}>
                  {icon !== undefined && (
                    <Flex
                      as="span"
                      inline
                      align="center"
                      justify="center"
                      aria-hidden="true"
                      className={styles.headerIconWrapper}
                    >
                      {icon}
                    </Flex>
                  )}
                  {isInsideDialog ? (
                    <DialogPrimitive.Title asChild>
                      <Text as="h2" variant="heading" tone="primary">
                        {title}
                      </Text>
                    </DialogPrimitive.Title>
                  ) : (
                    <Text as="h2" variant="heading" tone="primary">
                      {title}
                    </Text>
                  )}
                </Flex>
              )}
              {description !== undefined ? (
                isInsideDialog ? (
                  <DialogPrimitive.Description asChild>
                    <Text as="p" variant="caption" tone="secondary">
                      {description}
                    </Text>
                  </DialogPrimitive.Description>
                ) : (
                  <Text as="p" variant="caption" tone="secondary">
                    {description}
                  </Text>
                )
              ) : isInsideDialog && title !== undefined ? (
                <DialogPrimitive.Description className={styles.srOnly}>
                  Dialog content
                </DialogPrimitive.Description>
              ) : null}
            </Flex>

            <Flex align="center" gap="sm" className={styles.headerActions}>
              {actions}
              {!hideCloseButton &&
                effectiveOnClose !== undefined &&
                (isInsideDialog ? (
                  <DialogPrimitive.Close asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={effectiveCloseLabel}
                      onClick={effectiveOnClose}
                    >
                      <Icon icon={X} size="md" />
                    </Button>
                  </DialogPrimitive.Close>
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={effectiveCloseLabel}
                    onClick={effectiveOnClose}
                  >
                    <Icon icon={X} size="md" />
                  </Button>
                ))}
            </Flex>
          </Flex>
        )}
        {meta !== undefined && (
          <Flex wrap align="center" gap="sm" className={styles.headerMeta}>
            {meta}
          </Flex>
        )}
      </Flex>
      {tabs !== undefined && <div className={styles.headerTabs}>{tabs}</div>}
      {children}
    </Flex>
  );
}

export const ModalHeader = Object.assign(ModalHeaderRoot, {
  Meta: ModalHeaderMeta,
});
