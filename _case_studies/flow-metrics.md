---
layout: article
title: "From Flow Metrics to Better Planning"
summary: "Using delivery metrics to understand bottlenecks, improve planning conversations and explore Monte Carlo forecasting with synthetic data."
topic: "Delivery Metrics · Forecasting"
permalink: /case-studies/flow-metrics/
order: 2
---


# From Flow Metrics to Better Planning

*Technical Business Analysis · Platform Teams · Delivery Predictability · Retrospective Forecasting*

## On this page
{: .no_toc .toc-inline-title }

* Table of contents
{:toc}

## About This Case Study

*How can teams make more realistic delivery commitments without relying solely on estimates?*

This case study explores how I used flow metrics to identify delivery patterns, investigate bottlenecks and support more informed planning discussions.

Through eazyBI analysis and collaboration with the Product Owner, Tech Lead and the Platform team, we introduced changes to sprint planning, review workflows and work-item slicing.

I later extended this experience through a retrospective Monte Carlo forecasting exercise using synthetic data in Google Sheets. The simulations were created for learning purposes and were not used during the original project.

All fictional data and simulations are clearly distinguished from the professional experiences described here.

### Explore The Analysis

The supporting workbook models a fictional team, **Team Aqueduct**, using synthetic data—not historical records from my employer. It contains the metric calculations, charts and forecasting simulations.

* **[Download the Excel workbook](https://github.com/Jenbn/technical-ba-platform-portfolio/blob/main/03-flow-metrics-forecasting/data/team_aqueduct_metrics.xlsx)** — Data, calculations and visualisations.
* **[Read the dataset README](https://github.com/Jenbn/technical-ba-platform-portfolio/blob/main/03-flow-metrics-forecasting/README.md)** — Modelling context, AI assistance and limitations.
* **[Explore the Analysis in Google Sheets](https://docs.google.com/spreadsheets/d/1PH6bDGx60KW_-77tscZUf3xKOBAM4CkPxAl1xB3I/edit?usp=sharing)** - View the metrics, charts and Monte Carlo simulations.

## Flow Metrics at a Glance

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

*The charts and detailed breakdowns are in the workbook tabs `Sprint_Delivery`, `Throughput`, `Time_In_Status`, `Time_Per_Work_Item` and `Cycle_Time`, along with their comparison tabs.*

## From insights to improvements

### 1. Improving sprint planning

**Metrics:** Throughput + sprint delivery

**The challenge.** We were regularly carrying approximately **five items into the next sprint**. Story points were expected in the project and had become a major reference for forecasting, even though estimates couldn't capture all the time spent waiting for reviews, feedback or other teams.

**What I did.** I built eazyBI views of throughput and sprint delivery across previous Program Increments (PIs), shared the historical completion patterns with our PO and used them as an additional reference in planning conversations. Inspired by the book, [*When Will It Be Done?* by Daniel S. Vacanti](https://leanpub.com/whenwillitbedone), I also facilitated knowledge sharing about the limits of story-point forecasting. I didn't suggest removing story points: with the Tech Lead, I helped define a **Fibonacci reference table**, including explanations and example stories, so points could remain useful for discussing relative complexity and uncertainty.

**What changed.** As we began using historical delivery alongside our other planning inputs, spillovers **fell from approximately five to two per sprint**. This was an observed team outcome, not proof that one specific intervention caused the reduction.

### 2. Reducing waiting time

**Metric:** Time in status

**The challenge.** Work items spent substantial time waiting for **QA desk-checks and sign-off**.

**What I did.** I brought the bottlenecks to the PO, Tech Lead and team. The team proposed dedicated desk-check and sign-off slots **twice a week**, and I suggested a **first-in, first-out (FIFO)** default for these queues, while allowing legitimate urgent exceptions. I also encouraged colleagues to update Jira statuses accurately so our workflow data reflected what was really happening.

**What changed.** We introduced clearer review practices and a more transparent approach to queues. I didn't separately quantify the resulting reduction in waiting time, so I wouldn't claim a measured improvement in this metric.

### 3. Shortening feedback loops

**Metric:** Cycle time

**The challenge.** The PO and I found work items with unusually long cycle times. A recurring pattern involved changes that needed validation by **stream-aligned teams**, such as a Java 11-to-17 transition across testing and production environments.

**What I did.** We discussed specific outliers with the team and decided to split testing-environment and production-environment changes into **separate work items**. We allowed a short feedback window—typically **one or two working days**—then directed later issues through support tickets rather than keeping the original story open indefinitely. We also worked on smaller, valuable stories and spikes with a time-box scope.

**What changed.** Work and external dependencies became easier to track, with shorter feedback loops as a guiding principle. The feedback window was a workflow agreement, **not** evidence that a production change was risk-free after two days.

## Monte Carlo forecasting — retrospective exercise

I had already worked with throughput and percentiles during the project, but **I hadn't implemented Monte Carlo forecasting**. I built the following examples later to learn how a BA or PO could communicate delivery uncertainty rather than presenting a single estimate as a promise.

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

![Monte Carlo How Many forecast: distribution of completed work items]({{ '/assets/images/monte-carlo/how-many.png' | relative_url}}){: .chart-image }
<p class="figure-caption">
    Figure 1 — Distribution of completed work items across 1,000 simulated PIs, using synthetic historical throughput.
</p>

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

![Monte Carlo When forecast: probability of completing the backlog by sprint]({{ '/assets/images/monte-carlo/when.png' | relative_url }}){: .chart-image }
<p class="figure-caption">
    Figure 2 — Estimated number of sprints required to complete a backlog of 60 work items, showing the cumulative probability of completion based on 1,000 Monte Carlo simulations.
</p>

### How I'd apply this in planning

I would use these forecasts as **conversation starters** in PI planning and roadmap discussions: compare a few scope and date options, make their assumptions explicit, and revisit the forecast as team capacity, work mix and dependencies change. I'd also compare forecasts against actual outcomes over time.

These results use a **small synthetic history**, particularly for Sprint 6. They assume broadly comparable future conditions and don't explicitly model new scope, dependencies or related delays. The *How Many?* figures above come from a saved snapshot; the live simulations can change when recalculated. **These are demonstrations of the method, not validated predictions for my former team.**

## Key takeaways

For me, the value of metrics isn't the chart itself. It's being able to **ask better questions, make bottlenecks visible and bring evidence into conversations** with the PO, Tech Lead and team.

The retrospective Monte Carlo exercise extended that learning: instead of treating a forecast as a single number, I learned to communicate **different possible outcomes, their estimated likelihoods and the assumptions behind them**.
