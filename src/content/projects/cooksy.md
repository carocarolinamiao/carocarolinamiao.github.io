---
title: "Cooksy: a cooking kit and app for teens"
summary: "A physical toolkit and a companion app that guide teenagers with little cooking experience through a recipe one step at a time, sized for their hands and redesigned for when those hands are messy."
role: "Human factors, CAD and UI design (team of two, with Jenny Li)"
timeline: "Spring 2026"
context: "ENP 64 Methods for Human Factors Engineering, Tufts"
tools: ["AutoCAD", "Figma"]
order: 5
cover: "/images/work/cooksy/cooking-mode.webp"
coverAlt: "Four Cooksy cooking mode screens, each showing one step with a photo and a tip"
---

## My part

This was a two-person project with Jenny Li. I was responsible for:

- **The task flow** and **user needs and requirements**: turning research into what the design had to do
- **All human factors work on the physical kit**: anthropometric, musculoskeletal and biomechanical, and injury prevention considerations
- **The AutoCAD model** of the kit
- **UI design**, together with Jenny
- **The project’s synthesis**: key challenges, design direction shifts, future direction and reflection

## The problem

Many high school students want to cook for themselves, but they find it complex, slow and a little scary. Most of what they learn comes from short cooking videos, which are quick and visual but skip structure. People following them lose their place, miss steps, and get the timing wrong.

We reframed cooking as a guided, step-by-step experience, supported on two sides: **tools** that are safer and easier to control, and **an app** that only ever asks you to do one thing at a time.

## Research

We started with informal observation and a task analysis that split cooking into preparation, cooking and cleanup. Then we interviewed two high school students with very little cooking experience.

Their answers were remarkably consistent:

- They learn from video, and lose track of the steps when they follow a full recipe.
- Timing and sequence are the hardest part: when to start the next thing while something else is cooking.
- Knives and the stove make them nervous.
- They want recipes that are short and need few tools, especially in a dorm.

Each finding became a design idea. Losing track turned into a **cooking mode with one step per screen**. Fear of tools turned into **safety tips and safer tools**. Short attention turned into **categories like “15 min Meal” and “Beginner.”**

I turned the research into the project’s requirements: step-by-step guidance that never leaves users wondering what’s next, tools that are safe to use without prior skill, support for timing and sequence, a lower cognitive load, and feedback that builds confidence. Then I mapped the task flow around one simple rule: one step at a time.

<figure>
  <img src="/images/work/cooksy/task-flow.webp" alt="Task flow from opening the app through cooking mode to the completion screen" loading="lazy" />
  <figcaption>The task flow is deliberately linear, so users always know where they are and what comes next.</figcaption>
</figure>

## The physical kit

I looked at the kit through three human factors lenses:

- **Anthropometrics.** Teens often have smaller hand spans and less grip strength than adults. I used anthropometric data to size handle diameters, the spacing inside the kit and the container itself, and made measurement markings large enough to read at a glance.
- **Biomechanics.** Beginners tend to bend their wrists awkwardly or push too hard, especially with knives and measuring tools. Handles are shaped to keep the wrist neutral, and cutting tools are designed for smooth motion instead of force.
- **Injury prevention.** Non-slip materials prevent drops, cutting tools have rounded tips and controlled edges, and color-coded boards help prevent cross-contamination.

<figure>
  <img src="/images/work/cooksy/sketch.webp" alt="Hand sketch of the kit contents with annotations for non-slip handles and rounded tips" loading="lazy" />
  <figcaption>Early sketch of the kit contents.</figcaption>
</figure>

<figure>
  <img src="/images/work/cooksy/cad.webp" alt="AutoCAD model of the kit container with tools laid out inside" loading="lazy" />
  <figcaption>I modeled the kit in AutoCAD to check proportions and whether every tool is easy to reach, adjusting dimensions from the anthropometric data.</figcaption>
</figure>

## The app

The app is warm and food-colored, but quiet, “cute but not childish,” because beginners need clarity more than decoration. The home screen helps you pick something achievable, the recipe page gets you ready, and cooking mode walks you through it.

<figure>
  <img src="/images/work/cooksy/home.webp" alt="Cooksy home screen with Today’s Pick, category filters and a weekly challenge" loading="lazy" />
  <figcaption>Home: quick filters like “15 min Meal” and “Beginner,” plus a weekly challenge for motivation.</figcaption>
</figure>

## Testing and redesign

We tested the Figma prototype with a 16-year-old high school student with limited cooking experience, using think-aloud. She walked through a full recipe, imagining that she was cooking as she went.

She found the step-by-step structure approachable. But she pointed out something we had missed: **her hands would be wet or oily.** Tapping “Next” mid-recipe isn’t realistic. She also felt the timer was disconnected from the steps, and that some screens showed too much at once.

That changed the direction of the design. We added **voice control** (“Next step,” “Repeat step,” “Start timer”), and made the timer **context-aware**: it appears with a suggested duration only on steps that need one, and stays out of the way everywhere else.

<figure>
  <img src="/images/work/cooksy/redesign-voice.webp" alt="Before and after cooking mode screens, the after version adding a voice control button" loading="lazy" />
  <figcaption>Before and after: a voice control bar so users can move through steps without touching the screen.</figcaption>
</figure>

<figure>
  <img src="/images/work/cooksy/redesign-timer.webp" alt="Before and after screens showing a suggested 2:00 timer appearing on a timed step" loading="lazy" />
  <figcaption>A suggested timer appears only on steps that need one.</figcaption>
</figure>

## Reflection

At the start we kept adding features. Testing taught us that for beginners, more features don’t automatically mean a better experience, especially in a kitchen, where attention is split and hands are busy.

It also showed me why physical and digital design belong together. The interface problem we found, messy hands, was really a physical problem, and modeling the kit in AutoCAD made us think in real sizes and real reach. Next, we’d test with more teens and in an actual kitchen.
