---
layout: page
title: "Module 2"
parent: Calendar
nav_order: 2
---

# Module 2: (Integer) linear programming

Theory: formulate linear and integer linear programming models, then see what their solutions look like.

## A Dutch bike workshop

Imagine a workshop building **city bikes ($x$)** and **cargo bikes ($y$)**. It has 11 units of regular parts and 11 hours of specialist work available. Each bike uses a different mix and earns a different profit (in hundreds of euros):

![A city bike uses 2 regular-parts units and 1 specialist hour for €300 profit. A cargo bike uses 1 regular-parts unit and 2 specialist hours for €400 profit. The workshop has 11 parts units and 11 specialist hours.]({{ '/assets/images/bike-resources.svg' | relative_url }})

The model is small enough to draw:

$$
\begin{alignedat}{3}
\max\quad & z &&= 3x+4y \\
\text{s.t.}\quad & 2x+y &&\leq 11 &&\quad\text{(regular parts)} \\
& x+2y &&\leq 11 &&\quad\text{(specialist hours)} \\
& x,y &&\geq 0
\end{alignedat}
$$

## 1. Which continuous plans are feasible?

For now, imagine that fractions of bikes are possible. Each point $(x,y)$ is a production plan. The light grey region satisfies **both** resource limits. A point in the pink region exceeds at least one limit; a point on a boundary uses a resource exactly.

![City bikes on the horizontal axis and cargo bikes on the vertical axis. The shallow line is x + 2y = 11; the steep line is 2x + y = 11. Light grey space meets both limits, with blue dots at its four vertices; pink space exceeds at least one limit. The point (2,2) is feasible and (4,4) is infeasible.]({{ '/assets/images/bike-feasible-region.svg' | relative_url }})

<a id="vertices"></a>

The blue dots mark the corners of the grey region, called **vertices** (singular: **vertex**). Here they are $(0,0)$, $(11/2,0)$, $(11/3,11/3)$, and $(0,11/2)$. A linear profit function reaches its maximum at a vertex of this bounded region; if an entire edge ties, its end vertices are optimal too. Module 4's simplex method uses this fact to move from one vertex to another.

## 2. Solve the continuous problem graphically

Every point on a line $3x+4y=z$ earns the same profit. Move the slider right to raise $z$. How far can the line go while still touching the feasible region?

<div id="bike-profit-demo">
  <div style="max-width: 720px; aspect-ratio: 18 / 13;">
    <object id="bike-profit-graphic" type="image/svg+xml" data="{{ '/assets/images/bike-optima.svg' | relative_url }}" style="display: block; width: 100%; height: 100%;" aria-label="Bike production graph with a movable profit line">
      <img src="{{ '/assets/images/bike-optima.svg' | relative_url }}" alt="Light grey feasible region, pink infeasible region, and a profit line at a target of €1,800.">
    </object>
  </div>
  <label for="bike-profit-slider">Target profit</label>: <output id="bike-profit-value" for="bike-profit-slider">€1,800.00</output>
  <input id="bike-profit-slider" type="range" min="0" max="77" step="1" value="54" disabled style="display: block; width: 100%; max-width: 720px;">
  <p id="bike-profit-feedback">Move right until the line last touches the feasible region.</p>
  <noscript><p>Enable JavaScript to use the slider.</p></noscript>
</div>

<script>
(() => {
  const graphic = document.getElementById('bike-profit-graphic');
  const slider = document.getElementById('bike-profit-slider');
  const value = document.getElementById('bike-profit-value');
  const feedback = document.getElementById('bike-profit-feedback');
  const euros = new Intl.NumberFormat('en-IE', {style: 'currency', currency: 'EUR'});

  function activate() {
    if (!slider.disabled) return;
    const svg = graphic.contentDocument;
    const line = svg && svg.getElementById('bike-profit-line');
    const optimum = svg && svg.getElementById('bike-profit-optimum');
    const answer = svg && svg.getElementById('bike-profit-answer');
    if (!line || !optimum || !answer) return;

    function update() {
      const profit = Number(slider.value) / 3;
      const atOptimum = slider.value === slider.max;
      line.setAttribute('x1', 76 + 55 * Math.max(0, (profit - 24) / 3));
      line.setAttribute('y1', 444 - 55 * Math.min(6, profit / 4));
      line.setAttribute('x2', 76 + 55 * Math.min(6, profit / 3));
      line.setAttribute('y2', 444 - 55 * Math.max(0, (profit - 18) / 4));
      optimum.setAttribute('opacity', atOptimum ? '1' : '0');
      answer.setAttribute('opacity', atOptimum ? '1' : '0');
      value.textContent = euros.format(100 * profit);
      slider.setAttribute('aria-valuetext', value.textContent + ' target profit');
      feedback.textContent = atOptimum
        ? 'Optimal: the line still touches the feasible region. A higher profit would be infeasible.'
        : 'Move right until the line last touches the feasible region.';
    }

    slider.addEventListener('input', update);
    slider.disabled = false;
    update();
  }

  graphic.addEventListener('load', activate, {once: true});
  activate();
})();
</script>

At the last touch, **both resources are fully used**: $(11/3,11/3)$, with profit $77/3$ hundred euros (about €2,566.67). As in module 1, **green marks an optimum**, not just a feasible point.

## 3. Require whole bikes

You cannot build a fraction of a bike. Add $x,y\in\mathbb Z_{\geq 0}$: now only the whole-number dots are candidates. Hover over or click a dot to see the plan and its profit. Which feasible dot earns the most? The hollow green ring recalls the continuous optimum.

<object id="bike-integer-graphic" type="image/svg+xml" data="{{ '/assets/images/bike-integer.svg' | relative_url }}" style="display: block; width: 100%; max-width: 720px; aspect-ratio: 18 / 13;" aria-label="Interactive whole-bike plans: hover over or click dots for their coordinates, profit, and feasibility; dots are also labeled for screen readers">
  <img src="{{ '/assets/images/bike-integer.svg' | relative_url }}" alt="Whole-number bike plans shown as translucent dots in light grey feasible space or pink infeasible space. A hollow green ring marks the continuous optimum; a solid green point marks the best whole-bike plan.">
</object>

<script>
(() => {
  const graphic = document.getElementById('bike-integer-graphic');
  function activate() {
    const svg = graphic.contentDocument;
    const info = svg && svg.getElementById('bike-integer-info');
    if (!info || info.getAttribute('data-ready')) return;
    info.setAttribute('data-ready', 'true');
    for (const dot of svg.querySelectorAll('.integer-point, .integer-optimum')) {
      const show = () => {
        const details = dot.getAttribute('aria-label').split('; ');
        for (let i = 0; i < 3; i++) info.children[i].textContent = details[i];
      };
      for (const event of ['pointerenter', 'click', 'focus']) dot.addEventListener(event, show);
    }
  }
  graphic.addEventListener('load', activate);
  activate();
})();
</script>

The best whole-bike plan is **$(3,4)$**, earning **€2,500**. The continuous optimum earns about **€2,566.67**. Requiring whole bikes costs about **€66.67** in this example.

Rounding the continuous answer is not a general solution method: a rounded point can break a constraint or miss the best integer point.

**Try it:** Why is $(4,4)$ outside the light grey region? Which resource is fully used at $(3,4)$? (Answers: it needs 12 regular-parts units and 12 specialist hours; specialist time is fully used at $(3,4)$.)

<a id="branch-and-bound"></a>

## 4. Prove the integer answer with one branch

The continuous optimum has $x=11/3$, between 3 and 4. Every whole-bike plan must therefore lie in one of two branches: **$x\leq3$** or **$x\geq4$**. Solve each branch as a continuous LP to find an upper bound on its profit:

![The fractional LP optimum is (11/3,11/3), worth about €2,566.67. Two plots split the feasible region into x at most 3 and x at least 4. Their LP optima are (3,4), worth €2,500, and (4,3), worth €2,400, respectively.]({{ '/assets/images/bike-branch.svg' | relative_url }})

The left branch reaches **€2,500 at the integer point $(3,4)$**. Nothing in the right branch can earn more than **€2,400**. So $(3,4)$ is the best integer plan. This split and comparison of bounds is the idea behind **branch and bound**; the full method is covered in **BED4 at NHH**.

## 5. A binary choice and a Big M rule

Suppose the workshop must pay **€200** to open its cargo-bike station. Let $b=1$ if it opens and $b=0$ otherwise. With profit measured in hundreds of euros, the complete integer linear programme is below. The setup additions are marked **new**.

First find the largest possible number of cargo bikes. Setting $x=0$ leaves the most specialist time for $y$. Then $x+2y\leq11$ gives $2y\leq11$, so $y\leq5.5$. Because $y$ must be a whole number, **$y\leq5$**. Five is attainable: $(x,y)=(0,5)$ uses 10 specialist hours and 5 regular-parts units, within both limits. Thus **$M=5$** is the smallest valid capacity for the switch.

$$
\begin{alignedat}{3}
\max\quad & z &&= 3x+4y\underbrace{-2b}_{\text{new setup fee}} \\
\text{s.t.}\quad & 2x+y &&\leq 11 &&\quad\text{(regular parts)} \\
& x+2y &&\leq 11 &&\quad\text{(specialist hours)} \\
& y &&\leq 5b &&\quad\text{(new: cargo station rule)} \\
& x,y &&\in\mathbb Z_{\geq 0} \\
& b &&\in\{0,1\} &&\quad\text{(new: binary choice)}
\end{alignedat}
$$

![The Big M rule y at most 5b acts like a switch. If b is zero, no cargo bikes can be built and there is no setup fee. If b is one, up to five cargo bikes can be built and the workshop pays €200. Five is the capacity implied by the specialist-hours limit.]({{ '/assets/images/bike-big-m.svg' | relative_url }})

The **Big M linking constraint** $y\leq5b$ acts as a switch: if $b=0$, nonnegativity forces $y=0$; if $b=1$, up to five cargo bikes are allowed.

This 2D picture gives us the graphical solution of an LP. In module 4, the simplex method will solve continuous LPs; integer decisions need an additional method.

**Background video:**

[Watch on YouTube](https://www.youtube.com/watch?v=reKV1lRn_uw)

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/reKV1lRn_uw" title="Module 2 background video 1: (Integer) linear programming" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<script type="text/x-mathjax-config">
MathJax.Hub.Config({tex2jax: {inlineMath: [['$', '$']]}});
</script>
<script async src="https://cdn.jsdelivr.net/npm/mathjax@2/MathJax.js?config=TeX-AMS_HTML"></script>
