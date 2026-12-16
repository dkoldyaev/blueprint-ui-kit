import React, { forwardRef } from 'react';
import { cn } from '../../utils';
import styles from './Radio.module.css';
import { Text } from '../Text';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  readonly label?: React.ReactNode;
}

/**
 * Atomic Radio control (one option of a group sharing `name`) styled for the Blueprint grid.
 * Composes `<Text>` for its label when `label` is provided.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, disabled = false, className, ...rest },
  ref,
) {
  const inputElement = (
    <input
      ref={ref}
      type="radio"
      disabled={disabled}
      className={cn(styles.input, className)}
      {...rest}
    />
  );

  if (label === undefined) {
    return inputElement;
  }

  return (
    <label className={cn(styles.labelWrapper, disabled && styles.disabled)}>
      {inputElement}
      <Text as="span" variant="body" tone="primary">
        {label}
      </Text>
    </label>
  );
});
