import { ChangeDetectionStrategy, Component } from '@angular/core';

import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';

import { DialogSectionsComponent } from '../dialog-sections/dialog-sections.component';


/**
 * The dialog sections in a real Material dialog, 600px wide as a stacked
 * record dialog is
 */
@Component({
  templateUrl: './sections-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    MatButton,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    DialogSectionsComponent,
  ],
})
export class SectionsDialogComponent {
}
