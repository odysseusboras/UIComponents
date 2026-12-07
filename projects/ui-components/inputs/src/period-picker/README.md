# Period picker

Selector: `<ui-shared-period-picker>`  
Class: `UiSharedPeriodPickerComponent`  
Import: `import { UiSharedPeriodPickerComponent } from '@borassoft/ui-components/inputs';`

## What it does

The period of a page of figures, for its header: a year row and a span row (today, this month, year, Q1 to Q4, all time). The page owns `span` and `year`: it starts them with `uiStoredPeriod(prefix)` and turns them into a date range with `uiPeriodRange(span, year)`. Both choices are remembered in the browser under `<storagePrefix>.span` / `<storagePrefix>.year`. The year row is disabled while the span is not tied to a year.

## Features

- Year and span, remembered in the browser

### Year and span, remembered in the browser

```html
<ui-shared-period-picker storagePrefix="demo.period" [years]="[2024, 2025]" [(span)]="periodSpan" [(year)]="periodYear" />
<p class="docs-out">{{ periodSpan() }} {{ periodYear() }}: {{ periodRange() | json }}</p>
```

```ts
periodSpan = signal(uiStoredPeriod('demo.period').span);
periodYear = signal(uiStoredPeriod('demo.period').year);
periodRange = computed(() => uiPeriodRange(this.periodSpan(), this.periodYear()));
```

## API

### Inputs

| Name | Type | Default | Description |
|---|---|---|---|
| `storagePrefix` (required) | `string` |  | The choices are remembered under `<prefix>.span` and `<prefix>.year`. |
| `years` | `number[]` | `[]` | Years that have data; the current year is always offered. |

Live output of every snippet: `docs/index.html#period-picker`.
