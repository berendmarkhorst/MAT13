---
layout: page
title: Calendar
description: Listing of course modules and topics.
---

# Calendar

Each week covers one module. Modules 2–5 focus on exact methods, and Modules 7–10 focus on heuristic methods. Lectures introduce the ideas; practicals apply them by hand or in Python, as appropriate.

{% for module in site.modules %}
{{ module }}
{% endfor %}
