import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatButton, MatIconButton } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';

import { FsMenuModule } from '@firestitch/menu';
import {
  FsHeadingActionsDirective, FsHeadingComponent, FsHeadingSubheadingDirective, FsHeadingTitleDirective,
} from '@firestitch/package';
import { FsColorScheme, FsColorSchemeType } from '@firestitch/style';


type MarginTopMode = 'default' | 'off' | 'px';

/**
 * One heading with every input and template on a switch, twice: after content
 * and at the top of a card, so the top margin shows in both places, with the
 * page's colour scheme
 */
@Component({
  selector: 'kitchen-sink',
  templateUrl: './kitchen-sink.component.html',
  styleUrls: ['./kitchen-sink.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    FormsModule,
    NgTemplateOutlet,
    MatButton,
    MatIconButton,
    MatButtonToggleModule,
    MatCheckbox,
    MatFormField,
    MatIcon,
    MatInput,
    MatLabel,
    FsMenuModule,
    FsHeadingComponent,
    FsHeadingTitleDirective,
    FsHeadingSubheadingDirective,
    FsHeadingActionsDirective,
  ],
})
export class KitchenSinkComponent {

  public heading = signal('Default');
  public icon = signal('account_balance');
  public meta = signal('');
  public subheading = signal('Every payment no rule sends elsewhere lands here');
  public marginTopMode = signal<MarginTopMode>('default');
  public marginTopPx = signal(40);
  public titleTemplate = signal(false);
  public subheadingTemplate = signal(false);
  public button = signal(false);
  public iconButton = signal(false);
  public menu = signal(true);
  public accounts = signal(3);
  public lastAction = signal('');

  public marginTop = computed<boolean | number>(() => {
    switch (this.marginTopMode()) {
      case 'off':
        return false;
      case 'px':
        return this.marginTopPx();
      default:
        return true;
    }
  });

  public colorScheme = computed(() => this._colorScheme.colorScheme());
  public resolvedColorScheme = computed(() => this._colorScheme.resolved());

  private _colorScheme = inject(FsColorScheme);
  private _document = inject(DOCUMENT);

  constructor() {
    // The style package sets `color-scheme`; its tokens switch on the theme-dark
    // class, which an app sets itself today, so the playground does both
    effect(() => {
      this._document.documentElement.classList.toggle('theme-dark', this._colorScheme.resolved() === 'dark');
    });
  }

  public setColorScheme(colorScheme: FsColorSchemeType): void {
    this._colorScheme.set(colorScheme);
  }

}
