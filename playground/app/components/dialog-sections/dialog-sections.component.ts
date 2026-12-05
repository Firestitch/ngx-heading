import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatButton } from '@angular/material/button';
import { MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';

import { FsMenuModule } from '@firestitch/menu';
import { FsHeadingActionsDirective, FsHeadingComponent } from '@firestitch/package';


/**
 * A record dialog's form, laid out as a dialog is: the identifying fields at
 * the top with no heading, then a heading per group of fields. Shown inline
 * and in a real Material dialog
 */
@Component({
  selector: 'dialog-sections',
  templateUrl: './dialog-sections.component.html',
  host: { style: 'display: block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    FormsModule,
    MatButton,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
    MatSlideToggle,
    FsMenuModule,
    FsHeadingComponent,
    FsHeadingActionsDirective,
  ],
})
export class DialogSectionsComponent {

  public name = signal('VentiUno BR');
  public isDefault = signal(true);
  public slashAccount = signal('main');
  public rules = signal(2);

}
