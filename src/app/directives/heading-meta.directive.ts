import { Directive, inject, TemplateRef } from '@angular/core';


/**
 * Given inside an `fs-heading`, a word or two beside the heading in
 * subheading type (the window its figures are from: "30 days"). It wins over
 * the `meta` input.
 */
@Directive({
  selector: 'ng-template[fsHeadingMeta]',
  standalone: true,
})
export class FsHeadingMetaDirective {

  public template = inject(TemplateRef);

}
