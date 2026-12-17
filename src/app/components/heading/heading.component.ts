import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, contentChild, DestroyRef, effect,
  ElementRef, inject, input, NgZone, signal, viewChild, viewChildren,
} from '@angular/core';

import { MatIcon } from '@angular/material/icon';

import { FsMenuComponent, FsMenuDividerItemDirective, FsMenuItemDirective } from '@firestitch/menu';

import { FsHeadingActionsDirective } from '../../directives/heading-actions.directive';
import { FsHeadingMetaDirective } from '../../directives/heading-meta.directive';
import { FsHeadingSubheadingDirective } from '../../directives/heading-subheading.directive';
import { FsHeadingTitleDirective } from '../../directives/heading-title.directive';


// Each heading's id, unique on the page
let nextId = 0;

// The room the icon and heading keep beside the buttons: with less, the buttons move into the kebab
const TITLE_MIN_WIDTH = 200;
// The line's gap between the title, the buttons and the kebab (its fs-row.gap-sm)
const GAP = 10;

/** A button given as an action, as an entry of the kebab it moves into */
interface MovedAction {
  label: string;
  disabled: boolean;
  element: HTMLElement;
}

/**
 * One section heading, the same on a page, in a card and in a dialog: an icon
 * on a tile of the accent, the heading, a meta beside it, a subheading under
 * it, and the buttons and kebab at the right of its line. No line above or
 * below it, ever.
 *
 * The heading is a real `h2`, so its face, size, weight and colour are the
 * app's own h2 rules: every heading is as big as every other h2, and an app
 * resizes them all in one place. Only the h2's margins are the component's.
 *
 * - The heading, meta and subheading each take a string input for plain words,
 *   or a template (`fsHeadingTitle`, `fsHeadingMeta`, `fsHeadingSubheading`)
 *   for what a string cannot carry: a count, a link, a pipe, several lines, a
 *   line shown only at times. A template wins over its string.
 * - Buttons are an `fsHeadingActions` template; an `fs-menu` given as content
 *   is the kebab at the line's far right.
 * - The line never wraps. Where the buttons would leave the icon and heading
 *   less than 200px, whatever the heading says, they move into the kebab,
 *   ahead of the menu's own entries and a divider, and choosing one there
 *   clicks the button itself; a heading given no menu shows a kebab of its own
 *   for them. A component that wraps this one and hands its `fs-menu` on
 *   passes that menu as `menu`, since a query cannot see through two
 *   projections.
 * - It keeps a section's distance from content above it (`marginTop`: true,
 *   the default, is `--fs-heading-margin-top`, and none at all when the
 *   heading is the first thing in its container, the top of a card, dialog or
 *   page); `false` takes it away anywhere, and a number sets it in px.
 * - It keeps the same distance from what follows it (`marginBottom`: true, the
 *   default, is `--fs-heading-margin-bottom`); `false` takes it away, as for a
 *   heading set beside something (an avatar) rather than above a section, and
 *   a number sets it in px.
 */
@Component({
  selector: 'fs-heading',
  templateUrl: './heading.component.html',
  styleUrls: ['./heading.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    NgTemplateOutlet,
    MatIcon,
    FsMenuComponent,
    FsMenuItemDirective,
    FsMenuDividerItemDirective,
  ],
  host: {
    '[style.margin-top]': 'marginTopStyle()',
    '[style.margin-bottom]': 'marginBottomStyle()',
  },
})
export class FsHeadingComponent {

  /** The heading's words; an `fsHeadingTitle` template wins over it */
  public heading = input<string>('');
  /** A short line under the heading; an `fsHeadingSubheading` template wins over it */
  public subheading = input<string>('');
  /** A word or two on the heading's line, in subheading type; an `fsHeadingMeta` template wins over it */
  public meta = input<string>('');
  /** A Material icon name; with none the heading starts the line */
  public icon = input<string>('');
  /**
   * The space above the heading. true: a section's distance from what is above
   * (`--fs-heading-margin-top`), none when it is the first thing in its
   * container. false: none. A number: that many px, wherever it is.
   */
  public marginTop = input<boolean | number>(true);
  /**
   * The space below the heading. true: a section's distance from what follows
   * (`--fs-heading-margin-bottom`). false: none, for a heading that sits
   * beside something rather than over it. A number: that many px.
   */
  public marginBottom = input<boolean | number>(true);
  /**
   * Where the heading sits in the page's outline, for screen readers: 2 for a
   * section on a page under its title, 3 for one under a section's own heading.
   * The element stays an h2, so its size never changes with it.
   */
  public level = input<number>(2);
  /** The heading's id, for what is named by it (a card's section) */
  public headingId = input<string>(`fs-heading-${nextId++}`);
  /** The fs-menu given to a component that wraps this one and hands it on */
  public menu = input<FsMenuComponent>(null);

  public titleTemplate = contentChild(FsHeadingTitleDirective);
  public subheadingTemplate = contentChild(FsHeadingSubheadingDirective);
  public metaTemplate = contentChild(FsHeadingMetaDirective);
  public actionsTemplate = contentChild(FsHeadingActionsDirective);

  /** An h2 is level 2 already; another level is said only when it differs */
  public ariaLevel = computed(() => this.level() === 2 ? null : this.level());
  public hasMeta = computed(() => !!this.metaTemplate() || !!this.meta());
  public hasSubheading = computed(() => !!this.subheadingTemplate() || !!this.subheading());

  /** null leaves the stylesheet's own rule: a section's distance, none at the top of a container */
  public marginTopStyle = computed(() => {
    const marginTop = this.marginTop();
    if (marginTop === true) {
      return null;
    }

    return marginTop === false ? '0px' : `${marginTop}px`;
  });

  /** null leaves the stylesheet's own rule: a section's distance from what follows */
  public marginBottomStyle = computed(() => {
    const marginBottom = this.marginBottom();
    if (marginBottom === true) {
      return null;
    }

    return marginBottom === false ? '0px' : `${marginBottom}px`;
  });

  /** The line has no room for the buttons beside the heading, so they are in the kebab */
  public moved = signal(false);
  /** The buttons as the kebab's entries, read as they move */
  public movedActions = signal<MovedAction[]>([]);
  public movedItems = viewChildren(FsMenuItemDirective);
  public givenMenu = computed(() => this.menu() ?? this._contentMenu());

  private _contentMenu = contentChild(FsMenuComponent);
  private _divider = viewChildren(FsMenuDividerItemDirective);
  private _row = viewChild.required<ElementRef<HTMLElement>>('row');
  private _title = viewChild.required<ElementRef<HTMLElement>>('title');
  private _actions = viewChild.required<ElementRef<HTMLElement>>('actions');
  private _menuBox = viewChild.required<ElementRef<HTMLElement>>('menuBox');
  private _host = inject<ElementRef<HTMLElement>>(ElementRef);
  private _destroyRef = inject(DestroyRef);
  private _zone = inject(NgZone);
  // The buttons' width on the line, kept while they are in the kebab and not on it
  private _actionsWidth = 0;

  constructor() {
    // The given menu leads with the moved buttons and a divider, then its own entries
    effect(() => {
      const menu = this.givenMenu();
      if (menu) {
        menu.leadingItems = this.moved() ? [...this.movedItems(), ...this._divider()] : [];
      }
    });

    afterNextRender(() => this._watch());
  }

  // The line's width and the buttons' own (one shown late, or relabelled) decide where they go
  private _watch(): void {
    const actions = this._actions().nativeElement;
    const resize = new ResizeObserver(() => this._zone.run(() => {
      this._mirrorHeadingType();
      this._fit();
    }));
    resize.observe(this._row().nativeElement);
    resize.observe(actions);

    // A button added, removed, relabelled or disabled while it is in the kebab changes its entry
    const mutation = new MutationObserver(() => this._zone.run(() => {
      if (this.moved()) {
        this.movedActions.set(this._readActions());
      }
    }));
    mutation.observe(actions, {
      childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled'],
    });

    this._destroyRef.onDestroy(() => {
      resize.disconnect();
      mutation.disconnect();
    });
  }

  // The icon, buttons and kebab line up on the heading by holding a line of its type (see the
  // stylesheet). Its type is the app's h2 rule, which no other element can name in CSS, so the h2's
  // own font is handed to them here; read again as the line resizes, for an h2 that changes with
  // the window's width
  private _mirrorHeadingType(): void {
    const style = getComputedStyle(this._title().nativeElement);
    this._host.nativeElement.style.setProperty(
      '--fs-heading-type',
      `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`,
    );
  }

  private _fit(): void {
    if (!this.moved()) {
      this._actionsWidth = this._actions().nativeElement.offsetWidth;
    }

    // A kebab given to the heading stays on the line, so its room is taken first: its width less
    // what it overhangs the container's edge by (a negative margin)
    const menuBox = this._menuBox().nativeElement;
    const menuWidth = this.givenMenu()
      ? menuBox.offsetWidth + parseFloat(getComputedStyle(menuBox).marginRight) + GAP
      : 0;
    // The icon's and heading's room with the buttons on the line. By width alone, never the
    // heading's words: headings of one width with the same buttons all keep them or all move them
    const room = this._row().nativeElement.clientWidth - menuWidth - GAP - this._actionsWidth;
    const moved = this._actionsWidth > 0 && room < TITLE_MIN_WIDTH;

    if (moved && !this.moved()) {
      this.movedActions.set(this._readActions());
    }

    this.moved.set(moved);
  }

  // Each button or link given as an action, by its words, not counting one inside another
  private _readActions(): MovedAction[] {
    return Array.from(this._actions().nativeElement.querySelectorAll<HTMLElement>('button, a'))
      .filter((element) => !element.parentElement.closest('.fs-heading-actions button, .fs-heading-actions a'))
      .map((element) => ({
        element,
        label: this._label(element),
        disabled: element.matches(':disabled') || element.getAttribute('aria-disabled') === 'true',
      }));
  }

  // Its words without its icon's (a mat-icon's text is the icon's name), or its aria-label
  private _label(element: HTMLElement): string {
    const copy = element.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('mat-icon, .mat-icon').forEach((icon) => icon.remove());

    return copy.textContent.trim() || element.getAttribute('aria-label') || '';
  }

}
