# DP-02 Native Plugin API Audit

## Reproduced editor failure

The owner ran candidate `522d9ce42c5f677730e36a6f029c71ac457c228b` in Figma Desktop. Diagnose failed at `describeComponent` with `in get_componentPropertyDefinitions: Can only get component property definitions of a component set or non-variant component`. Property access itself throws, before a nullish fallback can apply.

The corrected diagnostic reads definitions on the owning set or standalone component. A variant reports its `variantProperties`, an empty `ownProperties` object and the parent set ID in `inheritedFrom`. The parent inventory contains the inherited definitions. The mock now throws the reported error when the getter is used on a variant. Running the revised test against the previous ZIP failed with the exact editor message. The same test passed against the revised ZIP.

## Preventive review

Reviewed the official Plugin API guide and the official `@figma/plugin-typings` version 1.143.0 outside the application dependency tree. The native repro adds a runtime constraint that the `ComponentNode` TypeScript interface alone does not express.

| Area | Guard or implementation |
| --- | --- |
| Identity and dynamic pages | The authorized URL, exposed file key and checkpoint page/anchor IDs are checked before inspection. `PageNode.loadAsync()` loads the three known pages. Diagnosis neither changes `currentPage` nor creates canvas nodes. Continuation navigates with `setCurrentPageAsync`. |
| Definitions and references | Definitions are read from a set or standalone main component. Text sublayers use `componentPropertyReferences.characters`. The new Technology tile set creates a single set-level Label and binds each new variant after parenting. Extending an existing tile set requires a compatible existing definition. No property definition is added to that existing set. |
| Variants and instances | Variant values are read with `variantProperties`. Existing variant reconciliation checks axes, fixture structure and dependencies. Only component nodes create instances. Dependencies use `getMainComponentAsync()` under dynamic page access. Text overrides use the full property ID and an actual `TEXT` entry in the new instance's `componentProperties`. |
| Text and fonts | Local paint and text styles are read asynchronously. The inventory checks configured fonts and range fonts on real label layers. Continuation loads both before overriding text. Text nodes receive their font before characters, and their styles are bound through `setTextStyleIdAsync` and `setFillStyleIdAsync`. |
| Images | The UI converts tracked WebP artwork and icon sources to PNG locally. The main plugin checks every expected input and its PNG signature before registering images via `createImage`. New layers and the verified 28px rectangle slot use documented image fills. The manifest disallows network access. |
| Layout and prototypes | Frames, text, rectangles and ellipses use their applicable positioning, sizing, paint and arc interfaces. The mobile dialog sets vertical overflow on its content frame. New frame hotspots use `setReactionsAsync`. The plugin checks the persisted click destinations and all five page flow starts before saving the receipt. |
| Rollback and idempotence | The plugin records created nodes before editing them and captures existing set bounds before appending variants. Setter failures are collected and awaited. Rollback independently attempts the receipt, flow list, created node, set bounds and page restorations. A cleanup failure is reported with its operation and node ID where applicable. Successful runs return the stored receipt on reexecution. |

Sources: [Component properties](https://developers.figma.com/docs/plugins/working-with-component-properties/) · [Dynamic pages and async API](https://developers.figma.com/docs/plugins/async-tasks/) · [InstanceNode](https://developers.figma.com/docs/plugins/api/InstanceNode/) · [Working with text](https://developers.figma.com/docs/plugins/working-with-text/) · [createImage](https://developers.figma.com/docs/plugins/api/properties/figma-createimage/) · [PageNode](https://developers.figma.com/docs/plugins/api/PageNode/) · [Official typings](https://www.npmjs.com/package/@figma/plugin-typings/v/1.143.0)

## Evidence boundary

The strengthened mock checks the exact getter exception, own and inherited definitions, native property ownership, no font/image/page/undo side effects during diagnosis, intermediate libraries, incompatibilities, stale reviews, preflight PNG rejection, rollback of a partial set, rollback after receipt creation and completed reruns. Archive integrity and JavaScript syntax were checked locally.

The owner subsequently ran the corrected archive successfully. The [native execution audit](native-execution.md) records the authenticated provenance supplied by the owner and the independently checked export structure. The subsequent audit also records static visual comparisons and owner-reported playback. Live playback was not independently reproduced.
