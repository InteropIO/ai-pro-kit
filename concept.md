This presentation is designed for internal use only. It will help me illustrate my proposed concepts and ideas for the Interop AI Pro Kit project.

The idea of the kit is to provide all professionals that are involved in the creation, configuration, ownership, maintenance of interop.io products with the necessary tools that empower their AI agents to be more knowledgeable, capable and efficient in assisting with various tasks related to interop.io products.

First we begin by defining what makes a good interop.io system, then we will define the various personas that are involved in developing and maintaining these systems. After that, we will explore how the Interop AI Pro Kit can assist each persona in their respective roles.

## Defining a Good Interop.io System

A good interop.io system has three distinct pillars:
- Platform - This is the io.Connect Desktop or io.Connect Browser platform and it's integration with io.Manager, io.Insights, io.Bridge and Adapters that drives and coordinates the overall interop.io system.
- Applications - These are the various applications that run on the platform and provide specific functionalities to the users.
- Interop Compliance and Conventions - This pillar ensures that all components of the system adhere to established interop.io standards and best practices - meaning defined data types so that apps speak a common language and approved data exchange flow - workspaces or channels or methods, etc. Basically this ensures that in a big environment with hundreds of apps, all apps share and read data in an expected format and in a way that is coherent and consistent across the entire system. The lack of this pillar would result in fragmented data, inconsistent behavior across applications, and a generally unreliable interop.io system where generally speaking the apps do not understand each other.

## Defining Personas Involved in Interop.io Systems

### Platform Engineer (Platform Builder)

Platform developers are responsible for building and maintaining the core io.Connect Desktop and io.Connect Browser platforms. They ensure that the platform is configured and deployed in a way that makes the environment robust, scalable, and capable of supporting a wide range of applications. Their work involves:
- Bootstrap the necessary platform.
- Build and maintain plugins, services, interceptors and others that augment the behavior of the platform.
- Build and maintain UI customizations of platform visuals - workspaces, launchpad, home, groups, modals, notifications, intent resolver.
- Config and own the platform configuration, including the Gateway in line with the business needs.
- Setup and config the io.Manager integration
- Setup and config and io.Bridge integration
- Setup and config the io.Insights integration
- Setup and config the adapters integration

### Application Developer

Application developers are responsible for creating applications that run on the io.Connect platforms. They focus on delivering features and functionalities that meet user needs while adhering to interop.io standards. Their work involves:
- Builds and maintains one or more applications that participate in an io.Connect environment.
- Uses any tech (probably web tech)
- Uses io.Connect APIs
- The apps must participate in the company io.Connect platform in an established way.
- Sharing and reading data in a company-defined, expected format
- Sharing and reading data in a company-defined flow that can follow company conventions or use-case needs
- Creates and maintains the application definition, such that it uses company-defined format in terms of custom properties, app-specific configuration such as size and app-specific interop interface in custom properties.
- Creates a demo layout with already developed company apps to illustrate interoperability within the io.Connect platform.
- AI-enables the app, meaning exposing tool-able functionality in the form or methods or intents. In the future tap into the platform-defined agentic system for tools, agent prompting, CodeMode, working context

### Interop Compliance Officer

Interop compliance officers are responsible for ensuring that all components of the interop.io system adhere to established standards and best practices. They focus on maintaining data consistency, enforcing conventions, and facilitating smooth interoperability between different applications and the platform. Their work involves:
- Defining and updating data types and structures used across the apps in the company's interop.io system.
- Defining and updating interoperability standards and rules used across the apps in the company's interop.io system.
- Monitoring and validating individual app's compliance with the company's interop.io standards and conventions.

### ICR - Interop Compliance Repository - The missing link in our product offerings

The Interop Compliance Repository (ICR) serves as a centralized hub for managing and enforcing interop.io standards and conventions across the company. It provides a structured way to store, retrieve, and update compliance-related information, ensuring that all applications and platform components adhere to established rules. Key features include:
- Centralized storage of data types and structures. This is a dictionary of approved data type definitions, each of them has name, schema, description, examples, and any relevant metadata.
- Centralized storage of Interop & Compliance Rules. This includes definitions of rules, their descriptions, applicable contexts, and any relevant metadata. This can be further broken down to methods rules, context & channels rules, interop & FDC3 intents rules, preferences rules, app definitions rules, interop acceptable rules, and any other company-specific compliance rules.

The ICR should technically be:
- A frontend library that provides user interfaces for managing and interacting with compliance data.
- A backend library that accepts configuration and creates the server for managing, storing and serving compliance data through APIs.

The ICR should be interacted via:
- Through the frontend library, providing user interfaces for managing and interacting with compliance data.
- Through the backend library's APIs, allowing programmatic access to compliance data and rules.

## The Interop AI Pro Kit

Each of the defined personas is a Professional that is charged with working on the interop.io system of their company. It is expected that each of them has access to a modern AI setup. This setup includes a capable frontier model and that agent is vastly capable, but it lacks two critical aspects:
- It lacks interop.io-specific knowledge.
- It lacks the ability to reliably create and debug interop.io platforms and applications.

Those are the two critical gaps that the Interop AI Pro Kit aims to address.

The Interop AI Pro Kit is composed of three AI agent skills:
- Interop Engineering Skill.
- Interop Compliance Skill.
- Interop AI Integration Skill.

Those skills will be developed as three separate skills, but before official release we will test the AI agent performance to decide if they should remain separate or be combined into a unified skill called the Interop Engineering and Compliance Skill.

All skills will follow the same foundational principles and design patterns, ensuring consistency, efficiency, and ease of integration across the Interop AI Pro Kit.
- The skills do not carry duplicate information that is found in the official documentation of the company. The official documentation remains the primary source of truth for detailed and authoritative information. The skills provide guidance on how the LLM can effectively utilize the official documentation to perform interop.io-related tasks efficiently and accurately.
- The skills carry opinionated knowledge that instructs the LLM on gathering missing information from the user in order to correctly assist and steer the development and maintenance processes in performing interop.io-related tasks.
- The skills are designed to be modular and composable, allowing the AI agent to leverage them in a flexible manner depending on the specific interop.io task at hand.
- The skills will carry scripts to perform deterministic tasks and not rely on the AI agent's probabilistic reasoning for critical operations.
- The skills will carry instructions on how to use the interop.io official CLI tools effectively for various development and maintenance tasks.
- The skills in not introduce knowledge of MCP servers, because compared to using the CLI tools this approach is less efficient and more error-prone for performing interop.io-related tasks.


### Interop Engineering Skill

This skill will carry the foundational principles described above. Additionally and critically, the skill will carry knowledge on how to run the already build interop.io applications - this will include guidance on how to discover an io.Connect platform or even spin up a simplistic dev-only platform in order to actually start the apps that are being developed and inspect their behavior. It will also guide the AI agent around three distinct resources.

1. The Interop Official Documentation

This is easy to understand and self-explanatory. Equipped with efficient guidance, the AI agent can quickly locate the necessary information to understand the company's products, capabilities and APIs.

2. The Interop Official CLI Tools

These tools provide the AI agent with the ability to perform various development and maintenance tasks efficiently. The skill will include instructions and best practices for using these tools effectively. These tools be key in getting started with fresh templates of the interop.io products including io.Connect Desktop, io.Connect Browser, io.Manager, io.Bridge, and other interop.io offerings.

3. The Interop Experience Center

This is the most valuable resource that the interop.io company posses. We are in production in the biggest enterprises for over 15 years and throughout those years, we have accumulated extensive practical experience and insights. We have a vast raw collection of knowledge expressed in Jira tickets, internal documentation, maturity model guides and Microsoft Teams support channel discussions. We will distill this decade-long knowledge using advanced AI agents into a private Interop Experience Center.

The skill will be able to access the distilled knowledge from the Interop Experience Center, enabling the AI agent to leverage the company's extensive practical experience and insights for more effective development and maintenance tasks. This will complement in an invaluable way the guidance provided by the official documentation and CLI tools.


### Interop Compliance Skill

This skill will carry the foundational principles described above. Additionally and critically, the skill will carry instructions for the Agent to strongly advice and steer the user into following or defining a compliance strategy, together with our recommended defaults and executing this strategy via an Interop Compliance Repository (ICR). The skill will equip the agent will practical reasons as to why developing such strategy is critical for an interoperability environment. It will also guide the AI agent around two distinct resources.

1. The Interop Compliance Repository CLI

The Interop Compliance Repository CLI provides command-line capability of setting up a fresh instance of the Interop Compliance Repository (ICR). The skill will include instructions on how to use this CLI effectively to ensure that the AI agent can properly initialize and manage compliance configurations in alignment with the company's standards.

2. The Interop Compliance Repository Access

The Interop Compliance Repository Access provides the AI agent with the ability to access and interact with the ICR directly. The skill will include instructions on how to utilize this access effectively to ensure that the AI agent can retrieve, update, and manage compliance configurations in accordance with the company's standards.

### Interop AI Integration Skill

This is a direct reference to the existing io.Intelligence AI Dev Kit, which also follows the principles of the above-described skills and also guides the AI agents around:
- The io.Intelligence documentation
- The usage of an io.Intelligence template materializer script.
- The official io.Intelligence templates.


## Distribution of the Interop AI Pro Kit

The umbrella skill (or the three separate skills) will be submitted to all major AI agent providers including OpenAI, Anthropic and Google in their appropriate marketplaces or distribution channels to ensure broad accessibility and adoption by AI agents. Additionally, the skill will be available through the NPX SKILLS functionality by Vercel for use by any and all AI coding agents.

The resources that the skills access will be developed and maintained in alignment with the company's standards: the documentations will be maintained as normal, the Interop Compliance Repository packages will be published to NPM, and the Interop Experience Center knowledge base will be distilled and managed privately. The CLI tools will be maintained and updated as necessary to ensure compatibility and effectiveness in managing the Interop Compliance Repository.

