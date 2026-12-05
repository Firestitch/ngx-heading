import { ChangeDetectionStrategy, Component } from '@angular/core';

import { FsHeadingComponent } from '@firestitch/package';


/**
 * Each top margin side by side: the default after content and at the top of
 * a card, turned off, and set in px, after content and at the top
 */
@Component({
  selector: 'example-margin',
  templateUrl: './example-margin.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    FsHeadingComponent,
  ],
})
export class ExampleMarginComponent {
}
