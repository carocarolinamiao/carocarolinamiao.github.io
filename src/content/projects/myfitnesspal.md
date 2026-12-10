---
title: "MyFitnessPal: from usability findings to redesign"
summary: "I evaluated MyFitnessPal’s website, found where a first-time visitor got lost or saved the wrong data, and redesigned four pages so that every change answers a specific finding."
role: "Solo: evaluation, test plan, redesign"
timeline: "Oct – Nov 2026"
context: "ENP 166 User Interface Design, Tufts"
tools: ["Figma", "Heuristic evaluation", "Think-aloud analysis"]
order: 3
cover: "/images/work/myfitnesspal/homepage.webp"
coverAlt: "Original MyFitnessPal homepage beside the redesigned version"
---

## The problem

MyFitnessPal is one of the best-known nutrition trackers, but its website asks a lot of a first-time visitor. I wanted to know where someone who has never used it gets stuck: while trying to learn what it is, while signing up, and while logging their first entries.

The worst failures aren’t the ones where a person gives up. In a tracking product, a quieter failure is worse: someone *thinks* they finished a task, but the record they saved is wrong.

## Research

I analyzed a recorded think-aloud pilot session with one first-time participant, then explored the site myself for a short expert review.

From the session I documented **nine problems**. Four of them shaped the rest of the project:

- **Exploring turned into registering.** While trying to learn about the service, the participant ended up on screens asking for personal information. She called the questions invasive. She wasn’t interested enough yet to share them.
- **The first screen looked like the whole page.** Looking for prices, she clicked “Start for Free” because it seemed like the only way forward. She found the content below only after the moderator prompted her.
- **Pricing was hidden behind a guess.** She considered logging in just to find the cost, and finally located it under “Premium,” rating the search 4 out of 7.
- **A wrong entry was saved without anyone noticing.** Asked to log a 30-minute bike ride, she read “How long?” as distance and typed 10, thinking of miles. The site saved 10 minutes. She believed she was done until the moderator pointed it out.

My expert review added four more issues, including an account entry point shown only as an icon, a printable diary with no way back, and a food-entry edit function hidden behind clicking the food’s name.

## Test plan

A single pilot can show *where* problems are, but not how common they are. So I wrote a plan for a larger study: two rounds of moderated think-aloud testing with eight new participants each, on the mobile app, with a deliberate mix of ages and tech experience (judged separately, not assumed from age).

The tasks cover the main journey, from telling free features apart from paid ones to logging a bike ride and checking that the saved duration is right. Beyond completion and time on task, the plan compares each saved entry with what the scenario asked for, so unnoticed errors like the 10-minute ride get counted, not missed.

## Redesign

I redesigned four pages in Figma. Each change points back to a finding, and I kept a separate note of the changes that came from my own review rather than from the test.

<figure>
  <img src="/images/work/myfitnesspal/homepage.webp" alt="Original homepage and redesigned homepage side by side" loading="lazy" />
  <figcaption>Homepage. A shorter hero lets the next section peek into view. “Features,” “Learn” and “Plans &amp; Pricing” give visitors a way to explore before signing up, and the icon-only account button becomes separate “Log In” and “Sign Up” labels.</figcaption>
</figure>

**Homepage.** I shortened the hero so the start of the next section is visible, which signals that the page keeps going. Labeled navigation separates *learning about the product* from *creating an account*, and pricing gets its own link instead of hiding under “Premium.”

<figure>
  <img src="/images/work/myfitnesspal/add-exercise.webp" alt="Original and redesigned Add Exercise form" loading="lazy" />
  <figcaption>Add exercise. “How long?” becomes “Duration (minutes)” with a line that says “Enter time spent exercising, not distance,” and a summary appears before the entry is saved.</figcaption>
</figure>

**Add exercise.** This page targets the saved-wrong-duration error. The label now names the unit, a short instruction rules out distance, and units can be changed right in the form instead of in Settings. A summary of activity, speed and duration appears above “Add Exercise,” which gives people one more chance to catch a mistake. I also highlighted the selected search result and renamed the confusing path to “Add a custom exercise.”

<figure>
  <img src="/images/work/myfitnesspal/food-diary.webp" alt="Original and redesigned Food Diary" loading="lazy" />
  <figcaption>Food diary. Visible Edit and Remove links, labeled amount and unit columns, and a calorie subtotal for each meal.</figcaption>
</figure>

**Food diary.** Editing no longer depends on knowing that a food’s name is clickable: each row has visible “Edit” and “Remove” links, with amount, unit and meal grouped in one edit area. I moved “Complete Today’s Diary” below water and notes, so the day isn’t marked finished before those sections are done.

<figure>
  <img src="/images/work/myfitnesspal/printable-diary.webp" alt="Original and redesigned printable diary page" loading="lazy" />
  <figcaption>Printable diary. A “Back to Food Diary” link and a visible “Print Report” button.</figcaption>
</figure>

**Printable diary.** A labeled way back to the diary, plus a print button, so the page’s main action doesn’t require digging through browser menus.

## Reflection

The finding I keep coming back to is the 10-minute bike ride. The task technically succeeded, and that’s what made it dangerous. It changed how I think about measuring usability: completion rates alone would have scored that task as a pass, which is why my test plan checks the saved data itself.

I also learned to be honest about evidence. One pilot participant is a starting point, not proof, so I kept test findings, expert-review findings and my own observations clearly separated, and designed the follow-up study to find out which problems hold up.
