import { ChangeDetectionStrategy, Component } from '@angular/core';

import { environment } from '@env';
import { FsExampleModule } from '@firestitch/example';

import { ExampleDialogComponent } from '../example-dialog/example-dialog.component';
import { ExampleLinesComponent } from '../example-lines/example-lines.component';
import { ExampleMarginComponent } from '../example-margin/example-margin.component';
import { ExampleTemplatesComponent } from '../example-templates/example-templates.component';
import { KitchenSinkComponent } from '../kitchen-sink/kitchen-sink.component';


@Component({
  templateUrl: './examples.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    FsExampleModule,
    KitchenSinkComponent,
    ExampleLinesComponent,
    ExampleDialogComponent,
    ExampleMarginComponent,
    ExampleTemplatesComponent,
  ],
})
export class ExamplesComponent {
  public config = environment;
}
