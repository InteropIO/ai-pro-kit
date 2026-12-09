# io.Bridge documentation

Read for io.Bridge questions, deployment, cross-machine connectivity, or connections involving native and third-party apps. Use Engineering's fresh-documentation workflow before answers or changes; this guide supplies the distinctions needed to find the authoritative instructions.

## Identify the connection

Separate the **Bridge service and cluster**, the **io.Connect Gateways/platforms connecting to it**, and the **apps or adapters using those connections**. Broker and remote-Gateway concepts describe different responsibilities within the topology. A running Bridge service alone does not establish that a platform, adapter, or end-to-end workflow is connected.

Identify where each component runs, which user identity it represents, and which data or actions must cross the connection. Local deployment, remote/cloud deployment, and multi-node deployment require different evidence. Do not infer cross-user sharing or a supported adapter deployment merely from the word “bridge.”

## Use the index

Start with the [io.Bridge documentation index](https://docs.interop.io/bridge/llms.txt). It leads to purpose and architecture, requirements and licensing, deployment approaches, service configuration, platform connection configuration, and service/container changelogs. The overview can also contain performance-test evidence; inspect its workload and setup before applying results to a deployment.

This is primarily service and connection guidance. Exact settings are embedded in configuration pages rather than necessarily presented as a JavaScript API catalog. Select service versus platform configuration by description, then inspect the section for the actual deployment and platform. Discover any further reference links from those pages; do not manufacture a separate Bridge API index.

## Turn the task into a lookup

These concepts guide selection; they are not fixed section names or installation instructions.

| Task | Questions and concepts to look for |
| --- | --- |
| Explain or choose topology | Gateway Broker, Remote Gateway, Bridge Broker, cluster, users, native apps, adapters. Which components and boundaries does the workflow involve? |
| Deploy | Requirements, licensing, local execution, cloud/Kubernetes, Helm, container variants. Which prerequisites and deployment artifacts apply to the target environment? |
| Configure the service | Service listener, TLS, port-file discovery, embedded Gateway, CORS, logging, environment variables versus arguments. Which endpoint or component is being configured? |
| Connect a platform | Desktop Gateway configuration versus Browser Main app initialization, connection identity, headers, API enablement. What must be configured on each side? |
| Control or investigate visibility | Shared Contexts, Interop methods, local versus cluster visibility, overrides, reconnects. Is the issue connectivity, identity, exposure, or the application's exchange contract? |
| Upgrade or size | Service/container releases, platform compatibility, performance-test assumptions, node resources. What does current documentation establish for this deployment? |

Read the current platform-specific connection requirements and visibility semantics before editing settings. Discover ports, flags, defaults, precedence, commands, supported versions, and license requirements from the selected Markdown. A documented test workload is not a capacity guarantee for a different workload.

Use [Browser](io-connect/browser.md) or [Desktop](io-connect/desktop.md) when further platform setup is needed. Use [Application Adapters](adapters.md) for adapter installation, vendor prerequisites, and app-facing APIs; connectivity does not replace those responsibilities. Follow Engineering's governance dependency before choosing which contexts or methods to expose, and distinguish documented setup from observed connectivity.
