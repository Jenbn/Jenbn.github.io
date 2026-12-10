---
layout: default
title: Ideas & Insights
permalink: /ideas-and-insights/
---

# Ideas & Insights

A space to share reflections, lessons learned and things I'm curious about — from product thinking and developer experience to sailing and whatever I explore next.

<div class="cards">
  {% assign articles = site.insights | sort: "date" | reverse %}
  {% for article in articles %}
    {% assign card_id = "insight-" | append: forloop.index %}
    {% include collection-card.html
       item=article
       id=card_id
       show_date=true %}
  {% endfor %}
</div>
