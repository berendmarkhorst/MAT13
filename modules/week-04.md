---
layout: page
title: "Module 4"
parent: Calendar
nav_order: 4
---

# Module 4: Solving LPs by hand with the simplex method

Application: solve a flower-shop LP by hand with the simplex method.

## The four steps

For the maximization LP below, with $\leq$ constraints and nonnegative right-hand sides, use this recipe:

1. **Start:** Add a slack variable to each resource limit. Set the decision variables to zero to get the first feasible tableau.
2. **Choose a pivot:** The variable with the most negative coefficient in the $z$ row enters. For each constraint row with a positive entry in that column, divide its right-hand side by that entry. The smallest ratio identifies the leaving row.
3. **Update the tableau:** Divide the pivot row by the pivot entry, then clear the other entries in that column. Read the new plan and profit from the right-hand side.
4. **Repeat or stop:** Repeat steps 2 and 3 while the $z$ row has a negative coefficient. When none remain, the current plan is optimal.

We will follow these same four steps through two moves in the flower shop.

## A Dutch flower shop

A flower shop makes **premium tulip bouquets ($x$)** and **simple tulip bouquets ($y$)**. A premium bouquet earns €30 and needs one wrapping slot and two tulip bundles. A simple bouquet earns €20 and needs one of each. The shop has four wrapping slots and six tulip bundles. Profit $z$ is measured in tens of euros.

$$
\begin{alignedat}{3}
\max\quad & z &&=3x+2y \\
\text{s.t.}\quad & x+y &&\leq4 &&\quad\text{(wrapping)} \\
& 2x+y &&\leq6 &&\quad\text{(tulips)} \\
& x,y &&\geq0
\end{alignedat}
$$

This LP treats bouquets as divisible for the calculation; whole-bouquet decisions need an integer method. As in module 2, the shaded region contains the feasible plans. **Here, simplex moves between its vertices**, improving profit at each move. The arrows show the two moves we will calculate below.

![Grey feasible region against pink infeasible space. Simplex moves from (0,0), profit €0, to (3,0), profit €90, then to the green optimum (2,2), profit €100.]({{ '/assets/images/flower-simplex.svg' | relative_url }})

## Why simplex works this way

The constraints make a **feasible region**: the grey polygon in the picture. Profit changes linearly as we move across it. As we saw in [module 2's introduction to vertices]({{ '/modules/week-02/' | relative_url }}#vertices), its vertices are the points where boundary edges meet. If a bounded LP has a best plan, at least one vertex is best. Sometimes every point on an edge ties, but its end vertices are best too. So we can search vertices instead of every point inside the region.

Simplex starts at an easy vertex and moves along an edge that improves profit. In the tableau, an **entering variable** chooses the direction; the **ratio test** finds the first resource limit we would hit. A **pivot** rewrites the same equations around that next vertex. This keeps each plan feasible while profit rises in our example.

The stopping rule also gives a proof. When the $z$ row has no negative coefficients, it expresses profit as the current value **minus nonnegative amounts** for the nonbasic variables. No feasible plan can do better. We will see this directly in the final tableau.

![Two views of the same flower-shop feasible region. Parallel profit lines rise until the last line touches the green vertex at (2,2). Orange simplex arrows then show the feasible route from (0,0) through (3,0) to (2,2). The final tableau proves that €100 is the maximum.]({{ '/assets/images/flower-simplex-why.svg' | relative_url }})

## Step 1: Start with unused capacity

Introduce **slack variables** $s_1$ and $s_2$ for unused wrapping slots and tulip bundles. The constraints become $x+y+s_1=4$ and $2x+y+s_2=6$. Initially, make no bouquets: $x=y=0$, $s_1=4$, $s_2=6$, and $z=0$. This is the vertex $(0,0)$.

**At $(0,0)$:** both resources are unused; the empty bars are the starting slacks.

<div style="max-width: 520px; padding: 0.75rem 1rem; background: #f1f5f9; border-radius: 0.5rem;">
  <label for="simplex-start-wrap">Wrapping used: 0 of 4</label><br><progress id="simplex-start-wrap" value="0" max="4" style="width: 100%;"></progress><br>
  <label for="simplex-start-tulips">Tulip bundles used: 0 of 6</label><br><progress id="simplex-start-tulips" value="0" max="6" style="width: 100%;"></progress>
</div>

The **tableau** records those equations and $z-3x-2y=0$. Each row's basic variable is on the left; the rightmost column gives its current value when the other variables are zero.

$$
\begin{array}{c|rrrr|r}
\text{Basic} & x & y & s_1 & s_2 & \text{RHS} \\
\hline
s_1 & 1 & 1 & 1 & 0 & 4 \\
s_2 & 2 & 1 & 0 & 1 & 6 \\
\hline
z & -3 & -2 & 0 & 0 & 0
\end{array}
$$

## Step 2: Choose the first pivot

The most negative coefficient in the $z$ row is $-3$, so **$x$ enters**: increasing premium bouquets increases profit fastest from here. How far can $x$ rise before a slack reaches zero? The wrapping row allows $4/1=4$; the tulip row allows $6/2=3$. The smaller ratio is 3, so **$s_2$ leaves** and the pivot is the 2 in its row.

## Step 3: Update the tableau and read the new plan

Divide the $s_2$ row by 2. Subtract the new $x$ row from the $s_1$ row, and add three times it to the $z$ row:

$$
\begin{array}{c|rrrr|r}
\text{Basic} & x & y & s_1 & s_2 & \text{RHS} \\
\hline
s_1 & 0 & \tfrac12 & 1 & -\tfrac12 & 1 \\
x & 1 & \tfrac12 & 0 & \tfrac12 & 3 \\
\hline
z & 0 & -\tfrac12 & 0 & \tfrac32 & 9
\end{array}
$$

The new tableau describes the next vertex: $x=3$, $y=0$, and $z=9$. Three premium bouquets earn **€90**. One wrapping slot remains; all tulip bundles are used. On the graph we have reached $(3,0)$.

**At $(3,0)$:** the full tulip bar explains why $s_2$ left the basis.

<div style="max-width: 520px; padding: 0.75rem 1rem; background: #f1f5f9; border-radius: 0.5rem;">
  <label for="simplex-first-wrap">Wrapping used: 3 of 4</label><br><progress id="simplex-first-wrap" value="3" max="4" style="width: 100%;"></progress><br>
  <label for="simplex-first-tulips">Tulip bundles used: 6 of 6</label><br><progress id="simplex-first-tulips" value="6" max="6" style="width: 100%;"></progress>
</div>

## Step 4: Repeat, then stop

Repeat step 2: the $-\tfrac12$ in the $z$ row says increasing $y$ can still improve profit, so **$y$ enters**. The ratio test gives $1/(1/2)=2$ for the $s_1$ row and $3/(1/2)=6$ for the $x$ row. Thus **$s_1$ leaves**; pivot on its $\tfrac12$.

Repeat step 3: multiply the $s_1$ row by 2. Subtract half of that new $y$ row from the $x$ row, and add half of it to the $z$ row:

$$
\begin{array}{c|rrrr|r}
\text{Basic} & x & y & s_1 & s_2 & \text{RHS} \\
\hline
y & 0 & 1 & 2 & -1 & 2 \\
x & 1 & 0 & -1 & 1 & 2 \\
\hline
z & 0 & 0 & 1 & 1 & 10
\end{array}
$$

Now stop: the $z$ row has no negative coefficients. Set the nonbasic slacks to zero: $x=y=2$ and $z=10$, or **€100**. Both resources are fully used: $2+2=4$ wrapping slots and $2(2)+2=6$ tulip bundles. The $z$ row says $z+s_1+s_2=10$. Since slacks cannot be negative, **no feasible plan can earn more than €100**. That proves this vertex is optimal.

**At $(2,2)$:** both full bars correspond to $s_1=s_2=0$.

<div style="max-width: 520px; padding: 0.75rem 1rem; background: #f1f5f9; border-radius: 0.5rem;">
  <label for="simplex-final-wrap">Wrapping used: 4 of 4</label><br><progress id="simplex-final-wrap" value="4" max="4" style="width: 100%;"></progress><br>
  <label for="simplex-final-tulips">Tulip bundles used: 6 of 6</label><br><progress id="simplex-final-tulips" value="6" max="6" style="width: 100%;"></progress>
</div>

**Try it:** Starting at $(0,0)$, what happens if $y$ enters first instead? Follow the edge to $(0,4)$, then decide whether increasing $x$ can improve profit. (Answer: $(0,4)$ earns €80; moving along $x+y=4$ to $(2,2)$ raises profit to €100.)

## When bouquets must be whole numbers

Requiring $x$ and $y$ to be integers leaves isolated feasible points instead of the whole grey region. This set is **non-convex**: $(0,0)$ and $(1,0)$ are allowed, but their midpoint $(1/2,0)$ is not. That makes the vertex-to-vertex argument above insufficient for an integer problem. Here $(2,2)$ is already a whole-number plan, so €100 remains optimal; in other problems the LP optimum may be fractional.

**Branch and bound** handles integer choices by splitting them into smaller cases and using continuous LP solutions as bounds, as in [module 2's bike example]({{ '/modules/week-02/' | relative_url }}#branch-and-bound). Each continuous LP relaxation can be solved by **simplex** or an **interior point method**. Interior point methods are another way to solve continuous LPs; on their own, they do not enforce whole-number decisions.

## Practice: a larger flower-shop plan

The shop now also has a florist-hours limit. Choose a configuration to change the profits and capacities for **tulip bouquets ($x$)** and **mixed bouquets ($y$)**. Profit $z$ is in tens of euros; bouquets are divisible in these LP exercises.

Each shaded region has **five vertices**. Follow the same four steps: choose the entering and leaving variables, then try the row operations on paper. The tool shows the new tableau and point for comparison. One configuration reaches its optimum after just one pivot.

<div id="simplex-practice" style="max-width: 640px; padding: 1rem; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 0.75rem;">
  <p><label for="simplex-practice-configuration">Practice configuration:</label> <select id="simplex-practice-configuration"><option value="0">A · balanced resources</option><option value="1">B · fewer tulip bundles</option><option value="2">C · tighter capacities</option></select></p>
  <div id="simplex-practice-model" aria-live="polite"><p><strong>Maximise:</strong> z = 3x + 4y</p><p><strong>Limits:</strong> 2x + y ≤ 10 tulip bundles; x + y ≤ 6 wrapping slots; x + 2y ≤ 10 florist hours; x,y ≥ 0.</p></div>
  <svg id="simplex-practice-graph" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 440" role="img" aria-label="Feasible region with five vertices; current simplex point starts at zero, zero" style="display: block; width: 100%; max-width: 600px; border-radius: 0.5rem;">
    <defs><marker id="practice-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#b45309"/></marker></defs>
    <rect width="500" height="440" fill="#fff"/>
    <text x="15" y="31" fill="#1f2937" font-family="Arial,sans-serif" font-size="20" font-weight="bold">Follow the simplex path</text>
    <rect x="70" y="80" width="300" height="300" fill="#fee2e2"/>
    <g stroke="#e5e7eb"><path d="M120 80 V380 M170 80 V380 M220 80 V380 M270 80 V380 M320 80 V380 M370 80 V380"/><path d="M70 330 H370 M70 280 H370 M70 230 H370 M70 180 H370 M70 130 H370 M70 80 H370"/></g>
    <polygon id="simplex-practice-region" points="70,380 320,380 270,280 170,180 70,130" fill="#e2e8f0"/>
    <path id="simplex-practice-line-1" d="M170 80 L320 380" stroke="#475569" stroke-width="2" fill="none"/>
    <path id="simplex-practice-line-2" d="M70 80 L370 380" stroke="#64748b" stroke-width="2" fill="none"/>
    <path id="simplex-practice-line-3" d="M70 130 L370 280" stroke="#94a3b8" stroke-width="2" fill="none"/>
    <path d="M70 80 V380 H390" stroke="#374151" stroke-width="2" fill="none"/>
    <g fill="#374151" font-family="Arial,sans-serif" font-size="13" text-anchor="middle"><text x="70" y="401">0</text><text x="120" y="401">1</text><text x="170" y="401">2</text><text x="220" y="401">3</text><text x="270" y="401">4</text><text x="320" y="401">5</text><text x="370" y="401">6</text></g>
    <g fill="#374151" font-family="Arial,sans-serif" font-size="13" text-anchor="end"><text x="60" y="334">1</text><text x="60" y="284">2</text><text x="60" y="234">3</text><text x="60" y="184">4</text><text x="60" y="134">5</text><text x="60" y="84">6</text></g>
    <text x="155" y="429" fill="#374151" font-family="Arial,sans-serif" font-size="14">Tulip bouquets (x)</text>
    <text x="12" y="57" fill="#374151" font-family="Arial,sans-serif" font-size="14">Mixed bouquets (y)</text>
    <text x="104" y="348" fill="#334155" font-family="Arial,sans-serif" font-size="14" font-weight="bold">FEASIBLE</text>
    <text x="207" y="108" fill="#991b1b" font-family="Arial,sans-serif" font-size="14" font-weight="bold">INFEASIBLE</text>
    <g id="simplex-practice-corners"></g>
    <rect x="324" y="194" width="162" height="75" rx="7" fill="#fff" stroke="#cbd5e1"/>
    <circle cx="338" cy="218" r="6" fill="#b45309"/><text x="352" y="223" fill="#334155" font-family="Arial,sans-serif" font-size="13">Current vertex</text>
    <circle cx="338" cy="247" r="6" fill="#047857"/><text x="352" y="252" fill="#334155" font-family="Arial,sans-serif" font-size="13">Optimum</text>
    <polyline id="simplex-practice-path" points="70,380" fill="none" stroke="#b45309" stroke-width="4" stroke-linejoin="round" marker-end="url(#practice-arrow)"/>
    <circle id="simplex-practice-point" cx="70" cy="380" r="9" fill="#b45309" stroke="#fff" stroke-width="2"/>
  </svg>
  <p id="simplex-practice-current" aria-live="polite" style="font-weight: 600;"></p>
  <div style="overflow-x: auto; max-width: 600px;">
    <table id="simplex-practice-table" aria-label="Current simplex tableau"></table>
  </div>
  <div id="simplex-practice-controls">
    <p><label for="simplex-practice-entering">Entering variable:</label> <select id="simplex-practice-entering"></select></p>
    <p><label for="simplex-practice-leaving">Leaving variable:</label> <select id="simplex-practice-leaving"></select></p>
    <button id="simplex-practice-check" type="button">Check pivot</button>
    <button id="simplex-practice-hint" type="button">Show ratio hint</button>
  </div>
  <button id="simplex-practice-reset" type="button">Start again</button>
  <p id="simplex-practice-feedback" role="status" aria-live="polite"></p>
  <noscript><p>Enable JavaScript to switch configurations and practise the pivots.</p></noscript>
</div>

<script>
(() => {
  const byId = id => document.getElementById('simplex-practice-' + id);
  const table = byId('table'), entering = byId('entering'), leaving = byId('leaving');
  const controls = byId('controls'), current = byId('current'), feedback = byId('feedback');
  const graph = byId('graph'), point = byId('point'), path = byId('path'), configuration = byId('configuration');
  const initial = (profits, limits, enter, leave, hint, explanation) => ({
    basis: ['s1', 's2', 's3'], nonbasic: ['x', 'y'], point: [0, 0], profit: 0,
    rows: [['s1', '2', '1', '1', '0', '0', String(limits[0])], ['s2', '1', '1', '0', '1', '0', String(limits[1])], ['s3', '1', '2', '0', '0', '1', String(limits[2])], ['z', String(-profits[0]), String(-profits[1]), '0', '0', '0', '0']],
    enter, leave, hint, explanation
  });
  // shortcut: three preset LPs, add a general pivot solver if students need arbitrary inputs.
  const problems = [
    {
      name: 'A', profits: [3, 4], limits: [10, 6, 10], corners: [[0, 0], [5, 0], [4, 2], [2, 4], [0, 5]],
      lines: ['M170 80 L320 380', 'M70 80 L370 380', 'M70 130 L370 280'],
      stages: [
        initial([3, 4], [10, 6, 10], 'y', 's3', 'For y, the positive ratios are 10/1 = 10, 6/1 = 6, and 10/2 = 5.', 'y enters and s3 leaves. Divide the s3 row by 2, then clear the y column.'),
        {basis: ['s1', 's2', 'y'], nonbasic: ['x', 's3'], point: [0, 5], profit: 200,
          rows: [['s1', '3/2', '0', '1', '0', '-1/2', '5'], ['s2', '1/2', '0', '0', '1', '-1/2', '1'], ['y', '1/2', '1', '0', '0', '1/2', '5'], ['z', '-1', '0', '0', '0', '2', '20']],
          enter: 'x', leave: 's2', hint: 'For x, the positive ratios are 5/(3/2) = 10/3, 1/(1/2) = 2, and 5/(1/2) = 10.', explanation: 'x enters and s2 leaves. Divide the s2 row by 1/2, then clear the x column.'},
        {basis: ['s1', 'x', 'y'], nonbasic: ['s2', 's3'], point: [2, 4], profit: 220,
          rows: [['s1', '0', '0', '1', '-3', '1', '2'], ['x', '1', '0', '0', '2', '-1', '2'], ['y', '0', '1', '0', '-1', '1', '4'], ['z', '0', '0', '0', '2', '1', '22']]}
      ]
    },
    {
      name: 'B', profits: [4, 3], limits: [9, 6, 10], corners: [[0, 0], [4.5, 0], [3, 3], [2, 4], [0, 5]],
      lines: ['M145 80 L295 380', 'M70 80 L370 380', 'M70 130 L370 280'],
      stages: [
        initial([4, 3], [9, 6, 10], 'x', 's1', 'For x, the positive ratios are 9/2 = 4.5, 6/1 = 6, and 10/1 = 10.', 'x enters and s1 leaves. Divide the s1 row by 2, then clear the x column.'),
        {basis: ['x', 's2', 's3'], nonbasic: ['y', 's1'], point: [4.5, 0], profit: 180,
          rows: [['x', '1', '1/2', '1/2', '0', '0', '9/2'], ['s2', '0', '1/2', '-1/2', '1', '0', '3/2'], ['s3', '0', '3/2', '-1/2', '0', '1', '11/2'], ['z', '0', '-1', '2', '0', '0', '18']],
          enter: 'y', leave: 's2', hint: 'For y, the positive ratios are (9/2)/(1/2) = 9, (3/2)/(1/2) = 3, and (11/2)/(3/2) = 11/3.', explanation: 'y enters and s2 leaves. Divide the s2 row by 1/2, then clear the y column.'},
        {basis: ['x', 'y', 's3'], nonbasic: ['s1', 's2'], point: [3, 3], profit: 210,
          rows: [['x', '1', '0', '1', '-1', '0', '3'], ['y', '0', '1', '-1', '2', '0', '3'], ['s3', '0', '0', '1', '-3', '1', '1'], ['z', '0', '0', '1', '2', '0', '21']]}
      ]
    },
    {
      name: 'C', profits: [2, 5], limits: [8, 5, 8], corners: [[0, 0], [4, 0], [3, 2], [2, 3], [0, 4]],
      lines: ['M120 80 L270 380', 'M70 130 L320 380', 'M70 180 L370 330'],
      stages: [
        initial([2, 5], [8, 5, 8], 'y', 's3', 'For y, the positive ratios are 8/1 = 8, 5/1 = 5, and 8/2 = 4.', 'y enters and s3 leaves. Divide the s3 row by 2, then clear the y column.'),
        {basis: ['s1', 's2', 'y'], nonbasic: ['x', 's3'], point: [0, 4], profit: 200,
          rows: [['s1', '3/2', '0', '1', '0', '-1/2', '4'], ['s2', '1/2', '0', '0', '1', '-1/2', '1'], ['y', '1/2', '1', '0', '0', '1/2', '4'], ['z', '1/2', '0', '0', '0', '5/2', '20']]}
      ]
    }
  ];
  let step = 0;
  const location = ([x, y]) => [70 + 50 * x, 380 - 50 * y];
  const options = values => '<option value="">Choose…</option>' + values.map(value => `<option value="${value}">${value}</option>`).join('');

  function render() {
    const problem = problems[Number(configuration.value) || 0], stage = problem.stages[step];
    byId('model').innerHTML = `<p><strong>Maximise:</strong> z = ${problem.profits[0]}x + ${problem.profits[1]}y</p><p><strong>Limits:</strong> 2x + y ≤ ${problem.limits[0]} tulip bundles; x + y ≤ ${problem.limits[1]} wrapping slots; x + 2y ≤ ${problem.limits[2]} florist hours; x, y ≥ 0.</p>`;
    byId('region').setAttribute('points', problem.corners.map(corner => location(corner).join(',')).join(' '));
    problem.lines.forEach((line, i) => byId(`line-${i + 1}`).setAttribute('d', line));
    byId('corners').innerHTML = problem.corners.map(corner => {
      const [x, y] = location(corner);
      return `<circle cx="${x}" cy="${y}" r="5" fill="#475569" stroke="#fff" stroke-width="1.5"/>` +
        (corner[0] || corner[1] ? `<text x="${x + 8}" y="${y - 8}" fill="#475569" font-family="Arial,sans-serif" font-size="13">(${corner.join(', ')})</text>` : '');
    }).join('');
    table.innerHTML = `<caption>Tableau ${step + 1} of ${problem.stages.length}</caption><thead><tr><th scope="col">Basic</th><th scope="col">x</th><th scope="col">y</th><th scope="col">s1</th><th scope="col">s2</th><th scope="col">s3</th><th scope="col">RHS</th></tr></thead><tbody>` +
      stage.rows.map(row => `<tr><th scope="row">${row[0]}</th>${row.slice(1).map(value => `<td>${value}</td>`).join('')}</tr>`).join('') + '</tbody>';
    entering.innerHTML = options(stage.nonbasic);
    leaving.innerHTML = options(stage.basis);
    controls.hidden = step === problem.stages.length - 1;
    current.textContent = `Current vertex: (${stage.point.join(', ')}); profit €${stage.profit}.`;
    path.setAttribute('points', problem.stages.slice(0, step + 1).map(stage => location(stage.point).join(',')).join(' '));
    const [cx, cy] = location(stage.point);
    point.setAttribute('cx', cx);
    point.setAttribute('cy', cy);
    point.setAttribute('fill', controls.hidden ? '#047857' : '#b45309');
    graph.setAttribute('aria-label', `Configuration ${problem.name}: feasible region with five vertices; current simplex point (${stage.point.join(', ')}), profit €${stage.profit}`);
    feedback.textContent = controls.hidden ? 'Optimal: the z row has no negative coefficients.' : 'Choose an entering and leaving variable, then check your pivot.';
  }

  byId('check').addEventListener('click', () => {
    const stage = problems[Number(configuration.value) || 0].stages[step];
    if (entering.value !== stage.enter) {
      feedback.textContent = 'Choose the nonbasic variable with the most negative coefficient in the z row.';
    } else if (leaving.value !== stage.leave) {
      feedback.textContent = 'Use the smallest positive RHS-to-entering-column ratio to choose the leaving row.';
    } else {
      step++;
      render();
      feedback.textContent = `Correct: ${stage.explanation}` + (controls.hidden ? ' The final z row has no negative entries.' : '');
    }
  });
  byId('hint').addEventListener('click', () => { feedback.textContent = problems[Number(configuration.value) || 0].stages[step].hint; });
  configuration.addEventListener('change', () => { step = 0; render(); });
  byId('reset').addEventListener('click', () => { step = 0; render(); });
  render();
})();
</script>

**Background video:**

[Watch on YouTube](https://www.youtube.com/watch?v=9YKLXFqCy6E)

<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/9YKLXFqCy6E" title="Module 4 background video 1: Solving LPs by hand with the simplex method" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<script type="text/x-mathjax-config">
MathJax.Hub.Config({tex2jax: {inlineMath: [['$', '$']]}});
</script>
<script async src="https://cdn.jsdelivr.net/npm/mathjax@2/MathJax.js?config=TeX-AMS_HTML"></script>
