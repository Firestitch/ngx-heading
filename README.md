# @firestitch/heading

`fs-heading`: one section heading for every page, card and dialog.

- A real `<h2>`, so the app's own h2 rules give it its face, size, weight and colour. Every heading is as big as every other h2.
- A subheading under it, a meta beside it, an optional icon on its left.
- Buttons and an `fs-menu` kebab at the right of its line. Where the buttons would leave the heading under 200px, they move into the kebab.
- No line above or below it.
- A section's distance from the content above it, none when it is the first thing in its container (the top of a card, dialog or page). `[marginTop]="false"` takes it away; a number sets it in px. The same distance below it, `[marginBottom]`, the same way.

```html
<fs-heading
    [heading]="'Default'"
    [subheading]="'Every payment no rule sends elsewhere lands here'"
    [icon]="'account_balance'">
</fs-heading>
```

Each part also takes a template, which wins over its string, for live content:

```html
<fs-heading [icon]="'campaign'" [marginTop]="false">
  <ng-template fsHeadingTitle>{{ accounts() }} ad accounts</ng-template>
  <ng-template fsHeadingMeta>{{ days() }} days</ng-template>
  <ng-template fsHeadingSubheading>
    <div>Spend from Meta · <a class="url" [routerLink]="rulesLink()">how it is counted</a></div>
    @if (unassigned()) {
      <div>{{ unassigned() }} with no client yet</div>
    }
  </ng-template>
  <ng-template fsHeadingActions>
    <button mat-stroked-button type="button" (click)="add()">Add account</button>
    <button mat-icon-button type="button" aria-label="Refresh" (click)="reload()"><mat-icon>refresh</mat-icon></button>
  </ng-template>
  <fs-menu>
    <ng-template fs-menu-item (click)="clear()">Clear</ng-template>
  </fs-menu>
</fs-heading>
```

| Input | |
|---|---|
| `heading` | The heading's words (`fsHeadingTitle` wins) |
| `subheading` | A line under it (`fsHeadingSubheading` wins) |
| `meta` | A word or two beside it (`fsHeadingMeta` wins) |
| `icon` | A Material icon name, on a tile of the accent |
| `marginTop` | `true` (default), `false`, or a number of px |
| `marginBottom` | `true` (default), `false`, or a number of px: `false` for a heading set beside something, as a name beside an avatar |
| `level` | The outline level for screen readers; the element stays an h2 |
| `headingId` | The h2's id |
| `menu` | An `fs-menu` handed on by a component that wraps this one |

Tokens: `--fs-heading-margin-top`, `--fs-heading-margin-bottom` (20px each), `--fs-heading-subheading-size`, `--fs-heading-subheading-gap`, `--fs-heading-icon-color`, `--fs-heading-icon-radius`. The subheading takes `--fs-subheading-color`.

Playground: `npm run serve`.
