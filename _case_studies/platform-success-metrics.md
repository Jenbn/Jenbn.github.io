---
layout: article
title: "Measuring What Matters in Platform Teams"
summary: "Combined support patterns, self-service usage and developer feedback to inform documentation improvements and platform product decisions."
skills: "Product thinking · Developer experience · Prioritization"
permalink: /case-studies/platform-success-metrics/
order: 3
---


# Measuring What Matters in Platform Teams

## On this page
{: .no_toc .toc-inline-title }

* Table of contents
{:toc}

## Case Study Overview

How can we tell whether an internal platform is
successful beyond the features it delivers?

Our platform provided shared capabilities for
stream-aligned development teams, including CI/CD,
cloud infrastructure, access management and support.

I wanted to understand how developers experienced
these services, where they encountered friction and
whether they could work independently.

### At a glance

<dl class="case-facts">
  <div class="case-fact">
    <dt>Temporary database-access requests in one month</dt>
    <dd>~400</dd>
  </div>
  <div class="case-fact">
    <dt>Sources of insight</dt>
    <dd>3</dd>
  </div>
</dl>

The three sources were support-ticket patterns,
self-service usage data and developer feedback.

### Challenge, Contribution & Result

<dl class="case-overview">
  <div>
    <dt>The challenge</dt>
    <dd>
      Delivery metrics alone couldn't show whether
      developers understood, adopted or benefited
      from our platform capabilities.
    </dd>
  </div>

  <div>
    <dt>My contribution</dt>
    <dd>
      Analysed support tickets and existing
      self-service usage data, interviewed developers,
      improved documentation and contributed to
      product-scope discussions.
    </dd>
  </div>

  <div>
    <dt>The result</dt>
    <dd>
      The findings informed documentation improvements,
      clearer communication and decisions about
      platform priorities.
    </dd>
  </div>
</dl>

*The usage figure came from an existing dashboard
developed by a previous Product Owner. These outcomes
were not measured as a quantified improvement in
developer satisfaction or productivity.*

## From Signals to Improvements

<details class="case-disclosure" markdown="1">
  <summary>Explore support patterns, self-service usage and developer feedback</summary>

### Support Tickets — Identifying Recurring Friction

**The challenge**

Our Platform Team received recurring questions and support requests from development teams. Some requests suggested that people were unaware of existing self-service capabilities or unclear about team responsibilities.

**My contribution**

* Created an eazyBI report analysing support-ticket categories across sprints and PIs.
* Identified recurring questions.
* Updated FAQs and reorganised Confluence documentation to make guidance easier to find.
* Co-presented a project-wide technical huddle explaining platform responsibilities and available support channels.

**What changed**

The analysis helped us identify opportunities to improve documentation, communication and awareness of existing capabilities.

I observed changes in support behaviour, but didn't establish a measured reduction in tickets or demonstrate that the documentation changes caused those changes.

### Self-Service Usage — Understanding Demand

**The challenge**

We wanted to understand how development teams used a self-service capability for temporary production database access.

Previously, the Platform Team had arranged this access manually.

**My contribution**

* Reviewed an existing dashboard tracking access requests, frequency and duration.
* Analysed usage patterns and shared the findings with the Platform Team.
* Used the available data to communicate demand, particularly around production go-live activities.

**What we learned**

During one go-live period, approximately **400 access requests were recorded in a month**.

The figure demonstrated demand for the capability, but it didn't tell us how much time was saved, whether users were satisfied or how many manual support requests were avoided.

*The dashboard's underlying Python script was developed by a previous Product Owner, not by me.*

### Developer Feedback — Looking Beyond Usage

**The challenge**

Usage data showed that teams used the capability, but not whether it was easy to use or met their needs.

**My contribution**

* Identified frequent users and interviewed them about their experience.
* Asked about usability, documentation, unresolved issues and potential improvements.
* Invited further feedback through Slack and shared the findings with our Product Owner and team.

**What we learned**

Feedback was generally positive, particularly about usability and documentation.

One PO requested support for analytical JOIN queries across databases, beyond the capability's intended troubleshooting purpose.
After investigating the request and finding limited evidence of similar needs, we decided not to expand the feature's scope at that point.

This reinforced an important lesson: **not every feature request should become a product requirement.**

The interviews provided qualitative insight, not a representative developer-satisfaction measure.

</details>

## Other Signs of Platform Success

<details class="case-disclosure" markdown="1">
  <summary>Explore service reliability and onboarding improvements</summary>

Platform success isn't only about feature adoption or developer satisfaction. Reliable services and clear onboarding also contribute to a positive developer experience.

### Maintaining Service Reliability During Migration

Our Platform Team completed a cluster migration with **no observed downtime**.

To reduce operational risks, the team tested the migration approach in advance, migrated non-production environments before production, and used monitoring dashboards and automated functional tests.

We also gathered information about application dependencies and collaborated with QAs, Tech Leads, Architects and other relevant colleagues to support a coordinated migration.

This was a collective team achievement, rather than a reliability metric I personally introduced. Nevertheless, it illustrated another important dimension of platform success: enabling technical changes while maintaining service availability.

### Clarifying Responsibilities Through Onboarding

I also adapted onboarding information for POs working in stream-aligned teams.

The material explained what our Platform Team was responsible for, how stream-aligned teams could interact with us and where they could find guidance or request support.

The feedback I received was positive, although I didn't formally measure onboarding effectiveness.

</details>

## Exploring Better Measures

<details class="case-disclosure" markdown="1">
  <summary>Explore proposed platform metrics and data-quality limitations</summary>

Beyond the metrics I was already working with, I considered additional ways to evaluate platform success. These ideas were not implemented as a comprehensive measurement framework, but they helped me think more critically about what we could measure and what the results might tell us.

### Evaluating Support Trends After Changes

I considered two approaches to better understand support trends:

* **After feature releases:** Compare release dates with the volume and categories of subsequent support tickets to identify unexpected issues or areas requiring better guidance.
* **After documentation updates and technical huddles:** Compare recurring support questions before and after improvements to FAQs, documentation or knowledge-sharing sessions.

However, fewer tickets wouldn't automatically indicate a better experience. Teams might be unaware of a feature, find workarounds or stop reporting problems.

Any analysis would also need to consider changes in platform usage, the number of active teams and other improvements happening simultaneously.

### Looking Beyond Individual Metrics

I was also interested in exploring broader ways of evaluating platform success, particularly how our services influenced developer productivity, satisfaction and the ability to work independently.

Some of the measurement areas I considered included:

  <p class="table-scroll-hint" id="platform-metrics-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="Platform measurement areas"
      aria-describedby="platform-metrics-hint">

    <table>
      <caption>
        Proposed measures for evaluating platform success
      </caption>

      <thead>
        <tr>
          <th scope="col">Measurement area</th>
          <th scope="col">Metrics I was interested in</th>
          <th scope="col">What they could help us understand</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">DORA metrics</th>
          <td>Deployment frequency, lead time for changes, change failure rate and time to restore service.</td>
          <td>How reliably and efficiently we delivered platform changes.</td>
        </tr>

        <tr>
          <th scope="row">Developer experience</th>
          <td>Developer satisfaction, perceived productivity and friction points.</td>
          <td>Whether platform services made everyday development work easier.</td>
        </tr>

        <tr>
          <th scope="row">Platform adoption</th>
          <td>Active teams, capability usage and adoption rates.</td>
          <td>Whether teams were discovering and using the services available to them.</td>
        </tr>

      <tr>
          <th scope="row">Self-service efficiency</th>
          <td>Infrastructure provisioning time, configuration-change lead time and developer waiting time.</td>
          <td>Where manual processes or dependencies on platform support slowed teams down.</td>
      </tr>
        
      </tbody>
    </table>
  </div>

The article [*Platform Team Metrics That Actually Matter: Beyond DORA*](https://platformengineering.com/features/platform-team-metrics-that-actually-matter-beyond-dora/) by Neel Shah provides a useful perspective on combining delivery, adoption, developer experience and operational metrics to evaluate platform value.

My main takeaway was that **no single metric can demonstrate platform success**. Usage, reliability, developer feedback and workflow efficiency need to be considered together to understand whether a platform is genuinely helping its users.

### Recognising Data Quality Limitations

One metric I wanted to explore was **support request lead time**: the elapsed time between a request being raised and resolved.

However, support pairs didn't consistently update Jira ticket statuses, making the timing data unreliable as a complete representation of the support process.

I reminded colleagues to maintain ticket statuses and facilitated a support-process huddle to discuss improvements.

This highlighted an important limitation: **before introducing a metric, we need shared definitions and reliable data collection practices.**

Without those foundations, even a well-designed dashboard can produce misleading conclusions.

</details>

## Outcomes & Reflections

Three lessons stood out from this experience:

1. **Look beyond delivery.** Support requests, usage data
   and developer conversations reveal different aspects
   of how a platform is experienced.

2. **Interpret metrics in context.** High usage doesn't
   necessarily mean satisfaction, and fewer support
   requests don't automatically mean fewer problems.

3. **Combine evidence with product thinking.** Understanding
   user needs helps teams decide where to improve services,
   documentation and communication.

My work informed documentation improvements and product
discussions, but I didn't establish a quantified improvement
in developer satisfaction or productivity.

This experience strengthened my interest in treating
internal platforms as products, with developers and other
colleagues as users whose needs deserve attention.
