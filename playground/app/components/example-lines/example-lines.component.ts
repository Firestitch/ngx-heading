import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { MatButton } from '@angular/material/button';

import { FsMenuModule } from '@firestitch/menu';
import { FsHeadingActionsDirective, FsHeadingComponent } from '@firestitch/package';


interface HeadingText {
  name: string;
  heading: string;
  meta: string;
  subheading: string;
}

interface HeadingSide {
  name: string;
  button: boolean;
  menu: boolean;
}

interface HeadingWidth {
  name: string;
  span: 'full' | 'half' | 'third';
}


/**
 * A plain h2 beside an fs-heading, the same size, then every heading line side
 * by side: no subheading, a short one and a long one (with a long heading and
 * a meta), each with nothing at the right, a kebab, an outline button, and
 * both, in full, half and third panels. In each the heading stays level with
 * the icon, the button and the kebab, the subheading runs under the heading's
 * words, and in narrow panels the button moves into the kebab; the line over
 * the grid names the last button clicked, from the line or from the kebab.
 */
@Component({
  selector: 'example-lines',
  templateUrl: './example-lines.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    MatButton,
    FsMenuModule,
    FsHeadingComponent,
    FsHeadingActionsDirective,
  ],
})
export class ExampleLinesComponent {

  /** Which heading's button was clicked last */
  public clicked = signal('');

  public texts: HeadingText[] = [
    { name: 'Heading only', heading: 'Lifecycle', meta: '', subheading: '' },
    { name: 'Short', heading: 'Portal checks', meta: '', subheading: 'What each page of the portal needs' },
    {
      name: 'Long',
      heading: '31 Oct – 29 Nov 2026, against the period before',
      meta: '30 days',
      subheading: '31 Oct – 29 Nov 2026 · each result counted by the tracker, the client\'s data feed or Meta, '
        + 'the first with data · spend from Meta · USD, each day at its rate · a campaign tracking several results is in each one\'s spend',
    },
  ];

  public sides: HeadingSide[] = [
    { name: 'nothing at the right', button: false, menu: false },
    { name: 'a kebab', button: false, menu: true },
    { name: 'a button', button: true, menu: false },
    { name: 'a button and a kebab', button: true, menu: true },
  ];

  public widths: HeadingWidth[] = [
    { name: 'Full', span: 'full' },
    { name: 'Halves', span: 'half' },
    { name: 'Thirds', span: 'third' },
  ];

}
