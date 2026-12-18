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

Our Platform Team regularly carried unfinished work into
the next sprint. Planning relied heavily on estimates,
while waiting times, reviews and external dependencies
made delivery harder to predict.

I used flow metrics to identify bottlenecks and support
more informed planning and workflow decisions.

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

<figure class="case-artifact">
  <img
    src="{{ '/assets/images/monte-carlo/how-many.png' | relative_url }}"
    alt="Histogram of 1,000 simulated PIs, with completed work items most frequently between 52 and 56 and fewer outcomes at either extreme."
    width="850"
    height="500">

  <figcaption>
    <strong>How Many? — One PI.</strong>
    Distribution of completed items across 1,000
    simulated six-sprint PIs using synthetic throughput.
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

<figure class="case-artifact">
  <img
    src="{{ '/assets/images/monte-carlo/when.png' | relative_url }}"
    alt="Line chart of simulated completion probability for a 60-item backlog, rising from 2.9% at Sprint 6 to 85.1% at Sprint 7 and 99.9% at Sprint 8."
    width="850"
    height="500">

  <figcaption>
    <strong>When? — 60-Item Backlog.</strong>
    Cumulative simulated probability of completing
    60 items across successive sprints.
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

Monte Carlo forecasting repeatedly samples **historical throughput** to simulate a range of future delivery outcomes. It helps answer two different planning questions:

* **How Many?** How much work could be completed within a fixed timebox?
* **When?** How many sprints might be needed to finish a fixed backlog?

My synthetic workbook contains **four PIs of six two-week sprints**. Sprints **1–5** represent normal development; Sprint **6** includes one week of carryover work and one innovation week. To reflect that difference, I sampled from two pools: **20 regular sprints** and **four Sprint 6 observations**, across **1,000 simulations**.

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

What I found most interesting was how much the numbers could tell us once we started asking the right questions.

A work item taking longer than expected didn't necessarily mean the work was difficult. Sometimes it was simply waiting for a review, feedback or another team. Looking at the data helped me understand those situations better and have more useful conversations with the team.

Seeing sprint spillover decrease was encouraging, although I know that wasn't the result of one change or one person's work.

Exploring Monte Carlo forecasting afterwards made me curious about another side of planning: how to be more open about uncertainty instead of treating estimates as promises.

**My biggest takeaway?** I don't need metrics to tell the team what to do. I want to use them to ask better questions and help us figure out what to improve together.
