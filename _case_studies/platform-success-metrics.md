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

Our Platform Team provided services that development
teams relied on every day, from CI/CD and cloud
infrastructure to access management and support.

But how could we tell whether those services were
actually making developers' work easier?

I started looking beyond delivery metrics, using
support requests, self-service usage and conversations
with developers to better understand their experience.

<dl class="case-facts">
  <div class="case-fact">
    <dt>Temporary DB access requests / month</dt>
    <dd>~400</dd>
  </div>
  <div class="case-fact">
    <dt>Sources of insight</dt>
    <dd>3</dd>
  </div>
</dl>

*The access-request figure comes from one month during
a go-live period, using an existing team dashboard.*

<dl class="case-overview">
  <div>
    <dt>The challenge</dt>
    <dd>
      Understand whether our platform services
      were meeting developers' needs.
    </dd>
  </div>

  <div>
    <dt>My contribution</dt>
    <dd>
      Analysed support and usage patterns,
      interviewed developers and helped turn
      findings into improvements and product decisions.
    </dd>
  </div>

  <div>
    <dt>The result</dt>
    <dd>
      Findings informed documentation updates,
      clearer communication and platform priorities.
    </dd>
  </div>
</dl>

## From Signals to Platform Improvements

I looked at three sources of information:
support-ticket patterns, self-service usage and
conversations with developers.

Each showed something different about how people
experienced our platform.

<div class="delivery-improvements" markdown="1">

### Support Tickets — Identifying Recurring Friction

Some support requests suggested that developers didn't
know about existing self-service capabilities or weren't
sure which team was responsible for what.

I created an eazyBI report to analyse support-ticket
categories across sprints and PIs.
Based on recurring questions, I updated FAQs,
reorganised Confluence documentation and co-presented
a project-wide technical huddle about platform
responsibilities and support channels.

**What changed:** We made documentation and guidance
easier to find. I observed changes in support behaviour,
but didn't establish a measured reduction in tickets.

### Self-Service Usage — Understanding Demand

Our Platform Team had previously handled temporary
production database access manually. I reviewed an
existing dashboard to understand how teams were using
the self-service capability that replaced that process.

The dashboard showed substantial demand during a
production go-live period.

However, usage alone couldn't tell us how much time
the capability saved or whether developers were satisfied.

### Developer Feedback — Looking Beyond Usage

To understand the experience behind the usage numbers,
I interviewed frequent users about usability,
documentation and possible improvements.

Feedback was generally positive, but one Product Owner
requested support for analytical JOIN queries across
databases. That went beyond the capability's intended
purpose of temporary troubleshooting access.

I shared the request with the Platform Owners, Product
Owner and Tech Lead. During our discussion, we found
limited evidence of broader demand: the interviewee
was the only PO who had expressed this need, and our
Product Owner hadn't seen much interest from other POs.

**What we decided:** Together, we agreed not to expand
the feature's scope at that point, while leaving room
to reconsider if more demand emerged.

</div>

## Other Signs of Platform Success

Usage and feedback weren't the only things that mattered.
Reliable services and clear onboarding also made a
difference to the developer experience.

<div class="delivery-improvements" markdown="1">

### Maintaining Service Reliability

Our Platform Team completed a cluster migration with
**no observed downtime**.

The team tested the migration approach beforehand,
migrated non-production environments first and used
monitoring and automated functional tests. We also
worked with QAs, Tech Leads and Architects to understand
application dependencies and coordinate the migration.

This was a shared team achievement, not a reliability
metric I personally introduced.

### Making Onboarding Easier

I adapted onboarding information for Product Owners
working in stream-aligned teams.

The material explained what our Platform Team was
responsible for, how other teams could work with us
and where to find guidance or request support.

The feedback I received was positive, although I
didn't formally measure onboarding effectiveness.

### A Lesson About Data Quality

I also wanted to measure how long support requests
took to resolve, but Jira statuses weren't always
updated consistently. That made the data unreliable
for calculating support lead time.

I encouraged the team to make more consistent status updates and
facilitated a support-process huddle to discuss
improvements.

It reminded me that **before measuring something,
we need to trust the data behind it.**

</div>

## Reflections & Lessons Learned

One thing I really enjoyed about working in a Platform Team was getting to understand the people using our services. It was easy to focus on what we had delivered, but I became more curious about what happened afterwards. Did developers know a feature existed? Could they use it without asking for help? And was it actually solving their problem?

Looking at support tickets and usage data gave me part of the picture, but talking to developers often revealed things the numbers couldn't. The discussion about extending the database-access capability was a good example. A request could be perfectly valid for one person without necessarily being something we needed to build for everyone.

I couldn't measure a direct improvement in developer satisfaction or productivity, but I could see how these conversations helped us improve documentation, clarify responsibilities and make decisions about what to prioritise.

This experience made me even more interested in **Platform as a Product**. Developers are users too, and I enjoy finding out what makes their work easier, where they struggle and how we can improve their experience together.