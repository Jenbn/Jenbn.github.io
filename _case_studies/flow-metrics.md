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

{% comment %}
My interest in delivery forecasting didn't stop with
this project. Afterwards, I explored Monte Carlo
simulations independently using synthetic data.

I share what I learned in
[my Monte Carlo forecasting insight]({{ '/ideas-and-insights/monte-carlo-forecasting/' | relative_url }}).
{% endcomment %}

## Reflections & Lessons Learned

One thing I really enjoyed about working with flow metrics was discovering what was happening behind the numbers. A work item taking longer than expected didn't always mean the work itself was difficult. Sometimes it was waiting for a review, feedback or another team. Looking at the data helped me ask better questions, understand those situations and work with the team on practical changes.

Seeing sprint spillover decrease was encouraging, even though it was a team effort and not something I could attribute to one change. What I took away from this experience was that metrics are most useful when they help us understand what's happening and figure out together what we can improve.