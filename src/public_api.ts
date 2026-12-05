/*
 * Public API Surface of @firestitch/heading
 *
 * FsHeadingComponent (`fs-heading`): one section heading for every page, card
 * and dialog. A real h2 (so the app's h2 rules size it), a meta beside it, a
 * subheading under it, an optional icon on its left, and buttons and a kebab
 * at its right. The heading, meta, subheading and buttons take templates
 * (FsHeadingTitleDirective, FsHeadingMetaDirective,
 * FsHeadingSubheadingDirective, FsHeadingActionsDirective) for dynamic content.
 */
export { FsHeadingComponent } from './app/components/heading/heading.component';
export { FsHeadingActionsDirective } from './app/directives/heading-actions.directive';
export { FsHeadingMetaDirective } from './app/directives/heading-meta.directive';
export { FsHeadingSubheadingDirective } from './app/directives/heading-subheading.directive';
export { FsHeadingTitleDirective } from './app/directives/heading-title.directive';
