/**
 * Showcases — reference compositions built from ui-kit primitives.
 *
 * They exist only to demonstrate how atoms / molecules / organisms combine into
 * product-level blocks (app header, filter bar, dashboard shell) in Storybook.
 * They are intentionally NOT exported from the package entry point:
 * host applications must build their own product-specific compositions
 * instead of depending on these.
 */
export * from './Header';
export * from './FilterBar';
export * from './DashboardLayout';
