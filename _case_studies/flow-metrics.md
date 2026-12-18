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

Our Platform Team was regularly carrying unfinished
work into the next sprint. I wanted to understand
what was slowing us down and whether looking at
our delivery data could help us plan more realistically.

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

<dl class="case-overview">
  <div>
    <dt>The challenge</dt>
    <dd>
      Improve delivery predictability despite waiting
      times, dependencies and recurring spillover.
    </dd>
  </div>

  <div>
    <dt>My contribution</dt>
    <dd>
      Analysed flow metrics in eazyBI, identified
      bottlenecks and supported improvements to
      planning and team workflows.
    </dd>
  </div>

  <div>
    <dt>The result</dt>
    <dd>
      Sprint spillover decreased from approximately
      five to two items, alongside clearer review
      and feedback practices.
    </dd>
  </div>
</dl>

*The spillover reduction was an observed team outcome,
not proof that any single intervention caused it.*

## Flow Metrics & Delivery Improvements

I used eazyBI to examine historical delivery patterns,
including throughput, time in status and cycle time.

Rather than treating the metrics as performance targets,
I used them to investigate bottlenecks and support
discussions with the Product Owner, Tech Lead and team.

<dl class="flow-metrics-grid">
  <div>
    <dt>
      <span aria-hidden="true">📊</span>
      Sprint Delivery
    </dt>
    <dd>Spotted recurring spillover and overcommitment.</dd>
  </div>

  <div>
    <dt>
      <span aria-hidden="true">📈</span>
      Throughput
    </dt>
    <dd>Used historical delivery to inform sprint planning.</dd>
  </div>

  <div>
    <dt>
      <span aria-hidden="true">⏳</span>
      Time in Status
    </dt>
    <dd>Identified queues around reviews and sign-off.</dd>
  </div>

  <div>
    <dt>
      <span aria-hidden="true">⏱️</span>
      Cycle Time
    </dt>
    <dd>Investigated outliers and external dependencies.</dd>
  </div>
</dl>

<div class="delivery-improvements" markdown="1">

### Improving Sprint Planning

Our team regularly carried unfinished work into the next
sprint. Looking at historical throughput helped us question
whether our commitments were realistic.

I created eazyBI views of previous Program Increments and
shared the findings with the Product Owner. I also worked
with the Tech Lead on a Fibonacci reference table to make
estimation discussions clearer.

**What changed:** The team started considering historical
delivery alongside estimates.

### Reducing Waiting Time

Time-in-status data showed that work items were often
waiting for desk-checks and sign-off.

I discussed the bottlenecks with the team, suggested
a first-in, first-out approach for reviews and encouraged
more accurate Jira status updates.

**What changed:** We introduced dedicated review and
sign-off slots twice a week. We didn't separately measure
the reduction in waiting time.

### Shortening Feedback Loops

Some work items remained open for a long time while we
waited for feedback from other teams.

I investigated cycle-time outliers with the Product Owner
and helped split larger changes into smaller work items,
including separate testing and production activities.

**What changed:** We agreed on a typical one-to-two-day
feedback window, with later issues tracked through
support tickets.

</div>

## Monte Carlo Forecasting — Independent Exercise

During the project, I worked with throughput and
percentiles, but I did not implement Monte Carlo
forecasting.

I later explored this technique independently using
synthetic data for a fictional platform team,
**Team Aqueduct**.

The goal was to understand how a BA or PO could
communicate delivery uncertainty and compare
planning options rather than relying on a single estimate.

### How Many? — One PI

**Question:** How many work items could be completed
within a six-sprint Program Increment?

In my saved simulation, completing at least **50 items**
occurred in **87.5% of runs**, compared with **51.4%**
for at least 54 items.

This provides different scope options to discuss
rather than presenting one delivery estimate.

<figure class="case-artifact monte-carlo-figure">
  <img
    src="{{ '/assets/images/monte-carlo/how-many.png' | relative_url }}"
    alt="Histogram of 1,000 simulated PIs, with completed work items most frequently between 52 and 56 and fewer outcomes at either extreme."
    width="850"
    height="500">

  <figcaption>
    Distribution of completed work items across 1,000
    simulations using synthetic throughput data.
  </figcaption>
</figure>

### When? — A Backlog of 60 Items

**Question:** How many sprints might be needed to
complete a backlog of 60 items?

In the recorded example, completing the backlog by
Sprint 7 had an **85.1% simulated probability**,
compared with **99.9% by Sprint 8**.

These figures may change when the simulation is recalculated.

This illustrates how a PO could compare an earlier
target with a more conservative delivery window.

<figure class="case-artifact monte-carlo-figure">
  <img
    src="{{ '/assets/images/monte-carlo/when.png' | relative_url }}"
    alt="Line chart of simulated completion probability for a 60-item backlog, rising from 2.9% at Sprint 6 to 85.1% at Sprint 7 and 99.9% at Sprint 8."
    width="850"
    height="500">

  <figcaption>
    Simulated probability of completing a 60-item
    backlog by successive sprints.
  </figcaption>
</figure>

### How I'd Apply This in Planning

I would use these forecasts in PI planning and roadmap
discussions to compare scope and delivery-date options,
explain assumptions and communicate uncertainty.

As team capacity, work mix and dependencies change,
I would revisit the forecasts and compare predictions
against actual delivery outcomes.

<details class="case-disclosure" markdown="1">
<summary>Methodology, detailed results and limitations</summary>

### Methodology

Monte Carlo forecasting repeatedly samples historical
throughput to simulate a range of possible delivery outcomes.

For this exercise, I used synthetic data covering
**four PIs**, each with **six two-week
sprints**. Sprints 1–5 represent normal development, while
Sprint 6 includes one week of carryover work and one
innovation week.

To account for that difference, I sampled from two pools:
**20 regular-sprint observations** and **four Sprint 6
observations**, running **1,000 simulations**.

### How Many? — Detailed Results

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

### When? — Detailed Results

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

### Supporting Analysis

The workbook contains the synthetic dataset, flow-metric
calculations, visualisations and Monte Carlo simulations.

* [Explore the analysis in Google Sheets](https://docs.google.com/spreadsheets/d/1PH6bDGx60KW_-77tscZUf3W54xKOBAM4CkPxAl1xB3I/edit?usp=sharing)
* [View the Excel workbook on GitHub](https://github.com/Jenbn/technical-ba-platform-portfolio/blob/main/03-flow-metrics-forecasting/data/team_aqueduct_metrics.xlsx)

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

## Reflections & Lessons Learned

One thing I really enjoyed about working with flow metrics was discovering what was happening behind the numbers. A work item taking longer than expected didn't always mean the work itself was difficult. Sometimes it was waiting for a review, feedback or another team. Looking at the data helped me ask better questions, understand those situations and work with the team on practical changes. Seeing sprint spillover decrease was encouraging, even though it was a team effort and not something I could attribute to one change.

Exploring Monte Carlo forecasting afterwards made me think differently about planning, too. Rather than trying to predict exactly when something will be finished, I became more interested in showing the uncertainty behind our estimates and discussing the options available. That's what I enjoy about working with metrics: not producing charts for the sake of it, but using what we learn to make life a little easier for the team.
