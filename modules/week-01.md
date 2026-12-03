---
layout: page
title: "Module 1"
parent: Calendar
nav_order: 1
---

# Module 1: What is mathematical optimization?

Welcome to the world of mathematical optimization! In this course, you will learn all the ins and outs of modeling and solving real life decision problems. But before that, let's zoom out a bit: In the map below, you can see *The Map of Mathematics*, which covers many different fields, such as linear algebra, combinatorics, and computer science. Obviously, we will study *optimization*, but you should know that this field is also related to the aforementioned (and many more) fields.

![The Map of Mathematics, showing how different areas of mathematics connect](https://live.staticflickr.com/272/32264483720_c51bdde679_b.jpg)

*The Map of Mathematics by [Dominic Walliman](https://www.flickr.com/photos/95869671@N08/32264483720/).*

An **optimization problem** asks us to choose the best option from the options we are allowed to take. We describe the choices with **decision variables**, the rules with **constraints**, and what “best” means with an **objective**. [Google's introduction to optimization](https://developers.google.com/optimization/introduction/python#what_is_an_optimization_problem) explains these ideas with a delivery example. For now, you can forget about these terms: They will become more clear while going through this module.

If we zoom in on the field of optimization from the map above, there are two methodology classes for optimization problems that we will study in this course: **exact solution methods** and **heuristics**. For exact methods, this course focuses on **(integer) linear programming**; for heuristics, we will study adaptive large neighborhood search and genetic algorithms.
Other exact methods include:

- **Dynamic programming:** break a problem into smaller, related problems.
- **Constraint programming:** search for solutions that satisfy a set of rules.
- **Exhaustive enumeration:** check every possible solution.

For this course, these methods are out of scope, but you can keep them in mind when you're working at a company or any other kind of organization (or have to write a master's thesis).

Now, let's dive right in. Assume we encounter an optimization problem in real life: What are the first steps you should take?

## Five questions that will help you model integer linear programs better

<details markdown="block">
<summary>Optional: how to read the notation</summary>

The investment example below has seven options, numbered 1 to 7. Here is how to read the symbols used in its model:

- $I=\lbrace1,2,\ldots,7\rbrace$ is the **set** of investments: simply the collection of options we can choose from.
- $i\in I$ reads “$i$ is in $I$.” It means $i$ is one of those seven investments. For example, $3\in I$.
- $c_i$ is the cash needed for investment $i$. The small $i$ tells us which investment we mean. For investment 1, $c_1=5{,}000$ euros.
- $x_i$ records our choice: $x_i=1$ means we select investment $i$, and $x_i=0$ means we do not. Writing $x_i\in\lbrace0,1\rbrace$ says these are the only two choices.
- $\forall i\in I$ reads “for every investment.” For example, $x_i\in\lbrace0,1\rbrace\ \forall i\in I$ says that every investment is a yes-or-no choice.
- $\sum_{i\in I}c_i x_i$ means “add up the cash needed for the investments we select.” If we choose 1, 2, and 5, the total is $5{,}000+2{,}500+7{,}000=14{,}500$ euros.
- $\leq$ means “at most.” So $\sum_{i\in I}c_i x_i\leq b$ says the total cannot exceed the budget $b$.

</details>

The following story is from my Medium post, [Five questions that will help you model integer linear programs better](https://medium.com/data-science/five-questions-that-will-help-you-model-integer-linear-programs-better-3256731a258c) (TDS Archive, September 22, 2021). The investment example and mathematical formulation are from a course by R. Roberti at VU Amsterdam.

You might have heard about classical mathematical problems, such as the Travelling Salesman Problem or the 0/1 Knapsack problem. There are several options to solve such optimization problems, but the most basic one is trying to find the exact solution. For this purpose, most mathematicians apply integer linear programming, ILP in short. When I was introduced to this in a university course, it was very confusing. Usually the professor would give us an elaborate problem statement, which could be boiled down to an ILP containing less than ten lines. The trick is to make the conversion from such a real-life problem to a mathematical model. Together with my classmates I found it quite challenging to do so. Fortunately, along the way we developed a list of five questions which enabled us to analyse the problem in a structured way. Even more: it made writing down the actual model much easier. In this article I will explain this approach in detail in order to help you with modelling your next ILP. This will be done by applying it immediately to a real-life problem: the 0/1 Knapsack problem. To start, here are the five questions:

1. What are the sets?
2. What are the parameters?
3. What are the decision variables?
4. What is the goal of the optimization?
5. What are the constraints that I should keep in mind?

### Problem statement

An investor is considering seven investments. The cash required and the net present value (NPV) per investment are:

$$
\begin{array}{c|r|r}
\text{Investment} & \text{Cash required (EUR)} & \text{NPV (EUR)} \\
\hline
1 & 5{,}000 & 16{,}000 \\
2 & 2{,}500 & 8{,}000 \\
3 & 3{,}500 & 10{,}000 \\
4 & 6{,}000 & 19{,}500 \\
5 & 7{,}000 & 22{,}000 \\
6 & 4{,}500 & 12{,}000 \\
7 & 3{,}000 & 7{,}500
\end{array}
$$

The investor has €15,000 available and wants to invest in such a way that the total NPV gets maximized without exceeding the available cash. An investment can either be taken or not, but not partially. The question to you is: *which investments should be bought?*

### Sets

In essence, a **set** is a collection of elements. Elements can be literally anything: cities, patients, trucks, you name it. Usually, it becomes clear what the sets are when reading the problem statement. In this case the table shows a collection of investments, so that will be our set. We will refer to this set with the letter $I$.

### Parameters

A **parameter** contains a specific value, usually connected to one of the sets. In our case it is the cash required and the NPV of each investment, which will be denoted as $c_i$ and $npv_i$ respectively. Note that the subscript $i$ specifies the investment for $c$ and $npv$. Finally, there is a parameter that is not connected to one of the sets, but is nevertheless quite important: the investment budget $b$.

### Decision variable

The **decision variable** is, as the name already suggests, a variable that can be altered by the decision maker. In ILPs this is done in such a way to maximize (or minimize) the objective function. So, you should look for choices that should be made by you, according to the problem statement. In our example, it is stated in the very last sentence of the problem: which investments should be bought? Mathematically, we use the **binary variable** $x_i$ to indicate whether investment $i$ is bought (1) or not (0).

### Goal

The goal of a mathematical model is usually quantified with an **objective function**. It is common to maximize this function, but minimization comes down to the same idea. The goal of our example is to maximize the NPV of the investor's portfolio. For each investment, it should be determined if it is bought or not, and if so, we should add the corresponding NPV to our total revenue. This is done in line (1a) below: it sums over all investments and multiplies the decision variable $x_i$ with the parameter $npv_i$. After all, if $x_i$ equals 0, nothing gets added, but it does when $x_i$ equals 1. Note that $\max$ is written before the objective function, making clear that the goal is maximization.

### Constraints

If there were no **constraints** (restrictions), the ILP with only line (1a) would decide to go for all investments. However, this is not the case: there is a cash budget $b$ that cannot be exceeded. So, the cash required for all the investments made cannot be bigger than $b$. Similar to line (1a), the total cash required is computed with a summation over all investments and a multiplication between the decision variable $x_i$ and the parameter $c_i$.

### In mathematical notation

$$
\begin{aligned}
\max\quad & \sum_{i\in I} npv_i x_i && \text{(1a)} \\
\text{s.t.}\quad & \sum_{i\in I} c_i x_i \leq b && \text{(1b)} \\
& x_i \in \{0,1\} \quad \forall i\in I && \text{(1c)}
\end{aligned}
$$

The last line, (1c), is called the **integrality constraint** and tells us what kind of values the decision variable can get. In this case it is a binary variable, because we are solving the 0/1 Knapsack problem.

### But what about the investor?

Having transferred the problem statement into an actual ILP, you might wonder what the solution of this Knapsack problem is. Ideally, you would select investments 1, 2, and 5, which require €14,500 (leaving €500 as a leftover) and have a total NPV of €46,000.

### For next time

What I would like you to take home is the structured approach that we followed. Try to ask yourself these five questions every time you read a problem statement. If you have done this a couple of times, it will become much easier to model more complex ILPs and to analyse them. So next time you come across a Travelling Salesman Problem, Knapsack problem, or Set Cover, you know what to do!

## Coming back to our two methodology classes
Now, we have touched upon ILPs, but we also saw another methodology class: heuristics! A **heuristic** is a practical method for finding a good solution to an optimization problem. It uses rules to guide the search, but usually cannot guarantee that the solution it finds is the best possible. What's actually the difference between heuristics and exact methods? In the table below, I try to explain this more concretely:

$$
\begin{array}{l|l|l}
 & \text{Exact methods (ILPs)} & \text{Heuristics} \\
\hline
\text{Aim} & \text{Find the best solution} & \text{Find a good solution} \\
\text{Proof} & \text{Can prove it is best} & \text{Usually cannot prove it} \\
\text{Hard problems} & \text{May take a long time} & \text{Often useful sooner} \\
\text{In this course} & \text{(Integer) linear programming} & \text{ALNS, genetic algorithms}
\end{array}
$$

What does *best* mean here? Let's use the investment problem from above to introduce a few terms. First, which choices are allowed by the budget?

- A **feasible solution** follows all the rules, including the €15,000 budget.
- An **infeasible solution** breaks at least one rule. Investments 1, 4, and 5 cost €18,000, which is €3,000 over budget.
- **Slack** is the amount left before a limit is reached. Investments 1, 2, and 5 cost €14,500, leaving €500 of budget slack.
- A **binding constraint** is a limit reached exactly. Investments 1, 5, and 7 use all €15,000. This portfolio is feasible, but its €45,500 NPV is below the best portfolio's €46,000.

![Cash needed for three investment portfolios compared with the €15,000 budget: one leaves €500, one uses the budget exactly, and one exceeds it by €3,000]({{ '/assets/images/investment-budget-examples.svg' | relative_url }})

*The dashed line is the €15,000 budget. The bars show cash required, not NPV. A portfolio that uses the whole budget is not necessarily the best one.*

Among the feasible choices, how do we decide which is best?

- The **global optimum** is the feasible choice with the highest NPV.
- A **local optimum** looks best among choices that differ only a little, but there may be a better choice elsewhere.

![A lower local peak and a higher global peak on a graph of solution value]({{ '/assets/images/global-local-optima.svg' | relative_url }})

*In this sketch, higher points are better. The local peak beats nearby choices and the global peak beats every choice shown.*

Here is what that means for the investment problem. Each square is one investment; a filled square means we select it.

![Two rows of seven investments comparing a local choice worth €45,500 with the global choice worth €46,000]({{ '/assets/images/investment-local-global.svg' | relative_url }})

The top choice cannot be improved by changing just **one** investment: adding one breaks the budget, and removing one lowers the NPV. It is a *local* optimum for that kind of change. The bottom choice has a higher NPV and still fits the budget. It is the *global* optimum. An exact solver can prove that no feasible choice is better; a heuristic might find it but usually cannot prove it is best.

## Tutorial exercises

Work in pairs and try each exercise before opening its answer. Use the seven-investment table above unless an exercise gives different data. No solver or programming is needed.

### 1. Check four portfolios

Each row below is a portfolio; a filled square means that investment is selected. For A, B, C, and D, calculate the cash required and total NPV. Is each one feasible? How much budget is left, or how far over budget is it? Which choice makes the budget constraint binding?

![Four portfolios A to D shown as seven yes-or-no investment squares each: A selects 1, 2, 5; B selects 1, 5, 7; C selects 1, 4, 5; D selects 1, 3, 4]({{ '/assets/images/tutorial-portfolio-choices.svg' | relative_url }})

<details markdown="block">
<summary>Show answer to exercise 1</summary>

- **A (1, 2, 5):** €14,500 cash; €46,000 NPV; feasible with €500 slack.
- **B (1, 5, 7):** €15,000 cash; €45,500 NPV; feasible with no slack. The budget constraint is **binding**.
- **C (1, 4, 5):** €18,000 cash; €57,500 NPV; infeasible because it exceeds the budget by €3,000.
- **D (1, 3, 4):** €14,500 cash; €45,500 NPV; feasible with €500 slack.

![Cash bars for portfolios A, B, and C compared with the €15,000 budget]({{ '/assets/images/investment-budget-examples.svg' | relative_url }})

*The bars show A, B, and C in order. D uses the same €14,500 as A, but has a lower NPV.*

The highest NPV in this list belongs to an infeasible portfolio, so it cannot be chosen.

</details>

### 2. Escape a local optimum

Return to portfolio D (investments 1, 3, and 4) in exercise 1. Suppose a **small change** means adding **one** investment or removing **one** investment. Can such a change improve its NPV without breaking the budget? Then compare D with portfolio A (investments 1, 2, and 5). Which investments must change to get from D to A, and how much higher is A's NPV?

<details markdown="block">
<summary>Show answer to exercise 2</summary>

D costs €14,500, so only €500 remains. Every unselected investment costs at least €2,500, so adding one breaks the budget. Removing one lowers NPV because every investment has a positive NPV. D is therefore a **local optimum** for this particular kind of small change.

To reach A, remove investments 3 and 4 and add 2 and 5: four yes-or-no choices change. A also costs €14,500, but its NPV is €46,000, which is €500 higher than D's €45,500. A is the **global optimum**.

![Portfolio D as the local choice and portfolio A as the global choice, showing which investments are selected]({{ '/assets/images/investment-local-global.svg' | relative_url }})

</details>

### 3. Try a quick decision rule

Start with the investment with the highest individual NPV. Then consider the remaining investments in descending NPV order, taking each one if it fits the remaining budget. Which investments do you get? Compare their total NPV with the best portfolio shown above. What does this tell you about this **heuristic**?

![Flow diagram: rank investments by NPV, check whether the next fits, take or skip it, then repeat]({{ '/assets/images/tutorial-heuristic-steps.svg' | relative_url }})

<details markdown="block">
<summary>Show answer to exercise 3</summary>

The rule first takes investment 5 (€7,000 cash; €22,000 NPV), then investment 4 (€6,000 cash; €19,500 NPV). No other investment fits in the remaining €2,000. The result is €41,500 NPV, compared with €46,000 for investments 1, 2, and 5. This quick rule finds a feasible choice, but it misses the best one.

![Bar chart comparing the quick rule's €41,500 NPV with the best portfolio's €46,000 NPV]({{ '/assets/images/tutorial-heuristic-result.svg' | relative_url }})

</details>

### 4. Model a new investment problem

This exercise adapts [Problem 2(a) of MIT's *Optimization Methods in Management Science* Problem Set 6](https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/b51c63cf525ac23357d8f40661b2bb9a_MIT15_053S13_ps6.pdf#page=2). The cash budget is 28; cash and NPV use the same units in the table.

$$
\begin{array}{c|rrrrrr}
\text{Investment} & 1 & 2 & 3 & 4 & 5 & 6 \\
\hline
\text{Cash required} & 10 & 14 & 8 & 6 & 12 & 8 \\
\text{NPV} & 33 & 45 & 25 & 17 & 39 & 23
\end{array}
$$

Answer the five modelling questions from the story: What are the set, parameters, decision variables, objective function, and constraints? Write a model that chooses whole investments to maximize total NPV without exceeding the budget.

<details markdown="block">
<summary>Show answer to exercise 4</summary>

The set is $I=\{1,2,3,4,5,6\}$. The parameters are each investment's cash required and NPV, plus the budget of 28. Let $x_i=1$ if investment $i$ is selected and $x_i=0$ otherwise. The objective is total NPV; the budget and yes-or-no choices are the constraints:

$$
\begin{aligned}
\max\quad &33x_1+45x_2+25x_3+17x_4+39x_5+23x_6 \\
\text{s.t.}\quad &10x_1+14x_2+8x_3+6x_4+12x_5+8x_6\leq 28, \\
&x_i\in\{0,1\}\quad\text{for every }i\in I.
\end{aligned}
$$

</details>

### 5. Add business rules

Inspired by [Problem 1(b–e) in the University of Washington's *Modeling Integer Programming Problems* problem set](https://sites.math.washington.edu/~burke/crs/409/hw/hw1_models.pdf#page=1). Return to our original seven investments. Write one constraint for each rule:

1. Investments 1 and 3 cannot both be selected.
2. Investment 4 may be selected only if investment 2 is also selected.
3. Select at least one of investments 2, 3, and 7.
4. Select investments 1 and 5 together, or select neither of them.

![Four investment rules: 1 and 3 cannot be together; 4 requires 2; choose at least one of 2, 3, 7; choose 1 and 5 together or neither]({{ '/assets/images/tutorial-business-rules.svg' | relative_url }})

Do investments 1, 2, and 5 satisfy all four rules? Which rules do investments 1, 3, and 4 satisfy?

<details markdown="block">
<summary>Show answer to exercise 5</summary>

The four constraints are:

$$
\begin{aligned}
x_1+x_3 &\leq 1 &&\text{(Rule 1)} \\
x_4 &\leq x_2 &&\text{(Rule 2)} \\
x_2+x_3+x_7 &\geq 1 &&\text{(Rule 3)} \\
x_1 &= x_5 &&\text{(Rule 4)}
\end{aligned}
$$

$$
\begin{array}{c|cccc}
\text{Portfolio} & \text{Rule 1} & \text{Rule 2} & \text{Rule 3} & \text{Rule 4} \\
\hline
\{1,2,5\} & \text{Yes} & \text{Yes} & \text{Yes} & \text{Yes} \\
\{1,3,4\} & \text{No} & \text{No} & \text{Yes} & \text{No}
\end{array}
$$

Investments 1, 3, and 4 satisfy Rule 3 because they include investment 3. They violate the other three rules.

</details>

### Discuss together

Why can a portfolio with a higher NPV still be unacceptable? Does spending the entire budget guarantee the best NPV? Why does the quick rule in exercise 3 not prove that its answer is optimal?

<details markdown="block">
<summary>Show discussion points</summary>

The €57,500 portfolio in exercise 1 exceeds the budget. The portfolio that spends exactly €15,000 has a lower NPV than the best one, which leaves €500 unused. The quick rule checks just one sequence of choices; it does not compare every feasible portfolio.

</details>

<script type="text/x-mathjax-config">
MathJax.Hub.Config({tex2jax: {inlineMath: [['$', '$']]}});
</script>
<script async src="https://cdn.jsdelivr.net/npm/mathjax@2/MathJax.js?config=TeX-AMS_HTML"></script>
