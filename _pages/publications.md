---
layout: academic
title: Full Publication List
permalink: /publications/
excerpt: "Conference papers, journal articles, and preprints by Mingyang Yi and collaborators."
---

<section class="panel archive" id="publications">
  <a class="more" href="{{ '/#publications' | relative_url }}">← Selected Publications</a>
  <h1>Full Publication List</h1>
  <div class="filters" hidden>
    <label class="query"><svg aria-hidden="true"><use href="#i-search"/></svg><input type="search" id="search" placeholder="Search by title, author, or venue" aria-label="Search by title, author, or venue"></label>
    <select id="year" aria-label="Filter by year">
      <option value="">All years</option>
      {% assign years = site.data.publications | map: 'year' | uniq | sort | reverse %}
      {% for year in years %}<option>{{ year }}</option>{% endfor %}
    </select>
    <button type="button" id="reset">Reset</button>
  </div>
  <p id="results" role="status" aria-live="polite"></p>
  {% include publication-list.html selected=false %}
</section>
