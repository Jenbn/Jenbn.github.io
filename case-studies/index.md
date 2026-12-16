---
layout: default
title: Case Studies
permalink: /case-studies/
---

# Case Studies

I'm a Technical Business Analyst who enjoys connecting user needs,
technical challenges and product decisions.

These case studies show how I've used user research, data analysis
and collaboration to help platform teams make better decisions.

Each case study highlights my contribution, the outcomes and
supporting examples of my work.

<div class="cards">
  {% assign cases = site.case_studies | sort: "order" %}
  {% for case in cases %}
    {% assign card_id = "case-" | append: forloop.index %}
    {% include collection-card.html
       item=case
       id=card_id %}
  {% endfor %}
</div>
