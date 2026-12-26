---
title: RUP documentation and code, from any AI coding agent
description: Turn requirements into RUP documentation with your AI coding agent. The free edition covers the basics; rup-flow Pro covers the whole workflow, in both directions.
hide:
  - toc
---

<div class="site-hero" markdown>

<div class="site-hero__copy" markdown>

<p class="site-eyebrow">RUP documentation skill · rup-flow 1.0</p>

# Document your system and build it <span>from the same models</span>

<p class="site-lead">rup-flow teaches your AI coding agent to turn requirements
into RUP models and diagrams. The free edition covers the first disciplines.
rup-flow Pro covers the whole workflow, from requirements to code and from
legacy code back to models.</p>

<div class="site-actions" markdown>

[Get started](getting-started/index.md){ .md-button .md-button--primary }
[See what Pro adds](pro/index.md){ .md-button }

</div>

</div>

<div class="site-preview" markdown>

<div class="site-logo-row" markdown>

![rup-flow logo, an organization tree of boxes](../assets/brand/rup-flow-logo.png){ loading=eager }

<p>prompt to your agent</p>

</div>

```text
Use rup-flow to document this system in docs/rup, in English:
an online shop where customers place orders for products.
```

<p>what you get in docs/rup</p>

```text
README.md
00-domain-model/   dictionary, rules, diagram
01-requirements/   actors, requirements, use cases
02-analysis/       analysis classes
05-quality/        open questions
```

</div>

</div>

<div class="site-facts" markdown>

<div markdown>**MIT**<span markdown>License of the free edition</span></div>
<div markdown>**Node.js 18+**<span markdown>Docker only to draw diagrams</span></div>
<div markdown>**14 diagrams**<span markdown>3 free and 11 in Pro, [see them](diagrams/index.md)</span></div>
<div markdown>**Any agent**<span markdown>With a shell: [Claude, Codex, Gemini, Cursor and more](getting-started/compatible-agents.md)</span></div>

</div>

## Three steps

<div class="site-grid" markdown>

<div class="site-card site-step" markdown>

<span class="site-step-number">01 · Install</span>

### Add the skill

Unzip rup-flow into the skills folder of your agent.

[Install rup-flow](getting-started/installation.md)

</div>

<div class="site-card site-step" markdown>

<span class="site-step-number">02 · Ask</span>

### Describe your system

The agent asks only what it cannot know, then writes the documents.

[Write the first prompt](getting-started/first-documentation.md)

</div>

<div class="site-card site-step" markdown>

<span class="site-step-number">03 · Check</span>

### Render and verify

It draws the diagrams and runs `check` on structure, links and renders.

[Render and check](guides/render-and-check.md)

</div>

</div>

## One workflow, two editions

<p class="site-section-intro">Every page of this site says which edition it
describes. Pages and rows marked <span class="rup-pro-tag">Pro</span> belong to
rup-flow Pro; everything else is in the free edition.</p>

<div class="site-grid" markdown>

<div class="site-card site-card--linked" markdown>

### Free <span class="rup-free-tag">Free</span>

The simplified domain model, actors, requirements, use cases with their
specification statechart, analysis classes and open questions, drawn with
PlantUML. MIT licensed.

[Start with the free edition](getting-started/index.md)

</div>

<div class="site-card site-card--linked" markdown>

### Pro <span class="rup-pro-tag">Pro</span> { data-toc-label="Pro" }

The ranked domain model, fourteen diagram types, design, implementation and
traceability, code in both directions, themes, Mermaid, the interactive
explorer, stack packs, domain libraries and subagents.

[Explore Pro](pro/index.md)

</div>

<div class="site-card site-card--linked" markdown>

### Compared

Every diagram, document, workflow and tool, marked free or Pro.

[Compare the editions](pro/compare.md)

</div>

</div>

## Honest by construction

<div class="site-grid" markdown>

<div class="site-card" markdown>

### Every statement has a source

*Confirmed* by you, *observed* in code, *assumed* by the agent or *open* as a
question. An assumption is never written as a fact.

</div>

<div class="site-card" markdown>

### Unknown rules become questions

Missing business rules go to `open-questions.md` instead of being invented to
make a document look complete.

</div>

<div class="site-card" markdown>

### It says what it did not do

Diagrams are not called rendered or checked unless the render ran and the result
was looked at. Anything outside your edition is named, not improvised.

</div>

</div>

## The diagrams

<div class="rup-gallery" markdown>

<figure markdown>
![Simplified domain model (light)](../assets/gallery/light/domain-model-simple.svg#only-light){ loading=lazy }
![Simplified domain model (dark)](../assets/gallery/dark/domain-model-simple.svg#only-dark){ loading=lazy }
<figcaption><a href="diagrams/domain-model-simple/">Simplified domain model</a> <span class="rup-free-tag">Free</span></figcaption>
</figure>

<figure markdown>
![Analysis classes (light)](../assets/gallery/light/analysis-classes.svg#only-light){ loading=lazy }
![Analysis classes (dark)](../assets/gallery/dark/analysis-classes.svg#only-dark){ loading=lazy }
<figcaption><a href="diagrams/analysis-classes/">Analysis classes</a> <span class="rup-free-tag">Free</span></figcaption>
</figure>

<figure markdown>
![Design sequence (light)](../assets/gallery/light/sequence.svg#only-light){ loading=lazy }
![Design sequence (dark)](../assets/gallery/dark/sequence.svg#only-dark){ loading=lazy }
<figcaption><a href="pro/diagrams-design/">Design sequence</a> <span class="rup-pro-tag">Pro</span></figcaption>
</figure>

</div>

[Open the diagram catalogue](diagrams/index.md)

## Find your way

<div class="site-grid site-grid--two" markdown>

<div class="site-card" markdown>

### Guides

Document a system, change use cases, render diagrams and solve problems.

[Open the guides](guides/index.md)

</div>

<div class="site-card" markdown>

### Reference

Commands, configuration, folders, identifiers and provenance marks.

[Open the reference](reference/index.md)

</div>

<div class="site-card" markdown>

### Architecture

Structure, behaviour, editions, trust and delivery, with diagrams.

[Open the architecture](architecture/index.md)

</div>

<div class="site-card" markdown>

### Releases

Free `1.0` and Pro `1.2`: what changed and how versions map.

[Open the releases](releases/index.md)

</div>

</div>

<div class="site-callout" markdown>

**Current documentation:** this site describes rup-flow `1.0` (free) and rup-flow
Pro `1.2.0`. Use the version selector when you operate another release line so
commands and configuration match the skill you installed.
[How versions map](releases/versioning.md)

</div>
