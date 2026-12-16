---
layout: article
title: "Understanding Users Before Migrating Secrets"
summary: "Led user interviews and facilitated story mapping to turn migration challenges into an agreed MVP and release plan."
skills: "User research · Story mapping · MVP planning"
permalink: /case-studies/vault-migration/
order: 1
---

# Understanding Users Before Migrating Secrets

## On this page
{: .no_toc .toc-inline-title }

* Table of contents
{:toc}

## Case Study Overview

Migrating from HashiCorp Vault to AWS Secrets Manager wasn't
just a technical change. We needed to understand how people
used the existing service before planning its replacement.

### Discovery at a glance

<dl class="case-facts">
  <div class="case-fact">
    <dt>Individual interviews</dt>
    <dd>12</dd>
  </div>

  <div class="case-fact">
    <dt>Platform Team group interviews</dt>
    <dd>1</dd>
  </div>

  <div class="case-fact">
    <dt>Stakeholder groups represented</dt>
    <dd>7</dd>
  </div>
</dl>

### Challenge, Contribution & Result

<dl class="case-overview">
  <div>
    <dt>The challenge</dt>
    <dd>
      Plan a technically beneficial migration while preserving
      important user workflows and reducing operational complexity.
    </dd>
  </div>

  <div>
    <dt>My contribution</dt>
    <dd>
      Stakeholder research, interview facilitation,
      supporting the UX designer in validating research findings, story mapping facilitation and
      collaborative release planning.
    </dd>
  </div>

  <div>
    <dt>The result</dt>
    <dd>
      Research findings informed migration requirements
      and an agreed MVP and second-release strategy.
    </dd>
  </div>
</dl>

<figure class="case-artifact">
  <img
    src="{{ '/assets/case-study-artifacts/vault-migration/research-themes.svg' | relative_url }}"
    alt="Six research themes identified during the Vault migration discovery: discoverability, ownership and duplication, access and administration, developer workflows, migration experience, and what worked well."
    width="568"
    height="615"
    loading="lazy">

  <figcaption>
    <strong>Research themes overview.</strong>
    A reconstructed summary of findings from 12 individual
    interviews and one Platform Team group interview.
    The UX designer led the initial synthesis, which
    we reviewed together.

    <a 
      href="{{ '/assets/case-study-artifacts/vault-migration/research-themes.svg' | relative_url }}"
      target="_blank"
      rel="noopener noreferrer"
      aria-describedby="external-link-hint">
      View full-size research diagram↗
    </a>
  </figcaption>
</figure>

## Context & Challenge

<details class="case-disclosure" markdown="1">
<summary>Explore the context and migration challenges</summary>

Our internal platform team maintained a heavily customised
HashiCorp Vault implementation that had become increasingly
difficult and costly to maintain.

Although the wider programme already relied heavily on AWS,
secrets management still depended on this legacy implementation.

The main challenges were:

* **Operational risk:** Vault represented a single point
  of failure within the platform.
* **Legacy complexity:** The implementation contained
  considerable custom code and knowledge gaps.
* **Manual administration:** Onboarding and
  access-policy management required multiple manual steps.
* **Maintenance costs:** Maintaining the existing solution
  was considered more expensive than migrating to AWS SM.

Our Platform Team was responsible for administration, access
policies, user synchronisation and service maintenance.
Development teams managed their own secrets.

Replacing Vault offered an opportunity to simplify operations,
but the migration also needed to account for different users'
workflows, permissions and integration requirements.

**The key question:** How could we improve the technical
solution without making everyday tasks harder for its users?

</details>

## My Contribution to Discovery and Planning

<details class="case-disclosure" markdown="1">
<summary>Explore my research and planning contributions</summary>

I partnered with a Platform Owner to identify stakeholder
groups and prepare interview questions.

My contributions spanned four activities:

  <ol class="case-steps">
    <li>
      <strong>Plan the research.</strong>
      Identify stakeholder groups and prepare the interview guide.
    </li>
    <li>
      <strong>Listen to users.</strong>
      Lead 12 individual interviews and one Platform Team group
      interview, supported by a UX designer documenting the sessions.
    </li>
    <li>
      <strong>Support the research synthesis.</strong>
      Review the UX designer's interpretation of interview
      findings, clarify details and help ensure the findings
      accurately reflected what participants shared.
    </li>
    <li>
      <strong>Turn insights into a plan.</strong>
      Prepare and facilitate a Mural story-mapping workshop,
      then help agree MVP and second-release scope with the
      Tech Lead, Product Owner and Platform Owners.
    </li>
  </ol>
</details>

## Discovery

<details class="case-disclosure" markdown="1">
<summary>Explore user interviews and research findings</summary>

The research covered six stream-aligned stakeholder groups and our Platform Team. Individual interviews lasted approximately 30–45 minutes.

We explored how participants accessed and managed secrets, the challenges they experienced and which existing workflows needed to be considered during migration.

The findings helped us understand two things: **how different users interacted with Vault** and **what needed attention when planning its replacement**.

### Different Users, Different Needs

The research revealed distinct usage patterns across the seven stakeholder groups:

  <p class="table-scroll-hint" id="vault-users-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="Vault user groups and interactions"
      aria-describedby="vault-users-hint">

    <table>
      <caption>
        How stakeholder groups interacted with Vault
      </caption>

      <thead>
        <tr>
          <th scope="col">User groups</th>
          <th scope="col">Typical interaction with Vault</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">Developers, Tech Leads and Architects</th>
          <td>Primarily used the CLI to create, update and retrieve secrets for development and integration workflows.</td>
        </tr>

        <tr>
          <th scope="row">Project Managers, Product Owners and Quality Analysts</th>
          <td>Primarily used the UI for role-specific workflows, including accessing test credentials, reading secrets and, for some roles, maintaining shared test-user credentials.</td>
        </tr>
      
      <tr>
          <th scope="row">Platform Team</th>
          <td>Administered Vault, managed user onboarding and offboarding, maintained user-synchronisation workflows, updated access and denial policies, and supported the service's operation and security.</td>
        </tr>

      </tbody>
    </table>
  </div>

These differences highlighted the importance of considering both user-facing workflows and platform administration when planning the migration.

### Key Research Findings

The research revealed recurring challenges, differences in user workflows and aspects of Vault that users wanted to preserve.

  <p class="table-scroll-hint" id="vault-research-findings-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="Vault research findings and migration implications"
      aria-describedby="vault-research-findings-hint">

    <table>
      <caption>
        Research findings and implications for migration planning
      </caption>

      <thead>
        <tr>
          <th scope="col">Research theme</th>
          <th scope="col">What we learned</th>
          <th scope="col">Implication for migration planning</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">Discoverability</th>
          <td>Users often needed to know the exact path to find a secret.</td>
          <td>Consider how users could locate authorised secrets without memorising paths.</td>
        </tr>

        <tr>
          <th scope="row">Ownership and duplication</th>
          <td>Shared credentials were sometimes duplicated, causing inconsistent values and errors. Ownership wasn't always clear.</td>
          <td>Explore clearer ownership, naming conventions and management practices.</td>
        </tr>

        <tr>
          <th scope="row">Permissions and administration</th>
          <td>Some users were unaware of their existing permissions. Our Platform Team also relied on cumbersome custom processes for membership and policy management.</td>
          <td>Improve permission awareness and investigate simpler administrative workflows.</td>
        </tr>

      <tr>
          <th scope="row">Developer workflows and integrations</th>
          <td>CLI users valued their existing workflows. Developers, Tech Leads and Architects also wanted better CI/CD integration.</td>
          <td>Preserve important technical workflows and investigate integration requirements.</td>
      </tr>

      <tr>
          <th scope="row">Authentication and migration safety</th>
          <td>Many users wanted access without requiring a VPN. Concerns were also raised about migration errors and the need for a controlled transition.</td>
          <td>Evaluate secure access options and plan a gradual migration with appropriate validation.</td>
      </tr>
        
      </tbody>
    </table>
  </div>

An important finding was that users generally found Vault straightforward once they had the necessary access and understood how to use it. The migration therefore needed to preserve useful existing experiences, not simply introduce new functionality.

These findings represented users' experiences with our implementation, rather than limitations inherent to HashiCorp Vault. They informed subsequent technical discussions and user story mapping, but did not automatically become approved implementation requirements.

</details>

## From Research Findings to Migration Planning

<figure class="case-artifact case-artifact--wide">
  <img
    src="{{ '/assets/case-study-artifacts/vault-migration/story-map-preview.png' | relative_url }}"
    alt="Reconstructed Vault to AWS Secrets Manager story map. The top rows show user types, activities and narrative flow. Below, user stories are organised into two planned releases: an initial MVP and broader migration."
    loading="lazy">

  <figcaption>
    <strong>Reconstructed user story map.</strong>
    I prepared and facilitated a collaborative story-mapping
    workshop with the Platform Team, connecting user needs,
    activities and technical considerations.

    <p>
      The map helped us agree on two planned release slices:
      an MVP focused on core workflows and pilot teams,
      followed by broader migration, automation and
      eventual Vault retirement.
    </p>

    <a
      href="{{ '/assets/case-study-artifacts/vault-migration/story-map.pdf' | relative_url }}"
      target="_blank"
      rel="noopener noreferrer"
      aria-describedby="external-link-hint">
      Explore the full story map↗
    </a>

    <p>
      <small>
        Reconstructed and anonymised for portfolio purposes.
        The release slices represent planning decisions,
        not confirmed implementation outcomes.
      </small>
    </p>
  </figcaption>
</figure>

<details class="case-disclosure" markdown="1">
<summary>Explore story mapping and release planning</summary>

Following discovery, I prepared and facilitated a remote story-mapping
workshop in Mural. The goal was to help our Platform Team connect
user needs with migration activities, technical dependencies
and release priorities.

### From Discovery to a Shared Plan

  <ol class="case-steps case-process">
    <li>
      <strong>Understand user needs.</strong>
      The UX designer synthesised the interview findings,
      consulting me to validate her interpretation.
      These findings highlighted user workflows,
      pain points and requirements to investigate.
    </li>

    <li>
      <strong>Map user activities.</strong>
      I prepared the stakeholder groups, high-level
      activities and narrative flow before facilitating
      the Mural workshop. Together, the Platform Team
      reviewed the activities, identified missing steps
      and broke the workflows into more specific tasks
      and capabilities.
    </li>

    <li>
      <strong>Identify priorities and dependencies.</strong>
      We used the story map to discuss potential work
      items, dependencies and release priorities.
      Technical investigations were tracked
      separately as spikes.
    </li>

    <li>
      <strong>Agree on a release strategy.</strong>
      Together with the Tech Lead, Product Owner
      and Platform Owners, I helped agree an initial
      MVP and second-release plan. We subsequently
      presented this approach to the wider team
      for feedback.
    </li>
  </ol>

The story map provided a shared reference for discussing
the migration scope, covering user-facing workflows,
platform administration and technical considerations.

### Planned Release Strategy

  <dl class="case-releases">
    <div>
      <dt>Release 1 — MVP</dt>
      <dd>
        Enable the core AWS Secrets Manager workflows
        and onboard the Platform Team and two pilot
        stream-aligned teams with different technology
        stacks. Use dummy secrets to validate permissions,
        workflows and integrations before wider adoption.
      </dd>
    </div>

    <div>
      <dt>Release 2 — Broader migration</dt>
      <dd>
        Extend automation, support migration across
        additional teams and work towards retiring Vault.
      </dd>
    </div>
  </dl>

The aim was to validate essential workflows with a
small group of users before expanding the migration.

*These were planned releases, not confirmed implementation
outcomes.*

### Defining Responsibilities and Automation

Alongside release planning, we explored how AWS Secrets Manager could reduce manual administration and clarify responsibilities.

The proposed approach separated **managing secret structures** from **managing secret values**, with predefined automation handling provisioning and authorised users maintaining values.

The following table summarises the intended responsibilities.

  <p class="table-scroll-hint" id="secrets-management-responsibilities-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="Planned secrets management responsibilities"
      aria-describedby="secrets-management-responsibilities-hint">

    <table>
      <caption>Intended responsibilities for managing secrets in AWS Secrets Manager</caption>

      <thead>
        <tr>
          <th scope="col">Actor</th>
          <th scope="col">Intended responsibility</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">CI/CD workflows</th>
          <td>Create and delete secret structures through predefined automation.</td>
        </tr>

        <tr>
          <th scope="row">Authorised users</th>
          <td>Add, read and update secret values through the AWS Management Console.</td>
        </tr>

        <tr>
          <th scope="row">Applications and services</th>
          <td>Retrieve authorised secrets during execution.</td>
        </tr>

        <tr>
          <th scope="row">Platform Team</th>
          <td>Maintain shared capabilities, access patterns and supporting workflows.</td>
        </tr>
      </tbody>
    </table>
  </div>

This approach aimed to standardise provisioning, reduce manual tasks and avoid exposing sensitive values through CI/CD pipelines.

It also addressed findings related to ownership, permissions and developer workflows.

*These were proposed responsibilities, not confirmation that the workflows were implemented.*

### Supporting Artifacts

The following reconstructed and anonymised work-item examples
illustrate how migration requirements were documented.

* **[Review example migration work items and acceptance criteria](https://github.com/Jenbn/technical-ba-platform-portfolio/tree/main/02-vault-to-aws-sm-migration/work-items)** — Examples of a user story, technical spike, support ticket and bug.

</details>

<h3>From Planning to Actionable Requirements</h3>

<section class="case-artifact" aria-labelledby="example-story-title">
  <h4 id="example-story-title">
    Example user story: Manage secret values
  </h4>

  <div class="case-user-story">
    <p>
      <strong>As a</strong> member of a stream-aligned team,
    </p>
    <p>
      <strong>I want to</strong> manage authorised secret
      values and versions,
    </p>
    <p>
      <strong>So that</strong> my team can maintain credentials
      without creating or deleting secret resources.
    </p>
  </div>

  <p
    class="table-scroll-hint"
    id="story-ac-scroll-hint"
    hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div
    class="table-scroll"
    aria-label="Example user story acceptance criteria"
    aria-describedby="story-ac-scroll-hint">

    <table>
      <caption>
        Acceptance criteria
      </caption>

      <thead>
        <tr>
          <th scope="col">AC</th>
          <th scope="col">Given</th>
          <th scope="col">When</th>
          <th scope="col">Then</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">Read values</th>
          <td>I am authorised to read a secret</td>
          <td>I request its current value through the AWS UI</td>
          <td>I can view the secret value</td>
        </tr>

        <tr>
          <th scope="row">Team access</th>
          <td>A secret belongs to a team I am not authorised to access</td>
          <td>I attempt to view or modify its value</td>
          <td>Access is denied</td>
        </tr>

        <tr>
          <th scope="row">Creation restriction</th>
          <td>I have the human-user IAM role</td>
          <td>I attempt to create a secret resource</td>
          <td>The operation is denied</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p>
    <a
      href="https://github.com/Jenbn/technical-ba-platform-portfolio/blob/main/02-vault-to-aws-sm-migration/work-items/examples/human-secret-value-access.md"
      target="_blank"
      rel="noopener noreferrer">
      View complete user story and acceptance criteria
    </a>
  </p>
</section>

## Outcomes & Reflections

### What We Achieved

Our discovery and planning work gave the Platform Team
a better-informed foundation for the migration.

The main outcomes were:

* **A clearer understanding of user needs:** Interviews
  revealed different workflows, recurring challenges
  and expectations for the new solution.
* **A shared view of the migration scope:** Story mapping
  connected user activities, operational responsibilities
  and technical dependencies.
* **An agreed initial release strategy:** The team
  defined an MVP and a second release, with pilot
  validation planned before broader migration.

These were **discovery and planning outcomes**. I left the
project before adoption began, so I cannot confirm
which capabilities were eventually implemented
or how successful the migration was.

### How I Would Measure Success

Reflecting on the project, **The question I'd want to answer:**
Did the migration make secrets management easier,
more reliable and more understandable for its users?

Potential measures included:

* Adoption of AWS Secrets Manager across teams.
* Support requests and recurring documentation gaps.
* Reliability of automated workflows.
* Developer feedback on usability and self-service.
* Readiness to retire the legacy Vault implementation.

These are retrospective measurement proposals,
not metrics I implemented or results I observed.

[Explore my proposed migration evaluation and success metrics](https://github.com/Jenbn/technical-ba-platform-portfolio/tree/main/02-vault-to-aws-sm-migration/migration-evaluation)

### Key Takeaways

This experience reinforced three lessons for me:

1. **Understand users before defining solutions.**
   Even technically motivated migrations affect
   people's daily workflows.

2. **Make decisions collaboratively.**
   User research and technical expertise together
   help connect needs, constraints and priorities.

3. **Think beyond implementation.**
   Migration success should also consider adoption,
   usability and operational impact.

For me, this project demonstrated the value of
product thinking within an internal platform team:
recognising developers and other internal stakeholders
as users whose needs deserve attention.
