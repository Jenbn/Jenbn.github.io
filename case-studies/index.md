---
layout: default
title: Case Studies
permalink: /case-studies/
---

# Case Studies

A collection of practical experiences from working in software development, exploring user research, product discovery, agile delivery, developer experience and data-informed decisions.

Each case study describes the challenges, my contributions and what I learned along the way.

<div class="cards">
  {% assign cases = site.case_studies | sort: "order" %}
  {% for case in cases %}
    {% assign card_id = "case-" | append: forloop.index %}
    {% include collection-card.html
       item=case
       id=card_id %}
  {% endfor %}
</div>
