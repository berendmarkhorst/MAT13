---
layout: page
title: Staff
description: Teacher and contact information for MAT13.
---

# Staff

## Teacher

{% assign instructors = site.staffers | where: 'role', 'Instructor' %}
{% for staffer in instructors %}
{{ staffer }}
{% endfor %}
