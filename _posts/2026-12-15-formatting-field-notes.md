---
layout: post
title: "Formatting Field Notes: A Markdown Test"
date: 2026-12-15
published: false
featured: false
description: "A local preview of post formatting, navigation, images, code, and maths."
math: true
---

This is a **formatting test**, not a project story. It is intentionally
unpublished so it can be previewed locally without appearing on the live site.
The underlined heading, Python code, first photo, and blockquote demonstrate
optional animations. Scroll away from an example and back to replay it.

> **Jump to a section**
>
> - [Headings and inline formatting](#headings-and-inline-formatting)
> - [Lists](#lists)
> - [Tables](#tables)
> - [Code and syntax highlighting](#code-and-syntax-highlighting)
> - [Mathematics](#mathematics)
> - [Images: sizing and alignment](#images-sizing-and-alignment)
> - [UI screenshots](#ui-screenshots)
> - [Image collage](#image-collage)
> - [Photo carousel](#photo-carousel)
> - [Annotated photo](#annotated-photo)
> - [Links, notes, and footnotes](#links-notes-and-footnotes)
> - [Horizontal rule](#horizontal-rule)
{: .post-toc role="navigation" aria-label="On this page"}

## Headings and inline formatting {#headings-and-inline-formatting}
{: .pencil-underline}

This is a second-level heading. It should read as the main section heading
within a post.

### A third-level heading

Use **bold** for emphasis, *italics* for a title or a gentle aside, and
`inline code` for a short identifier. This is ~~strikethrough~~ text. Here is a
[link to the Journals page]({{ '/journals/' | relative_url }}).

#### A fourth-level heading

This smaller heading is included to compare the visual hierarchy. Avoid
skipping heading levels just to get a particular font size.

##### A fifth-level heading

This is a more detailed subsection.

###### A sixth-level heading

This is the smallest heading level.

## Lists {#lists}

An unordered list works well for related facts:

- The example is deliberately small.
- Each item can stand alone.
  - Nested items show a relationship.
  - Keep nesting shallow.

An ordered list gives a sequence:

1. State the problem.
2. Explain the decision.
3. Show the result.

Task lists and strikethrough are GitHub-Flavored Markdown features:

- [x] Check a completed item.
- [ ] Show an incomplete item.

## Tables {#tables}
### More headings
#### Even more headings
##### So many!

Tables are useful when the reader needs to compare values, not for long prose.
This sample also tests alignment and narrow-screen overflow.

| Property | Example value | Notes |
|:--|--:|:--:|
| Flow rate | 1.25 L/min | Left aligned |
| Sample count | 64 | Right aligned |
| Status | **Measured** | Centered |

## Code and syntax highlighting {#code-and-syntax-highlighting}

The language after the opening fence tells the highlighter how to colour the
code. These short snippets are illustrative, not taken from a project.

```python
def flow_error(target_l_min: float, measured_l_min: float) -> float:
    return target_l_min - measured_l_min
```
{: .typing-code}

```c
float flow_error = target_flow - measured_flow;
```

Use a short excerpt, explain what matters, and link to the full implementation
if a reader needs more context.

## Mathematics {#mathematics}

Inline math: the relationship between flow, area, and velocity is
$Q = A v$.

Display math:

$$
\Delta P = Q R
$$

GitHub Pages does not render these expressions by itself. This test post opts
into MathJax; the optional script in the post layout handles rendering.

## Images: sizing and alignment {#images-sizing-and-alignment}

Markdown images are responsive by default. Kramdown attribute lists let you
set a width or add CSS classes without writing an HTML image tag.

**Set a fixed width** (the site's `max-width: 100%` keeps it inside the post):

![A mini pump, shown at a fixed width](../images/mini_pump_side.JPEG){: width="320"}
{: .taped-photo}

**Use a size and alignment class** for reusable styles:

![The inside of a mini pump, centered at medium size](../images/inside_mini_pump.JPEG){: .post-image-medium .post-image-center}

![A mini pump in action, aligned right at small size](../images/mini_pump_in_action.JPEG){: .post-image-small .post-image-right}

Available demo classes: `.post-image-small`, `.post-image-medium`,
`.post-image-wide`, `.post-image-center`, `.post-image-left`, and
`.post-image-right`. Combine one size class with one alignment class. The
image's alt text should describe useful visual information.

For a simple caption, put an italic paragraph below an image:

![A small pump assembly on the workbench](../images/mini_pump.JPEG){: width="360" .post-image-center}

*A caption can explain what the image demonstrates.*
{: .post-caption}

## UI screenshots {#ui-screenshots}

The browser-style frame separates an interface from the paper-framed photos.
This example uses a photograph of a monitor; select it to open the full-size image.

[![A monitor showing the weight-logging interface and a downward-trending graph](../images/weighing_software.JPEG)](../images/weighing_software.JPEG){: aria-label="Open the full-size photo of the weight-logging interface"}
{: .ui-screenshot}

*The weight-logging interface, photographed on the monitor.*
{: .post-caption}

## Image collage {#image-collage}

These photographs keep their original proportions and rearrange to fit the
available width. The final image uses the optional `collage-wide` class.
Copy `_includes/collage-example.md` into a post and replace the image paths,
descriptions, and captions with your own.

* ![Side view of a mini pump](../images/mini_pump_side.JPEG)

  The pump from the side

* ![Inside the mini pump](../images/inside_mini_pump.JPEG)

  A look inside

* {: .collage-wide} ![The mini pump in action](../images/mini_pump_in_action.JPEG)

  The pump in action
{: .post-collage aria-label="Mini pump photographs"}

## Photo carousel {#photo-carousel}

Use the sticker arrows to browse these photographs. Their captions change with
them, and without JavaScript all the photos remain visible.

* ![Side view of a mini pump](../images/mini_pump_side.JPEG)

  The pump from the side

* ![Inside the mini pump](../images/inside_mini_pump.JPEG)

  A look inside

* ![The mini pump in action](../images/mini_pump_in_action.JPEG)

  The pump in action
{: .photo-carousel aria-label="Mini pump photographs"}

## Annotated photo {#annotated-photo}

The numbered markers link to notes below the image. The notes remain visible
even when JavaScript is unavailable.

![Side view of a mini pump](../images/mini_pump_side.JPEG){: .annotated-photo}

1. {: data-x="32" data-y="38"} A detail near the left of the photo.
2. {: data-x="70" data-y="60"} Another detail on the right.
{: .photo-notes}

## Links, notes, and footnotes {#links-notes-and-footnotes}

> Blockquotes can set off a note, a short quotation, or a useful observation.
> Keep them brief so they remain distinct from the main story.
{: .taped-note}

This sentence has a source note.[^example]

[^example]: Footnotes are useful for details that matter but would interrupt
    the main narrative. Check their appearance in the local preview.

## Horizontal rule {#horizontal-rule}

Three hyphens on a line of their own create a divider:

---

The site's post styling turns it into a hand-drawn line.
