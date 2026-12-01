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

If we zoom in on the field of optimization, there are roughly two methodology classes we will study in this course: **exact solution methods** and **heuristics**. For exact methods, this course focuses on **(integer) linear programming**; for heuristics, we will study adaptive large neighborhood search and genetic algorithms.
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
Now, we have touched upon ILPs, but we also saw another methodology class: heuristics! What's actually the difference between those and exact methods? In the table below, I try to explain this more concretely:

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

<script type="text/x-mathjax-config">
MathJax.Hub.Config({tex2jax: {inlineMath: [['$', '$']]}});
</script>
<script async src="https://cdn.jsdelivr.net/npm/mathjax@2/MathJax.js?config=TeX-AMS_HTML"></script>
