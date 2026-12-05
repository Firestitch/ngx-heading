import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import { FsMenuModule } from '@firestitch/menu';
import {
  FsHeadingActionsDirective, FsHeadingComponent, FsHeadingMetaDirective, FsHeadingSubheadingDirective,
  FsHeadingTitleDirective,
} from '@firestitch/package';


/**
 * Every part given as a template, from live state: a count in the heading, a
 * meta that changes with its window, subheading lines with a link and one
 * shown only at times, and buttons whose words follow the count
 */
@Component({
  selector: 'example-templates',
  templateUrl: './example-templates.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    MatButton,
    MatIcon,
    MatIconButton,
    FsMenuModule,
    FsHeadingComponent,
    FsHeadingTitleDirective,
    FsHeadingMetaDirective,
    FsHeadingSubheadingDirective,
    FsHeadingActionsDirective,
  ],
})
export class ExampleTemplatesComponent {

  public accounts = signal(3);
  public unassigned = signal(1);
  public days = signal(30);
  public lastAction = signal('');
  public spend = computed(() => this.accounts() * this.days() * 412);

  public toggleDays(): void {
    this.days.set(this.days() === 30 ? 7 : 30);
  }

}
