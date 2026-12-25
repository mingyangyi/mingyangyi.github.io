---
layout: academic
title: Academic Homepage
permalink: /
excerpt: "Mingyang Yi, Associate Professor at Renmin University of China. Research on reinforcement learning for language models, optimization, generalization, and generative models."
redirect_from:
  - /about/
  - /about.html
---

<section id="about" aria-label="About me">
  <div class="intro">
    <h1>About Me</h1>
    <p>I am an Associate Professor in the <a href="https://info.ruc.edu.cn/">School of Information</a> at <a href="https://www.ruc.edu.cn/">Renmin University of China</a>. I also advise students at Zhongguancun Academy. I study how large language models learn to reason and use tools, and why machine learning algorithms generalize to new data.</p>
    <p>Before joining Renmin in 2024, I worked at Huawei’s Noah’s Ark Lab. I received my Ph.D. in Probability Theory and Mathematical Statistics from the Chinese Academy of Sciences in 2022, advised by Prof. <a href="http://homepage.amss.ac.cn/research/homePage/8eb59241e2e74d828fb84eec0efadba5/myHomePage.html">Zhi-Ming Ma</a>.</p>
  </div>
  <div class="panel research">
    <h2><svg aria-hidden="true"><use href="#i-research"/></svg>Research Interests</h2>
    <div class="topics">
      <a href="#agentic-rl">
        <svg aria-hidden="true"><use href="#fig-agent"/></svg>
        <div><h3>Reinforcement Learning for LLMs</h3><p>Reasoning, tool use, and alignment</p></div>
      </a>
      <a href="#wasserstein">
        <svg aria-hidden="true"><use href="#fig-optimization"/></svg>
        <div><h3>Optimization Theory</h3><p>Stochastic optimization and sampling</p></div>
      </a>
      <a href="#correlation-shift">
        <svg aria-hidden="true"><use href="#fig-generalization"/></svg>
        <div><h3>Statistical Learning</h3><p>Generalization under distribution shift</p></div>
      </a>
      <a href="#text-to-image">
        <svg aria-hidden="true"><use href="#fig-diffusion"/></svg>
        <div><h3>Generative Models</h3><p>Diffusion models and image generation</p></div>
      </a>
    </div>
    <div class="recruit">
      <h2><svg aria-hidden="true"><use href="#i-people"/></svg>Join My Group</h2>
      <p>I welcome applications from prospective <strong>master’s students, Ph.D. students, and research interns</strong> with a strong background in mathematics and machine learning. If you are interested, please <a href="mailto:{{ site.author.email }}">email me</a> about your research interests.</p>
    </div>
  </div>
</section>

<section class="panel" id="news">
  <h2><svg aria-hidden="true"><use href="#i-news"/></svg>News</h2>
  <ul class="news">
    <li><time datetime="2026-10">Oct 2026</time><span>Our papers on <a href="#htam">GPU operator optimization</a> and <a href="#agentic-rl">agentic reinforcement learning</a> appeared at <strong>EMNLP 2026</strong>. HTAM received a Best Paper nomination.</span></li>
    <li><time datetime="2026-08">Aug 2026</time><span>I was promoted to Associate Professor at Renmin University of China.</span></li>
    <li><time datetime="2026-07">Jul 2026</time><span>Our paper on <a href="#ets">training-free alignment</a> appeared at <strong>ICML 2026</strong>.</span></li>
    <li><time datetime="2025-12">Dec 2025</time><span>We published three papers at <strong>NeurIPS 2025</strong> on <a href="#wasserstein">stochastic optimization</a>, <a href="{{ '/publications/#tandem' | relative_url }}">data mixtures</a>, and <a href="{{ '/publications/#risk-bounds' | relative_url }}">generalization bounds</a>.</span></li>
  </ul>
</section>

<section class="panel" id="publications">
  <div class="section-top">
    <h2><svg aria-hidden="true"><use href="#i-book"/></svg>Selected Publications</h2>
    <a class="more" href="{{ '/publications/' | relative_url }}">Full Publication List <span aria-hidden="true">→</span></a>
  </div>
  {% include publication-list.html selected=true %}
  <a class="more end-link" href="{{ '/publications/' | relative_url }}">Full Publication List <span aria-hidden="true">→</span></a>
</section>

<section class="panel" id="education">
  <h2><svg aria-hidden="true"><use href="#i-scholar"/></svg>Education</h2>
  <dl class="timeline">
    <div><dt>Sep 2017 – Jun 2022</dt><dd><strong>Ph.D. in Probability Theory and Mathematical Statistics</strong><br>Academy of Mathematics and Systems Science, Chinese Academy of Sciences<br>Advised by Prof. Zhi-Ming Ma</dd></div>
    <div><dt>Sep 2013 – Jun 2017</dt><dd><strong>B.S. in Mathematics and Applied Mathematics</strong><br>School of Mathematics and Statistics, Central China Normal University</dd></div>
  </dl>
</section>

<section class="panel" id="industry">
  <h2><svg aria-hidden="true"><use href="#i-people"/></svg>Industry Partners</h2>
  <ul class="partners">
    <li><a href="https://www.tencent.com/en-us/">Tencent</a></li>
    <li><a href="https://www.huawei.com/en/">Huawei</a></li>
    <li><a href="https://www.bytedance.com/en/">ByteDance</a></li>
    <li><a href="https://corporate.jd.com/">JD.com</a></li>
    <li><a href="https://www.citics.com/">CITIC Securities</a></li>
    <li><a href="https://ir.ke.com/">Beike</a></li>
  </ul>
</section>

<section class="panel" id="experience">
  <h2><svg aria-hidden="true"><use href="#i-work"/></svg>Research Experience</h2>
  <dl class="timeline">
    <div><dt>Aug 2026 – Present</dt><dd><strong>Associate Professor</strong><br>School of Information, Renmin University of China</dd></div>
    <div><dt>Oct 2024 – Jul 2026</dt><dd><strong>Assistant Professor</strong><br>School of Information, Renmin University of China</dd></div>
    <div><dt>Jul 2022 – Oct 2024</dt><dd><strong>Senior Researcher</strong><br>AI Theory Group, Huawei Noah’s Ark Lab</dd></div>
    <div><dt>Jan 2021 – May 2022</dt><dd><strong>Research Intern</strong><br>AI Theory Group, Huawei Noah’s Ark Lab<br>Mentored by <a href="https://cse.hkust.edu.hk/admin/people/faculty/profile/zhengl">Zhenguo Li</a></dd></div>
    <div><dt>Feb 2020 – Jan 2021</dt><dd><strong>Research Intern</strong><br>Speech and Language Processing Group, Huawei Noah’s Ark Lab<br>Mentored by <a href="https://houlu369.github.io/">Lu Hou</a></dd></div>
    <div><dt>Sep 2019 – Jan 2020</dt><dd><strong>Research Intern</strong><br>Machine Learning Theory Group, Microsoft Research Asia<br>Mentored by <a href="https://weichen-cas.github.io/">Wei Chen</a></dd></div>
  </dl>
</section>

<section class="panel" id="honors">
  <h2><svg aria-hidden="true"><use href="#i-award"/></svg>Honors and Awards</h2>
  <ul class="honors">
    <li><time>2024</time>Wu Yuzhang Young Talents Program, Renmin University of China</li>
    <li><time>2023</time>Outstanding Doctoral Dissertation Award, Chinese Academy of Sciences</li>
    <li><time>2022</time>Zhu Li Yuehua Scholarship, Chinese Academy of Sciences</li>
    <li><time>2021</time>National Scholarship for Graduate Students</li>
    <li><time>2021</time>Outstanding Intern Award, Huawei Noah’s Ark Lab</li>
    <li><time>2019</time>Presidential Scholarship, Academy of Mathematics and Systems Science</li>
  </ul>
</section>

<section class="panel" id="service">
  <h2><svg aria-hidden="true"><use href="#i-review"/></svg>Academic Service</h2>
  <p><strong>Conference reviewer</strong> · ICML, ICLR, NeurIPS, AISTATS, UAI, CVPR</p>
  <p><strong>Journal reviewer</strong> · International Journal of Computer Vision (IJCV) and IEEE Transactions on Neural Networks and Learning Systems (TNNLS)</p>
</section>
