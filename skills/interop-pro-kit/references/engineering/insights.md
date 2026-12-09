# io.Insights documentation

Read for io.Insights questions, telemetry configuration, instrumentation, or investigation. Use Engineering's fresh-documentation workflow; the concepts here identify the information needed, not the current supported signals or settings.

## Identify the telemetry path

Distinguish **publishing telemetry** from collecting, storing, querying, and visualizing it in the organization's observability infrastructure. Identify the producer: Desktop platform, Browser Main app, Browser Client, application library, or another service. Then identify the signal: **metrics**, **traces/spans**, or **logs**.

Separate platform instrumentation from custom app instrumentation. Resource attributes describe the producer; per-signal attributes describe an observation. Filtering, sampling, verbosity, propagation, and export settings answer different questions. Establish whether the issue is signal generation, selection, transport, or backend interpretation before changing configuration.

## Use the index

Start with the [io.Insights documentation index](https://docs.interop.io/insights/llms.txt). It offers product architecture, concepts and considerations, platform-specific configuration, signal descriptions and payloads, default instrumentation, application APIs, and legacy material. Select the producer and API generation before interpreting a similarly named metric or configuration entry.

The product index is also the starting point for exact API questions. Application guides can contain examples and link to reference definitions; follow those current Markdown links as needed. Do not construct an Insights reference URL or assume an io.Connect API namespace belongs to every platform or library version.

## Turn the task into a lookup

Use these concepts to search the current index and selected pages, adapting to changed headings.

| Task | Questions and concepts to look for |
| --- | --- |
| Explain or plan | OpenTelemetry, publisher, collector/exporter, observability backend, visualization. Which responsibilities belong to io.Insights and which belong to existing infrastructure? |
| Enable or configure | Desktop configuration, Browser Main/client configuration, per-app overrides, module enablement, endpoints, headers. Which producer owns the setting and how are settings combined? |
| Find platform evidence | Signal overview, platform metrics, trace instrumentation, logs, resource attributes, payload shape. Is the requested signal documented for this platform and version? |
| Instrument an app | Insights API, initialization, custom metrics, instruments, spans, propagation, log integration, dynamic settings. Is the language/API part of the current or a legacy implementation? |
| Diagnose missing/noisy data | Filters, sampling, verbosity, publishing intervals, cardinality, exporter settings, disabled modules. Was data generated, selected, sent, and received? |
| Maintain older code | Legacy Insights, Metrics APIs, publishing/storage pipeline, upgrade implications. Which implementation does the existing code actually use? |

Read platform-specific support and unavailable-setting notes before proposing configuration. A common library, API object, or collector URL does not establish that every signal is supported or publishing is enabled. Discover exact metric names, span attributes, defaults, and version transitions from fresh pages; do not infer Browser/Desktop parity.

Keep legacy Metrics APIs and the OpenTelemetry-based implementation distinct. A language guide under legacy material is not evidence that the same language has the current API. Preserve the requested maintenance scope rather than silently migrating code.

Use [Browser](io-connect/browser.md) or [Desktop](io-connect/desktop.md) for additional platform/app setup only when needed. For telemetry produced by Manager itself, use [Manager](manager.md). An exporter configuration is implementation evidence; successful collection or a runtime diagnosis requires observations from the relevant environment.
