---
layout: academic
title: Academic Homepage
permalink: /
excerpt: "Mingyang Yi, Associate Professor at Renmin University of China. Research on LLM post-training, self-evolving AI systems, and generalization and optimization theory."
redirect_from:
  - /about/
  - /about.html
---

<section id="about" aria-label="About me">
  <div class="intro">
    <h1>About Me</h1>
    <p>I am an Associate Professor in the <a href="https://info.ruc.edu.cn/">School of Information</a> at <a href="https://www.ruc.edu.cn/">Renmin University of China</a> and a part-time graduate advisor at <a href="https://www.bza.edu.cn/">Beijing Zhongguancun Academy</a>.</p>
    <p>I study the <strong>methods and mechanisms of large language model (LLM) post-training</strong>, develop <strong>theory and algorithms for self-evolving AI systems</strong>, and investigate the <strong>theoretical foundations of generalization and optimization in machine learning</strong>.</p>
    <p>I received my Ph.D. in Probability Theory and Mathematical Statistics from the Academy of Mathematics and Systems Science, Chinese Academy of Sciences, in 2022, advised by Prof. <a href="http://homepage.amss.ac.cn/research/homePage/8eb59241e2e74d828fb84eec0efadba5/myHomePage.html">Zhi-Ming Ma</a>. Before joining Renmin, I was a senior researcher at Huawei’s Noah’s Ark Lab and a research intern at Microsoft Research Asia.</p>
  </div>
  <div class="panel research">
    <h2><svg aria-hidden="true"><use href="#i-research"/></svg>Research Interests</h2>
    <div class="topics">
      <a href="#off-policy">
        <svg aria-hidden="true"><use href="#fig-agent"/></svg>
        <div><h3>LLM Post-Training</h3><p>I develop scalable, interpretable, and efficient approaches to LLM post-training. My work spans data curation and processing, algorithm design, and the development of training systems.</p></div>
      </a>
      <a href="#htam">
        <svg aria-hidden="true"><use href="#fig-evolution"/></svg>
        <div><h3>Self-Evolving AI Systems</h3><p>I build efficient, interpretable AI systems that evolve without human intervention. I study the theoretical foundations of self-evolution, including when and why these systems keep improving.</p></div>
      </a>
      <a href="#excess-risk">
        <svg aria-hidden="true"><use href="#fig-generalization"/></svg>
        <div><h3>Statistical Learning Theory</h3><p>I study generalization in classical machine learning and large-scale foundation models. My work covers bounds on out-of-sample generalization error and concentration inequalities.</p></div>
      </a>
      <a href="{{ '/publications/#wasserstein' | relative_url }}">
        <svg aria-hidden="true"><use href="#fig-optimization"/></svg>
        <div><h3>Optimization and Sampling Theory</h3><p>I design efficient optimization algorithms for AI. I also study the theory of sampling by treating it as an optimization problem over the space of probability measures.</p></div>
      </a>
    </div>
  </div>
</section>

{% include recruitment.html %}

<section class="panel" id="news">
  <h2><svg aria-hidden="true"><use href="#i-news"/></svg>News</h2>
  <ul class="news">
    <li><time datetime="2026-12"><svg aria-hidden="true"><use href="#i-book"/></svg>Dec 2026</time><span>Three papers were accepted at <strong>ICLR 2027</strong> on <a href="#off-policy">selective importance sampling</a>, <a href="{{ '/publications/#rlvr-optimum' | relative_url }}">the RLVR optimality gap</a>, and <a href="{{ '/publications/#rlvr-diversity' | relative_url }}">semantic diversity in RLVR</a>.</span></li>
    <li><time datetime="2026-12"><svg aria-hidden="true"><use href="#i-news"/></svg>Dec 2026</time><span>I was invited to give a talk at the <strong>Institute of Mathematics, Chinese Academy of Sciences</strong>.</span></li>
    <li><time datetime="2026-10"><svg aria-hidden="true"><use href="#i-award"/></svg>Oct 2026</time><span>I received the <a href="https://csiam.org.cn/1003/202610/2868.html">CSIAM Young Talent Support Program</a> award (General Track).</span></li>
    <li><time datetime="2026-09"><svg aria-hidden="true"><use href="#i-news"/></svg>Sep 2026</time><span>I gave an invited <a href="https://www.stat.tsinghua.edu.cn/info/1060/4236.htm">talk on reinforcement learning for LLM post-training</a> at the Department of Statistics and Data Science, <strong>Tsinghua University</strong>.</span></li>
    <li><time datetime="2026-08"><svg aria-hidden="true"><use href="#i-book"/></svg>Aug 2026</time><span><a href="#agentic-rl">DART</a> and <a href="#htam">HTAM</a> were accepted for oral presentation at <strong>EMNLP 2026</strong>. HTAM also received a Best Paper nomination.</span></li>
    <li><time datetime="2026-08"><svg aria-hidden="true"><use href="#i-people"/></svg>Aug 2026</time><span>I co-organized the session on large model theory and scientific computing at <a href="https://c2sml.cn/conference.html">CSML 2026</a> at Shanghai Jiao Tong University.</span></li>
    <li><time datetime="2026-07"><svg aria-hidden="true"><use href="#i-people"/></svg>Jul 2026</time><span>I organized a special session at the <a href="https://www.csiam.org.cn/1155/202604/2694.html">7th CSIAM Conference on Big Data and Artificial Intelligence</a> in Xiamen.</span></li>
    <li><time datetime="2026-04"><svg aria-hidden="true"><use href="#i-book"/></svg>Apr 2026</time><span>Our paper on <a href="{{ '/publications/#ets' | relative_url }}">training-free alignment through test-time scaling</a> was accepted at <strong>ICML 2026</strong>.</span></li>
    <li><time datetime="2026-04"><svg aria-hidden="true"><use href="#i-news"/></svg>Apr 2026</time><span>I gave an invited talk on <a href="{{ '/publications/#rlhf' | relative_url }}">generalization in RLHF</a> in the LLM theory session at <strong>FAIC 2026</strong> in Shanghai.</span></li>
    <li><time datetime="2026"><svg aria-hidden="true"><use href="#i-book"/></svg>2026</time><span><a href="{{ '/publications/#vector-db' | relative_url }}">Our work on vector databases</a> was accepted at <strong>KDD 2026</strong>, and <a href="{{ '/publications/#reward-sql' | relative_url }}">Reward-SQL</a> was accepted at <strong>SIGMOD 2026</strong>.</span></li>
    <li><time datetime="2025-09"><svg aria-hidden="true"><use href="#i-book"/></svg>Sep 2025</time><span>Three papers were accepted at <strong>NeurIPS 2025</strong> on <a href="{{ '/publications/#wasserstein' | relative_url }}">stochastic optimization</a>, <a href="{{ '/publications/#tandem' | relative_url }}">data mixtures</a>, and <a href="{{ '/publications/#risk-bounds' | relative_url }}">generalization bounds</a>.</span></li>
    <li><time datetime="2025-06"><svg aria-hidden="true"><use href="#i-book"/></svg>Jun 2025</time><span><a href="{{ '/publications/#tr-pts' | relative_url }}">TR-PTS</a>, our work on efficient model tuning, was accepted at <strong>ICCV 2025</strong>.</span></li>
    <li><time datetime="2025-01"><svg aria-hidden="true"><use href="#i-book"/></svg>Jan 2025</time><span>Our paper on <a href="{{ '/publications/#robustness' | relative_url }}">adversarial robustness in diffusion models</a> was accepted at <strong>ICLR 2025</strong>.</span></li>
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
  <div class="institution">
    <img src="{{ '/images/institutions/cas.png' | relative_url }}" alt="" loading="lazy">
    <div>
      <h3>Chinese Academy of Sciences</h3>
      <p>Academy of Mathematics and Systems Science</p>
      <dl class="timeline">
        <div><dt>Sep 2017 – Jun 2022</dt><dd><strong>Ph.D. in Probability Theory and Mathematical Statistics</strong><br>Advised by Prof. Zhi-Ming Ma</dd></div>
      </dl>
    </div>
  </div>
  <div class="institution">
    <img src="{{ '/images/institutions/ccnu.png' | relative_url }}" alt="" loading="lazy">
    <div>
      <h3>Central China Normal University</h3>
      <p>School of Mathematics and Statistics</p>
      <dl class="timeline">
        <div><dt>Sep 2013 – Jun 2017</dt><dd><strong>B.S. in Mathematics and Applied Mathematics</strong></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="panel" id="industry">
  <h2><svg aria-hidden="true"><use href="#i-people"/></svg>Industry Partners</h2>
  <ul class="partners">
    <li><a href="https://www.tencent.com/en-us/"><img src="{{ '/images/partners/tencent.png' | relative_url }}" alt="" loading="lazy"><span>Tencent</span></a></li>
    <li><a href="https://www.huawei.com/en/"><img src="{{ '/images/partners/huawei.png' | relative_url }}" alt="" loading="lazy"><span>Huawei</span></a></li>
    <li><a href="https://www.bytedance.com/en/"><img src="{{ '/images/partners/bytedance.svg' | relative_url }}" alt="" loading="lazy"><span>ByteDance</span></a></li>
    <li><a href="https://www.alibabagroup.com/en-US/"><img src="{{ '/images/partners/alibaba.png' | relative_url }}" alt="" loading="lazy"><span>Alibaba</span></a></li>
    <li><a href="https://corporate.jd.com/"><img src="{{ '/images/partners/jd.png' | relative_url }}" alt="" loading="lazy"><span>JD.com</span></a></li>
    <li><a href="https://www.citics.com/newsite/en/"><img src="{{ '/images/partners/citic.png' | relative_url }}" alt="" loading="lazy"><span>CITIC Securities</span></a></li>
    <li><a href="https://ir.ke.com/"><img src="{{ '/images/partners/beike.png' | relative_url }}" alt="" loading="lazy"><span>Beike</span></a></li>
  </ul>
</section>

<section class="panel" id="experience">
  <h2><svg aria-hidden="true"><use href="#i-work"/></svg>Research Experience</h2>
  <div class="institution">
    <img src="{{ '/images/institutions/ruc.png' | relative_url }}" alt="" loading="lazy">
    <div>
      <h3>Renmin University of China</h3>
      <p>School of Information</p>
      <dl class="timeline">
        <div><dt>Aug 2026 – Present</dt><dd><strong>Associate Professor</strong></dd></div>
        <div><dt>Oct 2024 – Jul 2026</dt><dd><strong>Assistant Professor</strong></dd></div>
      </dl>
    </div>
  </div>
  <div class="institution">
    <img src="{{ '/images/institutions/noah.png' | relative_url }}" alt="" loading="lazy">
    <div>
      <h3>Huawei Noah’s Ark Lab</h3>
      <dl class="timeline">
        <div><dt>Jul 2022 – Oct 2024</dt><dd><strong>Senior Researcher</strong> · AI Theory Group</dd></div>
        <div><dt>Jan 2021 – May 2022</dt><dd><strong>Research Intern</strong> · AI Theory Group<br>Mentored by <a href="https://cse.hkust.edu.hk/admin/people/faculty/profile/zhengl">Zhenguo Li</a></dd></div>
        <div><dt>Feb 2020 – Jan 2021</dt><dd><strong>Research Intern</strong> · Speech and Language Processing Group<br>Mentored by <a href="https://houlu369.github.io/">Lu Hou</a></dd></div>
      </dl>
    </div>
  </div>
  <div class="institution">
    <img class="square-mark" src="{{ '/images/institutions/microsoft.png' | relative_url }}" alt="" loading="lazy">
    <div>
      <h3>Microsoft Research Asia</h3>
      <dl class="timeline">
        <div><dt>Sep 2019 – Jan 2020</dt><dd><strong>Research Intern</strong> · Machine Learning Theory Group<br>Mentored by <a href="https://weichen-cas.github.io/">Wei Chen</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="panel" id="honors">
  <h2><svg aria-hidden="true"><use href="#i-award"/></svg>Honors and Awards</h2>
  <ul class="honors">
    <li class="highlight"><time>2026</time><img src="{{ '/images/institutions/csiam.ico' | relative_url }}" alt="" loading="lazy"><strong>Young Talent Support Program (General Track), China Society for Industrial and Applied Mathematics (CSIAM)</strong></li>
    <li><time>2024</time><img src="{{ '/images/institutions/ruc.png' | relative_url }}" alt="" loading="lazy"><span>Wu Yuzhang Young Talents Program, Renmin University of China</span></li>
    <li class="highlight"><time>2023</time><img src="{{ '/images/institutions/cas.png' | relative_url }}" alt="" loading="lazy"><strong>Outstanding Doctoral Dissertation Award, Chinese Academy of Sciences</strong></li>
    <li><time>2022</time><svg aria-hidden="true"><use href="#i-scholar"/></svg><span>Zhu Li Yuehua Scholarship, University of Chinese Academy of Sciences</span></li>
    <li><time>2021</time><svg aria-hidden="true"><use href="#i-award"/></svg><span>National Scholarship for Graduate Students</span></li>
    <li><time>2021</time><img src="{{ '/images/institutions/noah.png' | relative_url }}" alt="" loading="lazy"><span>Outstanding Intern Award, Huawei Noah’s Ark Lab</span></li>
    <li><time>2019</time><svg aria-hidden="true"><use href="#i-scholar"/></svg><span>President’s Special Award, University of Chinese Academy of Sciences</span></li>
  </ul>
</section>

<section class="panel" id="service">
  <h2><svg aria-hidden="true"><use href="#i-review"/></svg>Academic Service</h2>
  <p><img src="{{ '/images/institutions/cms.ico' | relative_url }}" alt="" loading="lazy"><span><strong>Committee member</strong> · Committee on Mathematics and Artificial Intelligence, Chinese Mathematical Society</span></p>
  <p><svg aria-hidden="true"><use href="#i-people"/></svg><span><strong>Conference reviewer</strong> · ICML, ICLR, NeurIPS, AISTATS, UAI, CVPR</span></p>
  <p><svg aria-hidden="true"><use href="#i-book"/></svg><span><strong>Journal reviewer</strong> · International Journal of Computer Vision (IJCV) and IEEE Transactions on Neural Networks and Learning Systems (TNNLS)</span></p>
</section>
