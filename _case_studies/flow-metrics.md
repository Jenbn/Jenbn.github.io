---
layout: article
title: "From Flow Metrics to Better Planning"
summary: "Used delivery metrics to identify bottlenecks, support planning decisions and improve team workflows. Observed sprint spillover fell from approximately five to two items."
skills: "Data analysis · Agile delivery · Process improvement"
permalink: /case-studies/flow-metrics/
order: 2
---


# From Flow Metrics to Better Planning

## On this page
{: .no_toc .toc-inline-title }

* Table of contents
{:toc}

## Case Study Overview

How can teams make more realistic delivery commitments
without relying solely on estimates?

I used delivery metrics to understand bottlenecks,
support planning conversations and help the team
improve its ways of working.

### At a glance

<dl class="case-facts">
  <div class="case-fact">
    <dt>Spillover per sprint — before</dt>
    <dd>~5 items</dd>
  </div>
  <div class="case-fact">
    <dt>Spillover per sprint — after</dt>
    <dd>~2 items</dd>
  </div>
</dl>

### Challenge, Contribution & Result

<dl class="case-overview">
  <div>
    <dt>The challenge</dt>
    <dd>
      Planning relied heavily on estimates, while
      waiting times, handoffs and external dependencies
      affected delivery predictability.
    </dd>
  </div>

  <div>
    <dt>My contribution</dt>
    <dd>
      Analysed flow metrics using eazyBI, brought
      bottlenecks into team discussions and supported
      improvements to sprint planning, reviews and
      work-item slicing.
    </dd>
  </div>

  <div>
    <dt>The result</dt>
    <dd>
      Spillover decreased from approximately five to
      two items per sprint. The team also introduced
      clearer review and feedback practices.
    </dd>
  </div>
</dl>

*The spillover reduction was an observed team outcome,
not proof that any single intervention caused it.*

I later explored Monte Carlo forecasting independently,
using synthetic data. That exercise was not part of
the original project.

## Flow Metrics at a Glance

<details class="case-disclosure" markdown="1">
  <summary>Explore the flow metrics and how I used them</summary>

  <p class="table-scroll-hint" id="flow-metrics-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="Flow metrics overview"
      aria-describedby="flow-metrics-hint">

    <table>
      <caption>How each flow metric informed our delivery and planning discussions</caption>

      <thead>
        <tr>
          <th scope="col">Metric</th>
          <th scope="col">What it tells us</th>
          <th scope="col">How I used it</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">Sprint delivery &amp; spillovers</th>
          <td>How planned, completed and changed scope compare; how often work carries into another sprint.</td>
          <td>Spotted a pattern of overcommitment and supported more realistic planning.</td>
        </tr>
        <tr>
          <th scope="row">Throughput</th>
          <td>Number of work items completed in a given period, irrespective of story points.</td>
          <td>Used previous sprints and PIs as a historical reference for future planning.</td>
        </tr>
        <tr>
          <th scope="row">Time in status</th>
          <td>Where items spend time, including waiting and handoffs.</td>
          <td>Identified queues around QA and sign-off.</td>
        </tr>
        <tr>
          <th scope="row">Cycle time</th>
          <td>How long work takes from a defined starting status until completion.</td>
          <td>Investigated outliers and recurring external dependencies.</td>
        </tr>
      </tbody>
    </table>
  </div>
</details>

## From Insights to Improvements

<details class="case-disclosure" markdown="1">
  <summary>Explore the delivery challenges and team improvements</summary>

### Improving Sprint Planning

**Metrics:** Throughput and sprint delivery

**The challenge**

We regularly carried approximately five work items into the next sprint. Planning relied heavily on story points, which didn't account for all the time spent waiting for reviews, feedback or dependencies.

**My contribution**

* Created eazyBI views of historical throughput and sprint delivery across previous Program Increments (PIs).
* Shared delivery patterns with the Product Owner to support more realistic planning conversations.
* Facilitated knowledge sharing about the limitations of story-point forecasting, drawing on [*When Will It Be Done?*](https://leanpub.com/whenwillitbedone) by Daniel S. Vacanti.
* Worked with the Tech Lead to define a Fibonacci reference table with explanations and example stories, keeping story points useful for discussing relative complexity and uncertainty.

**What changed**

The team began considering historical delivery alongside other planning inputs. Observed spillover decreased from approximately **five to two work items per sprint**.

This was a team outcome, not proof that any single change caused the reduction.

### Reducing Waiting Time

**Metric:** Time in status

**The challenge**

Work items spent considerable time waiting for desk-checks and sign-off, creating queues that affected delivery.

**My contribution**

* Used time-in-status data to identify bottlenecks and discuss them with the Product Owner, Tech Lead and team.
* Suggested a first-in, first-out (FIFO) approach to review queues, while allowing urgent exceptions.
* Encouraged accurate Jira status updates to improve the reliability of our workflow data.

**What changed**

The team introduced dedicated desk-check and sign-off slots twice a week, alongside clearer queue-management practices.

We didn't separately quantify the reduction in waiting time, so I cannot claim a measured improvement.

### Shortening Feedback Loops

**Metric:** Cycle time

**The challenge**

Some work items remained open for long periods while awaiting validation from stream-aligned teams. One example involved a Java 11-to-17 transition across testing and production environments.

**My contribution**

* Investigated unusually long cycle times with the Product Owner and discussed recurring patterns with the team.
* Helped agree on splitting testing-environment and production-environment changes into separate work items.
* Supported smaller, valuable stories and time-boxed technical spikes.

**What changed**

The team agreed on a feedback window of typically one or two working days, with later issues handled through support tickets instead of keeping the original work item open indefinitely.

This made work and external dependencies easier to track. The feedback window was a workflow agreement, not evidence that production changes became risk-free after two days.

</details>

## Monte Carlo Forecasting — Retrospective Exercise

<details class="case-disclosure" markdown="1">
  <summary>Explore the retrospective Monte Carlo forecasting exercise</summary>

I had already worked with throughput and percentiles during the project, but **I hadn't implemented Monte Carlo forecasting**. I built the following examples later to learn how a BA or PO could communicate delivery uncertainty rather than presenting a single estimate as a promise.

### Explore the Supporting Analysis

To explore forecasting beyond my professional experience,
I created a workbook using synthetic data for a fictional
platform team, Team Aqueduct.

The workbook includes flow-metric calculations, charts
and Monte Carlo simulations. It does not contain data
from my former employer.

* [Explore the flow metrics and Monte Carlo simulations in Google Sheets](https://docs.google.com/spreadsheets/d/1PH6bDGx60KW_-77tscZUf3xKOBAM4CkPxAl1xB3I/edit?usp=sharing) — Interactive calculations and charts.
* [Download the synthetic flow-metrics workbook in Excel format](https://github.com/Jenbn/technical-ba-platform-portfolio/blob/main/03-flow-metrics-forecasting/data/team_aqueduct_metrics.xlsx) — Dataset, calculations and saved results.

### How it works and what data it needs

Monte Carlo forecasting repeatedly samples **historical throughput** to simulate a range of future delivery outcomes. It helps answer two different planning questions:

* **How Many?** How much work could be completed within a fixed timebox?
* **When?** How many sprints might be needed to finish a fixed backlog?

My synthetic workbook contains **four PIs of six two-week sprints**. Sprints **1–5** represent normal development; Sprint **6** includes one week of carryover work and one innovation week. To reflect that difference, I sampled from two pools: **20 regular sprints** and **four Sprint 6 observations**, across **1,000 simulations**.

### How Many? — One PI

**Question:** How many items could be completed in one six-sprint PI?

  <p class="table-scroll-hint" id="how-many-forecast-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="How many forecast results"
      aria-describedby="how-many-forecast-hint">

    <table>
      <caption>
        Simulated completed items at different probability levels
      </caption>

      <thead>
        <tr>
          <th scope="col">Target probability</th>
          <th scope="col">Minimum completed items</th>
          <th scope="col">Observed simulation frequency</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">50%</th>
          <td>54</td>
          <td>51.4%</td>
        </tr>
        <tr>
          <th scope="row">70%</th>
          <td>52</td>
          <td>72.1%</td>
        </tr>
        <tr>
          <th scope="row">85%</th>
          <td>50</td>
          <td>87.5%</td>
        </tr>
        <tr>
          <th scope="row">95%</th>
          <td>47</td>
          <td>96.3%</td>
        </tr>
      </tbody>
    </table>
  </div>

**How I interpret it:** In the saved simulation, delivering at least **50 items** occurred in **87.5%** of runs, whereas delivering at least **54** occurred in **51.4%**. This gives a PO different scope options to discuss, each with a different level of uncertainty.

**Visualisation:** Open the workbook's `Monte_Carlo_Snapshot` (fixed results) and `Monte_Carlo_How_Many` (live histogram and calculations).

<figure>
  <img
    class="chart-image"
    src="{{ '/assets/images/monte-carlo/how-many.png' | relative_url }}"
    alt="Histogram of 1,000 simulated PIs, with completed work items most frequently between 52 and 56 and fewer outcomes at either extreme."
    width="850"
    height="500">

  <figcaption class="figure-caption">
    Figure 1 — Distribution of completed work items across
    1,000 simulated six-sprint PIs using synthetic throughput data.
  </figcaption>
</figure>

### When? — A backlog of 60 items

**Question:** How many sprints might be needed to complete **60 items**?

  <p class="table-scroll-hint" id="when-forecast-hint" hidden>
    ↔ Scroll horizontally to view all columns.
  </p>

  <div class="table-scroll"
      role="region"
      aria-label="When forecast results"
      aria-describedby="when-forecast-hint">

    <table>
      <caption>
        Simulated probability of completing 60 items by sprint
      </caption>

      <thead>
        <tr>
          <th scope="col">Completion deadline</th>
          <th scope="col">Simulated completion probability</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <th scope="row">End of Sprint 5</th>
          <td>0.6%</td>
        </tr>
        <tr>
          <th scope="row">End of Sprint 6 — one PI</th>
          <td>2.9%</td>
        </tr>
        <tr>
          <th scope="row">End of Sprint 7</th>
          <td>85.1%</td>
        </tr>
        <tr>
          <th scope="row">End of Sprint 8</th>
          <td>99.9%</td>
        </tr>
        <tr>
          <th scope="row">End of Sprint 9</th>
          <td>100%</td>
        </tr>
      </tbody>
    </table>
  </div>

**How I interpret it:** Finishing all 60 items within one PI was unlikely under this model. **Seven sprints** offered about an **85% simulated chance**, while **eight** provided more contingency. The 100% shown at Sprint 9 describes these sampled outcomes—it is **not a guarantee** for a real project.

**Visualisation:** See `Monte_Carlo_When` for the cumulative completion-probability chart and sprint-by-sprint calculations.

<figure>
  <img
    class="chart-image"
    src="{{ '/assets/images/monte-carlo/when.png' | relative_url }}"
    alt="Line chart of simulated completion probability for a 60-item backlog, rising from 2.9% at Sprint 6 to 85.1% at Sprint 7 and 99.9% at Sprint 8."
    width="850"
    height="500">

  <figcaption class="figure-caption">
    Figure 2 — Cumulative simulated probability of
    completing a 60-item backlog across successive sprints.
  </figcaption>
</figure>

### How I'd apply this in planning

I would use these forecasts as **conversation starters** in PI planning and roadmap discussions: comparing different scope and date options, making assumptions explicit, and communicating the uncertainty behind each forecast.

I'd revisit forecasts as team capacity, work mix and dependencies change, and compare predictions against actual delivery outcomes over time.

The saved *How Many?* results are a snapshot; the live simulations may change when recalculated.

### AI Use & Limitations

I used AI to help generate and adjust the synthetic dataset,
develop and troubleshoot Google Sheets formulas, and explore
the Monte Carlo simulations.

I defined the analytical questions, built and reviewed the
analyses, and interpreted the results myself.

The fictional Team Aqueduct dataset does not contain real
project records and cannot be used to verify the professional
outcomes described earlier in this case study.

The simulations are illustrative rather than validated
predictions. They use a small synthetic sample and assume
broadly comparable future conditions without fully accounting
for changing scope, dependencies or differences in work-item
complexity.

For more detail, see the
[Team Aqueduct dataset documentation and AI-use notes](https://github.com/Jenbn/technical-ba-platform-portfolio/blob/main/03-flow-metrics-forecasting/README.md).

</details>

## Key takeaways

Three lessons stood out from my experience:

1. **Metrics should start conversations, not end them.** Throughput, spillover and cycle time helped us ask better questions about planning and bottlenecks.

2. **Understanding why work is delayed matters as much as measuring the delay.** Discussing waiting times, feedback and external dependencies helped the team identify practical improvements.

3. **Changes need context.** The reduction in spillover was encouraging, but it doesn't establish which individual changes caused the improvement.

The retrospective Monte Carlo exercise added another lesson: **forecasts are more useful when they communicate uncertainty rather than promise a single outcome.**

For me, the value of metrics lies in helping teams make more informed decisions, not simply producing better-looking charts.
