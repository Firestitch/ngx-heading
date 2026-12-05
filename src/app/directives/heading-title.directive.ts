import { Directive, inject, TemplateRef } from '@angular/core';


/**
 * Given inside an `fs-heading`, the heading's words, drawn inside its h2. It
 * wins over the `heading` input, so it can carry what a string cannot: a
 * count, a link, a pipe, an inline `.subheading`.
 */
@Directive({
  selector: 'ng-template[fsHeadingTitle]',
  standalone: true,
})
export class FsHeadingTitleDirective {

  public template = inject(TemplateRef);

}
