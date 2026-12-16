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
      Replace a complex legacy service without disrupting
      important user workflows.
    </dd>
  </div>

  <div>
    <dt>My contribution</dt>
    <dd>
      Stakeholder interviews, research validation,
      story-mapping facilitation and release planning.
    </dd>
  </div>

  <div>
    <dt>The result</dt>
    <dd>
      A shared understanding of user needs and an agreed
      MVP and second-release plan.
    </dd>
  </div>
</dl>

<figure class="case-artifact">
  <img
    src="{{ '/assets/case-study-artifacts/vault-migration/research-themes.svg' | relative_url }}"
    alt="Six research themes identified during the Vault migration discovery: discoverability, ownership and duplication, access and administration, developer workflows, migration experience, and what worked well."
    width="997"
    height="279"
    loading="lazy">

  <figcaption>
    <strong>Research themes overview.</strong>
    Reconstructed findings from user interviews.
    The UX designer led the initial synthesis,
    which we reviewed together.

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

Our Platform Team maintained a heavily customised HashiCorp
Vault implementation that had become costly and complex to operate.

The main challenges were:

* **Operational risk:** A single point of failure.
* **Legacy complexity:** Custom code and knowledge gaps.
* **Manual administration:** Time-consuming onboarding and permission management.
* **Maintenance costs:** An increasingly expensive service to maintain.

The team managed the platform, user access and policies,
while development teams managed their secrets.

**The key question:** How could we simplify the technology
without making everyday workflows harder for its users?

</details>

## My Contribution to Discovery and Planning

<details class="case-disclosure" markdown="1">
<summary>Explore my research and planning contributions</summary>

I partnered with one of the Platform Owners to identify stakeholders
and prepare the interview guide.

I led **12 individual interviews and one Platform Team group
interview**, with a UX designer documenting the sessions.
I then helped validate her research synthesis.

Next, I prepared and facilitated a story-mapping workshop,
working with the Tech Lead, Product Owner and Platform Owners
to agree on an MVP and second-release strategy.

</details>

## Discovery

<details class="case-disclosure" markdown="1">
<summary>Explore user interviews and research findings</summary>

We interviewed representatives from seven stakeholder groups to understand their workflows, pain points and
expectations for the migration.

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

Not everything needed to change. Users generally found Vault straightforward once they had the right access.

These findings informed migration planning but were not automatically approved implementation requirements.

</details>

## From Research Findings to Migration Planning

<figure class="case-artifact case-artifact--wide">
  <img
    src="{{ '/assets/case-study-artifacts/vault-migration/story-map-preview.png' | relative_url }}"
    alt="Reconstructed Vault to AWS Secrets Manager story map. The top rows show user types, activities and narrative flow. Below, user stories are organised into two planned releases: an initial MVP and broader migration."
    loading="lazy">

  <figcaption>
    <strong>Reconstructed user story map.</strong>
    I facilitated the workshop to connect user needs,
    activities and planned release priorities.

    <p>
       The team agreed on an MVP with pilot teams,
       followed by broader migration and automation.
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
        Planned releases, not confirmed implementation.
      </small>
    </p>
  </figcaption>
</figure>

<details class="case-disclosure" markdown="1">
<summary>Explore release scope and technical decisions</summary>

After the story-mapping workshop, we refined the
proposed work, identified technical dependencies
and tracked investigations separately as spikes.

Together with the Tech Lead, Product Owner and
Platform Owners, I helped agree the initial MVP
and second-release scope.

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

### Defining Responsibilities and Automation

Alongside release planning, we explored how AWS Secrets Manager could reduce manual administration and clarify responsibilities.

The proposed approach separated **managing secret structures** from **managing secret values**, with predefined automation handling provisioning and authorised users maintaining values.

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

*These were proposed responsibilities, not confirmation that the workflows were implemented.*

</details>

## Example: User Story & Acceptance Criteria

<section class="case-artifact" aria-labelledby="example-story-title">
  <h3 id="example-story-title">
    IAM Permissions for human users.
  </h3>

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

  <p>
    <a
      href="https://github.com/Jenbn/technical-ba-platform-portfolio/tree/main/02-vault-to-aws-sm-migration/work-items">
      Explore additional work-item examples
    </a>
  </p>
</section>

## Reflections & Measuring Success

I left the project before adoption began, so I cannot
confirm which capabilities were implemented or how
successful the migration was.

### How I Would Measure Success

To evaluate the migration, I would track:

* Team adoption and onboarding progress.
* Automated workflow reliability.
* Support requests and documentation gaps.
* Developer feedback on usability and self-service.
* Readiness to retire Vault.

[Explore proposed migration success metrics](https://github.com/Jenbn/technical-ba-platform-portfolio/tree/main/02-vault-to-aws-sm-migration/migration-evaluation)

### Key Takeaway

Technical migrations affect real users. This project
reinforced the value of involving users early and combining
their feedback with technical expertise when defining
scope and priorities.
