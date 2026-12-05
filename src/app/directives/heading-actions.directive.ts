import { Directive, inject, TemplateRef } from '@angular/core';


/**
 * Given inside an `fs-heading`, the buttons at the right of its line, before
 * the kebab: outline buttons, icon buttons (an icon button's `aria-label` is
 * its entry when the buttons move into the kebab), or both.
 */
@Directive({
  selector: 'ng-template[fsHeadingActions]',
  standalone: true,
})
export class FsHeadingActionsDirective {

  public template = inject(TemplateRef);

}
