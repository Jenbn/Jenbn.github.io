---
layout: article
title: "Your Developers Are Users Too: What I Learned as a BA in a Platform Team"
summary: "Reflections on product thinking, self-service and developer experience from both sides of an internal platform."
topic: "Platform as a Product"
date: 2026-11-27
permalink: /ideas-and-insights/platform-as-a-product/
---


# Your Developers Are Users Too: What I Learned as a BA in a Platform Team

*Reflections on product thinking, self-service and developer experience from both sides of an internal platform.*

<p class="article-intro">
  I used to think of platform teams mainly as the people
  you contacted when something went wrong. Working as a BA
  in one changed my perspective: I began to see the developers
  using our platform as users whose needs deserved just as
  much attention as those of any other product.
</p>

## On this page
{: .no_toc .toc-inline-title }

* Table of contents
{:toc}

## From Reactive Support to Product Thinking

Before becoming a Business Analyst in the Platform Team, I'd worked as a Quality Analyst in a stream-aligned team within the same project. I'd also spent some time shadowing the Platform Team during my onboarding.

Back then, my understanding of their work was mostly reactive. Teams raised issues in the support channel, and the Platform Team helped resolve them. I knew they provided shared infrastructure and technical capabilities, but I couldn't quite imagine what a platform roadmap would look like.

That changed when I joined the team as a BA.

My Delivery Lead and Product Owner had a strong product mindset, which influenced how I started looking at our platform. Through conversations with them and reading resources such as [*Team Topologies*](https://teamtopologies.com/book), [Gregor Hohpe's *Platform Strategy*](https://architectelevator.com/book/platformstrategy/) and [Teresa Torres Product Talk blog](https://www.producttalk.org/), I began to see our work differently.

A platform team could do more than respond to requests. It could have a roadmap, investigate user needs and proactively improve the capabilities that other teams depended on.

**That was my biggest shift: seeing the platform not just as infrastructure, but as a product with users whose needs deserved to be understood.**

## Understanding Developers as Users

One of the things I appreciated most about working in an internal platform team was how close we were to our users.

<blockquote class="article-pullquote">
  <p>"Our users were just a click away".</p>
</blockquote>

I could open a colleague's calendar and arrange a conversation about how they worked, what frustrated them or what could make their daily tasks easier.

For initiatives such as the migration from HashiCorp Vault to AWS Secrets Manager, I interviewed different stakeholder groups to understand their workflows, pain points and expectations.

I also interviewed frequent users of our temporary production database-access capability after its release to better understand their experience.

But discovery didn't always require formal interviews. During PI Planning and other team events, I asked colleagues about their experiences with our services. I also encouraged feedback through Slack and reminded teammates to pay attention to recurring questions and frustrations.

User discovery didn't have to happen only through scheduled interviews. Everyday conversations, recurring support questions and spontaneous feedback could be just as valuable.

This connected with what I was learning from [Teresa Torres's work on continuous discovery](https://www.producttalk.org/glossary-discovery-continuous-discovery/): making conversations with users a regular part of product development.

## Self-Service Is More Than Automation

Before joining the Platform Team, I hadn't fully appreciated the value of self-service in software delivery.

Our platform provided workflows that allowed development teams to perform activities such as provisioning databases without raising a support ticket and waiting for someone else to complete the request. That meant fewer handovers and less dependency on the Platform Team for routine tasks.

We sometimes received support requests for activities that could already be completed through existing workflows. To help address this, I reorganised Confluence documentation, separated internal procedures from user-facing guidance, updated FAQs and made frequently needed information easier to find.

For me, developer experience goes beyond technology and automation. Documentation, discoverability and clear processes are just as important. After all, **a capability isn't truly self-service if people don't know it exists or can't figure out how to use it**.

## Why a Platform Shouldn't Support Everything

Helping developers doesn't mean taking ownership of every technology or solution they request.

At first, this seemed counterintuitive to me. If our goal was to help teams, shouldn't we provide what they needed?

But there's a difference between meeting a need and implementing every requested solution.

For example, one team might need a technology that isn't part of the platform's standard offerings. Rather than automatically adopting and maintaining it, the Platform Team could provide the necessary foundations, such as access to AWS capabilities or a supported base image that teams could extend.

This balance between standardisation and flexibility is also explored in [Gregor Hohpe's *Platform Strategy*](https://architectelevator.com/book/platformstrategy/).

### Making Responsibilities Clear

We regularly received questions and support requests about issues that belonged to stream-aligned teams, particularly their own CI/CD pipelines.

Often, the challenge wasn't technical. People simply weren't aware of the shared responsibility model or didn't know where to find the relevant guidance. I helped improve the visibility of that model through documentation, FAQs and conversations with colleagues.

I began to see that **clear responsibilities aren't just about defining boundaries. They're also about enabling autonomy.**

When teams know what they can manage themselves, what the platform provides and when to ask for help, they can make decisions more independently.

## The Challenge of Working Across Teams

Our platform supported 14 stream-aligned teams, each with its own priorities, deadlines and dependencies.

I hadn't fully appreciated how difficult it could be to introduce a change affecting so many different teams.

Retiring a technology, for example, wasn't simply a matter of deciding to stop supporting it. We first needed to understand who was using it, what they depended on and what would be required to move to an alternative. That involved communication, coordination and conversations with teams that were also busy delivering their own products.

Even when the technical solution was clear, helping everyone prepare for a change could be the more challenging part.

This also changed how I viewed our backlog. Our priorities couldn't exist in isolation; they had to account for the needs and capacity of the teams depending on our services.

I explore an example of this in my [case study on researching user needs for a secrets-management migration]({{ '/case-studies/vault-migration/' | relative_url }}).

## Why Platform Teams Still Interest Me

Working in a platform team changed how I think about building products and supporting the people who use them.

What I find most rewarding is the opportunity to make other people's work easier.

I enjoy the combination of technical complexity and human challenges: understanding needs, questioning assumptions, connecting different perspectives and helping teams make thoughtful decisions.

For me, that's what makes the idea of Platform as a Product so interesting.

**Behind every pipeline, workflow or shared service, there are people trying to get something done.**
