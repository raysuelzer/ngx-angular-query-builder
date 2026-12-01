### 0.0.1

- Initial Port of angular-query-builder

### 0.0.2

- Add `query-builder-condition` DOM attribute to rules to enable css detection if parent condition is "AND" or "OR"

### 0.0.3

- QueryList doesn't get updated when ivy is enabled https://github.com/raysuelzer/ngx-angular-query-builder/pull/4
  Credit: @ravijoshi007

### 0.0.4

- Fix typo of RuleSet using "add" instead of "and" https://github.com/raysuelzer/ngx-angular-query-builder/pull/6 Credit: @michaelharrington
- Add a change log

### 0.0.5

- Fix remove RuleSet button being non functional when there are no RuleSets to remove https://github.com/raysuelzer/ngx-angular-query-builder/pull/7 Credit: @michaelharrington

### 13.0.0

- Angular 13 Upgrade

### 14.0.0

- Angular 14 Upgrade

### 15.0.0

- Angular 15 upgrade

### 15.0.1

- Angular 15 seems to have a subtle change which causes the templates to not be loaded into the query list when it first looks for them. Worked around by defaulting if these are undefined: this.parentInputTemplates || this.inputTemplates
-

### 16.0.0

- Angular 16 version. (not fully tested, thanks mperezd)

### 17.0.0
  **Thank you to shivambindal93**
 - Angular 17 Verison https://github.com/raysuelzer/ngx-angular-query-builder/pull/20
 - Fixes Tests
 - Scripts update, individual commands for demo and lib project
 - Addition of prettier script, and prettier changes including .prettierrc and .prettierignore files
 - Fixed the HostBinding method for query condition (fixes typo)


### 18.0.0

- Support angular 18 Thank you to mperezd

### 19.0.0

- Angular 19 support
- Components and directives are explicitly marked `standalone: false` (still used via `NgxAngularQueryBuilderModule`; no API changes)
- Added `@angular/forms` to peerDependencies
- Fixed unit test using removed `async` testing helper (now `waitForAsync`)

### 20.0.0

- Angular 20 support
- peerDependencies updated to `^20.0.0`

### 21.0.0

- Angular 21 support
- peerDependencies updated to `^21.0.0`
- Templates migrated to built-in control flow (`@if` / `@for`); no behavior changes
- npm package README now shows the project README instead of the Angular CLI placeholder
- Added rendered behavior tests (add/remove rules and rulesets, custom input templates)

### 22.0.0

- Angular 22 support (requires Node 22.22+ / 24.15+ to build)
- peerDependencies updated to `^22.0.0`
- `QueryBuilderComponent` explicitly uses `ChangeDetectionStrategy.Eager` to keep pre-22 behavior now that Angular defaults to OnPush
