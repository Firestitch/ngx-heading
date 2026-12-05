import { Directive, inject, TemplateRef } from '@angular/core';


/**
 * Given inside an `fs-heading`, the lines under the heading. It wins over the
 * `subheading` input, so it can carry several lines (each a plain `div`), a
 * link, or a line shown only at times.
 */
@Directive({
  selector: 'ng-template[fsHeadingSubheading]',
  standalone: true,
})
export class FsHeadingSubheadingDirective {

  public template = inject(TemplateRef);

}
