---
layout: article
title: "Your Developers Are Users Too: What I Learned as a BA in a Platform Team"
summary: "Reflections on product thinking, self-service and developer experience from both sides of an internal platform."
topic: "Platform as a Product"
date: 2026-11-27
permalink: /ideas-and-insights/platform-as-a-product/
---


# Your Developers Are Users Too: What I Learned as a BA in a Platform Team

<p class="article-intro">
  Before joining a Platform Team, I mostly saw it as
  the place developers went when something wasn't
  working. Becoming its Business Analyst changed
  how I looked at our work — and at the developers
  who relied on our services every day.
</p>

## On this page
{: .no_toc .toc-inline-title }

* Table of contents
{:toc}

## From Reactive Support to Product Thinking

Before joining the Platform Team as a Business Analyst, I'd worked as a Quality Analyst in a stream-aligned team within the same project. I'd also spent some time shadowing the Platform Team during my onboarding.

Back then, I understood the team mainly through its support work. Developers raised issues, and the platform engineers helped resolve them. I knew the team provided shared infrastructure and technical capabilities, but I hadn't really thought about what a platform roadmap could look like.

That changed when I joined the team.

Our Delivery Lead and Product Owner had a strong product mindset, and I learned a lot from working with them. I also started exploring resources such as [*Team Topologies*](https://teamtopologies.com/book), [Gregor Hohpe's *Platform Strategy*](https://architectelevator.com/book/platformstrategy/) and [Teresa Torres's Product Talk](https://www.producttalk.org/).

I began to understand that a platform team could do much more than react to support requests. It could have a roadmap, explore user needs and proactively improve services that other teams depended on.

**My biggest shift was realising that the platform wasn't just infrastructure. It was also a product, with users whose needs deserved to be understood.**

## Understanding Developers as Users

One of the things I appreciated most about working in an internal platform team was how close we were to our users.

<blockquote class="article-pullquote">
  <p>Our users were just a click away.</p>
</blockquote>

I could open a colleague's calendar and arrange a conversation about how they worked, what frustrated them or what could make their daily tasks easier.

For the migration from HashiCorp Vault to AWS Secrets Manager, I interviewed different stakeholder groups to understand their workflows, pain points and expectations. I also spoke with frequent users of our temporary production database-access capability after its release to learn about their experiences.

But not every conversation needed to be a formal interview. During PI Planning and other team events, I often asked colleagues about their experience with our services. I also encouraged feedback through Slack and paid attention to recurring support questions.

This was something I connected with in [Teresa Torres's work on continuous discovery](https://www.producttalk.org/glossary-discovery-continuous-discovery/): **understanding users doesn't have to be a one-off activity. It can become part of how a team works every day.**

## Self-Service Is More Than Automation

Before joining the Platform Team, I hadn't fully appreciated how much difference self-service could make to development teams.

Our platform offered workflows that allowed developers to perform activities such as provisioning databases without raising a support ticket and waiting for someone else to complete the request. This reduced the need for manual handovers and gave teams more independence.

But we still received support requests for activities that could already be completed through existing workflows. Sometimes, the problem wasn't a missing feature. People simply didn't know what was available or where to find the instructions.

I helped address this by reorganising Confluence documentation, separating internal procedures from user-facing guidance and updating FAQs to make information easier to find. I also co-facilitated a project-wide technical huddle where we explained what colleagues could check before opening a support ticket, including FAQs, the shared responsibility model and good practices for requesting support.

It taught me that developer experience isn't only about technology and automation. Documentation, discoverability, communication and clear processes matter just as much. **After all, a capability isn't truly self-service if people don't know it exists or can't figure out how to use it.**

## Balancing Support and Autonomy

At first, I thought that if our goal was to help development teams, we should try to provide whatever they needed. But I gradually understood that supporting teams doesn't mean taking ownership of every technology or solution they request.

Sometimes, a team might need something outside the platform's standard offerings. Rather than adopting and maintaining another technology, the Platform Team could provide the foundations, such as access to AWS capabilities or a supported base image that developers could extend themselves.

I also saw how important clear responsibilities were. We regularly received support requests for issues that belonged to stream-aligned teams, particularly their own CI/CD pipelines. Often, the challenge wasn't technical. People simply weren't sure what the Platform Team was responsible for and what they could manage independently.

This made me realise that **clear boundaries aren't about refusing to help. They're about giving teams the tools, guidance and freedom to take ownership of their work.**

I found a similar perspective in [Gregor Hohpe's *Platform Strategy*](https://architectelevator.com/book/platformstrategy/), which explores the balance between standardisation and flexibility.

## The Challenge of Working Across Teams

Our Platform Team supported 14 stream-aligned teams, each with its own priorities, deadlines and dependencies.

One thing I hadn't fully appreciated was how challenging it could be to introduce a change that affected so many teams.

Retiring a technology, for example, wasn't simply a matter of deciding to stop supporting it. We first needed to understand who was using it, what they depended on and what it would take to move to an alternative.

That meant coordinating with teams that were also busy delivering their own products. Even when the technical solution was clear, helping everyone prepare for the change could be the harder part.

It also changed how I thought about our backlog. Our priorities couldn't exist in isolation. We had to consider the needs, dependencies and capacity of the teams relying on our platform.

I explored some of these challenges in my [case study on researching user needs for a secrets-management migration]({{ '/case-studies/vault-migration/' | relative_url }}).

## Why Platform Teams Still Interest Me

Working in a Platform Team changed how I think about building products and supporting the people who use them.

What I enjoyed most was the combination of technical complexity and human challenges. I could learn about the technology behind our services while also talking to people, understanding their problems and helping the team decide what to improve.

I like asking questions, connecting different perspectives and finding ways to make other people's work easier. That's what continues to draw me to product thinking, particularly in platform teams.

**Behind every pipeline, workflow or shared service, there are people trying to get something done.**