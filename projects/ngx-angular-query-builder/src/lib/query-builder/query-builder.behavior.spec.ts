import { Component, ChangeDetectionStrategy } from "@angular/core";
import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";
import { FormsModule } from "@angular/forms";
import { NgxAngularQueryBuilderModule } from "../ngx-angular-query-builder.module";
import { QueryBuilderConfig, RuleSet } from "./query-builder.interfaces";

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <query-builder [(ngModel)]="query" [config]="config" [allowRuleset]="allowRuleset">
      <ng-container *queryInput="let rule; type: 'string'">
        <input class="custom-string-input" [(ngModel)]="rule.value" />
      </ng-container>
    </query-builder>
  `
})
class HostComponent {
  allowRuleset = true;
  query: RuleSet = {
    condition: "and",
    rules: [
      { field: "name", operator: "=", value: "Test" },
      { field: "age", operator: ">", value: 10 }
    ]
  };
  config: QueryBuilderConfig = {
    fields: {
      name: { name: "Name", type: "string" },
      age: { name: "Age", type: "number" },
      color: {
        name: "Color",
        type: "category",
        options: [
          { name: "Red", value: "red" },
          { name: "Blue", value: "blue" }
        ]
      }
    }
  };
}

describe("QueryBuilderComponent (rendered behavior)", () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;
  let el: HTMLElement;

  const render = async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  };
  const buttons = (label: string) =>
    Array.from(el.querySelectorAll<HTMLButtonElement>("button")).filter(
      (b) => b.textContent!.trim() === label
    );

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule, NgxAngularQueryBuilderModule],
      declarations: [HostComponent]
    }).compileComponents();
  }));

  beforeEach(async () => {
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    el = fixture.nativeElement;
    await render();
  });

  it("renders one row per rule", () => {
    expect(el.querySelectorAll(".q-rule").length).toBe(2);
  });

  it("renders field options from config", () => {
    const options = el.querySelectorAll(".q-field-control option");
    expect(Array.from(options).map((o) => o.textContent!.trim())).toContain("Color");
  });

  it("uses a custom queryInput template for matching types only", () => {
    expect(el.querySelectorAll(".custom-string-input").length).toBe(1);
  });

  it("adds a rule", async () => {
    buttons("Rule")[0].click();
    await render();
    expect(host.query.rules.length).toBe(3);
    expect(el.querySelectorAll(".q-rule").length).toBe(3);
  });

  it("removes a rule", async () => {
    el.querySelector<HTMLButtonElement>(".q-rule .q-remove-button")!.click();
    await render();
    expect(host.query.rules.length).toBe(1);
    expect(el.querySelectorAll(".q-rule").length).toBe(1);
  });

  it("adds a nested ruleset, shows the empty warning, and can remove it", async () => {
    buttons("Ruleset")[0].click();
    await render();
    expect(host.query.rules.length).toBe(3);
    expect(el.querySelectorAll(".q-ruleset").length).toBe(1);
    expect(el.querySelector(".q-empty-warning")).toBeTruthy();

    // The nested query-builder renders its own "Rule" button; adding a rule clears the warning.
    buttons("Rule")[1].click();
    await render();
    expect((host.query.rules[2] as RuleSet).rules.length).toBe(1);
    expect(el.querySelector(".q-empty-warning")).toBeFalsy();

    el.querySelector<HTMLButtonElement>(".q-ruleset .q-button.q-remove-button")!.click();
    await render();
    expect(host.query.rules.length).toBe(2);
    expect(el.querySelectorAll(".q-ruleset").length).toBe(0);
  });

  it("hides the Ruleset button when allowRuleset is false", async () => {
    host.allowRuleset = false;
    await render();
    expect(buttons("Ruleset").length).toBe(0);
  });
});
