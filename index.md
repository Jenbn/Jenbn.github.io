---
layout: default
title: Home
portrait: /assets/images/my-portrait.webp
---

<section
  class="home-intro{% if page.portrait %} home-intro--with-portrait{% endif %}"
  aria-labelledby="home-title">

  <div class="home-intro-copy">
    <p class="eyebrow">
      Technical Business Analyst · Product Thinking
    </p>

    <h1 id="home-title">Hi, I'm Jeni.</h1>

    <p class="home-tagline">
      Curious by nature. Analytical by practice. A question-asker at heart.
    </p>

    <p class="home-lead">
      I'm a Technical Business Analyst with a background in
      Quality Analysis. I enjoy asking questions, making sense of
      complex problems and helping teams make informed
      product decisions.
    </p>

    <p>
      I'm particularly interested in product thinking,
      developer experience and accessibility.
      Outside work, I enjoy cooking, travelling,
      discovering new cultures and learning to sail.
    </p>

    <p>
      <a href="{{ '/about/' | relative_url }}">
        Learn more about my background and interests
      </a>
    </p>
  </div>

  {% if page.portrait %}
  <figure class="home-portrait">
    <img
      src="{{ page.portrait | relative_url }}"
      alt="Portrait of Jeni"
      width="480"
      height="480"
      loading="eager"
      decoding="async">
  </figure>
  {% endif %}

</section>

<section class="home-explore"
         aria-labelledby="explore-title">

  <h2 id="explore-title">Explore my work and ideas</h2>

  <div class="home-paths">

    <a class="home-path"
       href="{{ '/case-studies/' | relative_url }}"
       aria-labelledby="case-studies-title">

      <svg class="home-path-icon"
           viewBox="0 0 120 120"
           aria-hidden="true"
           focusable="false">

        <path d="M60 11 L108 98 H12 Z"/>
        <path d="M60 36 L88 88 H32 Z"/>
        <path d="M60 59 L72 81 H48 Z"/>
      </svg>

      <h3 id="case-studies-title">Case Studies</h3>

      <p>
        Explore the challenges I've worked on,
        from user research to delivery metrics
        and platform improvement.
      </p>

      <span class="home-path-action" aria-hidden="true">
        Explore case studies →
      </span>
    </a>

    <a class="home-path"
       href="{{ '/ideas-and-insights/' | relative_url }}"
       aria-labelledby="ideas-insights-title">

      <svg class="home-path-icon"
           viewBox="0 0 120 120"
           aria-hidden="true"
           focusable="false">

        <circle cx="60" cy="60" r="46"/>
        <circle cx="60" cy="60" r="31"/>
        <circle cx="60" cy="60" r="16"/>
        <circle class="icon-dot" cx="60" cy="60" r="5"/>
      </svg>

      <h3 id="ideas-insights-title">Ideas &amp; Insights</h3>

      <p>
        Read my reflections on platform teams,
        product thinking, developer experience
        and things I'm learning.
      </p>

      <span class="home-path-action" aria-hidden="true">
        Explore ideas and insights →
      </span>
    </a>
  </div>
</section>
