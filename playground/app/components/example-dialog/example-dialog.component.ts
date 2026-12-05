import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';

import { DialogSectionsComponent } from '../dialog-sections/dialog-sections.component';
import { SectionsDialogComponent } from '../sections-dialog/sections-dialog.component';


/**
 * A dialog's sections, each started by an fs-heading with no line above it:
 * inline at a stacked dialog's 600px, and in a real Material dialog
 */
@Component({
  selector: 'example-dialog',
  templateUrl: './example-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    MatButton,
    DialogSectionsComponent,
  ],
})
export class ExampleDialogComponent {

  private _dialog = inject(MatDialog);

  public open(): void {
    this._dialog.open(SectionsDialogComponent, { width: '600px' });
  }

}
