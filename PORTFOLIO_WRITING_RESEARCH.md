# Persuasive portfolio writing: narrative, evidence, and navigation

## The aim

A job-application portfolio is not a data sheet whose only job is to move facts
past an employer as quickly as possible. It should make a person want to keep
reading, help them understand how the work unfolded, and make the claims easy to
trust and verify.

The practical goal is **a followable story with clear ways in and out**:

- Narrative carries the reader through the problem, decisions, and consequences.
- Headings, short summaries, links, and occasional bullet lists let readers
  orient themselves or jump to what they need.
- Specific evidence earns authority; confident adjectives do not.

This is not a case for hiding key facts in long prose. It is a case for giving
the facts a human, memorable context.

## What the research suggests

### Stories can hold attention and influence interpretation

In four experiments, Green and Brock studied “transportation” into a narrative:
absorption involving attention, imagery, and feeling. Greater transportation
was associated with story-consistent beliefs and more favorable evaluations of
characters. This supports using a coherent account of events rather than
presenting disconnected claims.

**Limit:** These experiments studied public narratives, not engineering
portfolios or hiring outcomes. They do not prove that a particular portfolio
story will persuade a recruiter. Treat narrative as a promising way to make
work engaging and understandable—not as a guaranteed persuasion technique.

### Online readers scan, but scanning is not the only way they read

Nielsen Norman Group's review of eye-tracking research describes people
typically scanning online content, jumping between sections, and sometimes
reading linearly before switching to scanning. It recommends clear headings,
front-loaded structure, plain language, and formatting such as bullets to help
people find relevant content.

That is a reason to make a story navigable, not to flatten every page into
scannable fragments. Use headings that tell the reader what happened, and let
the story connect the sections.

### Credibility comes from verifiable detail

The Stanford Web Credibility Project's guidelines, based on several years of
research involving more than 4,500 people, recommend making claims easy to
verify and providing supporting sources where appropriate. Applied to a
portfolio, this means showing the work, explaining your part in it, and
supporting results with concrete evidence.

Prefer:

- “I built the flow-logging interface and tested it against the meter output.”
- A photograph, diagram, measurement, code excerpt, or test result that
  illustrates the claim.
- A clear distinction between your contribution and the team's.

Avoid unsupported claims such as “revolutionary,” “best-in-class,” or “highly
innovative.” If a result is qualitative, say what was observed and by whom;
don't invent a metric to make it sound stronger.

### Good structure helps more people follow the story

W3C's Web Accessibility Initiative explains that logical headings help people
orient themselves and navigate a page, including people using screen readers,
keyboard navigation, or cognitive accessibility tools. A clear structure is
therefore both a usability feature and a way to make the narrative easier to
enter.

## A useful story shape for a project

Use the sequence as a guide, not a rigid template. A short project may need only
a few paragraphs; a complex one may deserve a longer case study.

1. **Open with the interesting problem.** What needed to work, and what made it
   difficult or surprising?
2. **Set the scene.** Give the relevant context, constraints, timeline, and
   collaborators. Keep background that does not affect the story brief.
3. **Make your role clear.** State what you personally designed, built, tested,
   or decided—and what others contributed.
4. **Show the important decisions.** Explain the options, evidence, trade-offs,
   and why you chose a direction. A change of plan prompted by a test or
   unexpected result is often more revealing than a list of tools.
5. **Show the work.** Use photographs, diagrams, measurements, and short code
   excerpts as evidence. Introduce each artifact with what the reader should
   notice.
6. **Land the result.** Say what changed or what the system achieved. Give
   numbers only when you can explain what was measured and under what
   conditions.
7. **Reflect briefly.** What did you learn, what remains imperfect, or what
   would you try next? A specific, honest reflection signals judgment.

A compact narrative sentence pattern:

> The system needed to **[goal]**, but **[constraint or unexpected result]**.
> I **[decision/action]** because **[evidence or reasoning]**. This led to
> **[verified outcome]**. I was responsible for **[your contribution]**;
> **[other contribution]** was handled by **[person/team, if relevant]**.

Use this as a prompt, not boilerplate to paste into every post.

## Keep it personable without losing authority

- Write in the first person when describing your own choices: “I measured,” “I
  tried,” “I changed.” Use “we” for team outcomes, then clarify your part.
- Use concrete verbs and ordinary language. Explain specialist terms when a
  curious reader may not know them.
- Let personality come through in what you noticed, cared about, and learned.
  Warmth does not require jokes or a forced “brand voice.”
- Be candid about uncertainty and limitations. Distinguish what you know from
  what you infer.
- Keep claims proportionate to the evidence. Credit collaborators and cite or
  link material that is not yours.
- Avoid manufactured suspense, inflated headlines, and résumé-style strings of
  keywords. Curiosity should come from the real engineering question.

## Make the narrative easy to navigate

- Give every page one clear main heading, then use descriptive, logically
  nested section headings.
- Put a short, accurate summary near the start so readers can decide whether to
  continue.
- Use paragraphs for causal connections and decisions; use bullets for
  independent facts such as specifications, tools, or responsibilities.
- Make links descriptive, and provide obvious routes back to projects,
  journals, and contact details.
- Give images meaningful alternative text when they convey information. Use
  captions to explain what the image demonstrates, not merely repeat its
  filename.

### Code and technical artifacts

Show only code that helps explain a decision or demonstrates a relevant skill.
Use fenced code blocks with the correct language identifier for syntax
highlighting, for example:

````markdown
```python
def read_flow(sensor):
    return sensor.read()
```
````

Introduce the excerpt, identify the part worth noticing, and explain its role in
the larger system. Keep long listings, generated files, and unrelated setup
details out of the story; link to a repository or a longer technical appendix
when useful. Never publish credentials, private data, or code you do not have
permission to share.

## A quick editing test

For each project page, ask:

1. Can a reader tell what the challenge was from the opening?
2. Can they distinguish my work from the team's?
3. Is there at least one concrete decision and why it was made?
4. Does each major claim have visible evidence or a clear qualification?
5. Can someone scan the headings and still understand the sequence?
6. Does the page sound like a thoughtful person explaining real work, rather
   than a résumé trying to impress?

## Sources

- Green, M. C., & Brock, T. C. (2000). “The role of transportation in the
  persuasiveness of public narratives.” *Journal of Personality and Social
  Psychology*, 79(5), 701–721.
  [PubMed record](https://pubmed.ncbi.nlm.nih.gov/11079236/)
  · [DOI](https://doi.org/10.1037/0022-3514.79.5.701)
- Fogg, B. J. (2002). “Stanford Guidelines for Web Credibility.”
  [Stanford Web Credibility Project](https://credibility.stanford.edu/guidelines/index)
- Nielsen Norman Group. “How People Read Online: New and Old Findings.”
  [Article](https://www.nngroup.com/articles/how-people-read-online/)
- W3C Web Accessibility Initiative. “Page Structure Tutorial.”
  [Tutorial](https://www.w3.org/WAI/tutorials/page-structure/)
  · [Headings](https://www.w3.org/WAI/tutorials/page-structure/headings/)
