---
title: "PawPup Spa: a self-service dog wash kiosk"
summary: "A touchscreen for a self-service dog wash, designed for an owner who is holding a leash, getting splashed and trying to calm their dog, all while using the screen."
role: "Solo: flows, wireframes, visual design, prototype"
timeline: "Sep – Oct 2026, three rounds"
context: "ENP 166 User Interface Design, Tufts"
tools: ["Figma"]
order: 4
cover: "/images/work/pawpup/welcome.webp"
coverAlt: "PawPup Spa welcome screen with a puppy photo and a Start without an account button"
---

## The problem

Most kiosk interfaces assume the user’s full attention. A dog wash can’t. The owner may be holding a leash, the dog may hate water, and their hands may be wet. The screen should never become one more thing to manage.

That set my main idea for the project: **guide owners without taking away their control.** The kiosk recommends a wash, but the owner can change it. The kiosk runs the cycle, but the owner can stop it at any moment.

## Flow

I started with functional requirements and a user flow. The normal journey runs down the middle: welcome, dog details, suitability check, wash options, preparation, payment, cleaning, done. Everything that interrupts it, like pausing, a machine alarm or ending early, sits on its own branch, so the main path stays easy to follow.

<figure>
  <img src="/images/work/pawpup/flow.webp" alt="User flow diagram with the main wash path in the center and interruptions on side branches" loading="lazy" />
  <figcaption>The main path runs down the center. Language, saved profiles, pausing, alarm recovery and ending early branch off to the side.</figcaption>
</figure>

A few decisions came straight from imagining the owner’s hands and attention:

- **Accounts are optional.** “Start without an account” is the most prominent button on the welcome screen. Someone holding a restless dog shouldn’t have to type an email.
- **Pause and stop are different actions.** Pausing happens instantly with no confirmation, because the dog may need a moment *now*. Ending the wash is a separate, deliberate choice.
- **The machine never restarts on its own.** After a pause or an alarm, the owner decides when water starts again.

<figure>
  <img src="/images/work/pawpup/wireframes.webp" alt="Six grayscale wireframes of the kiosk screens" loading="lazy" />
  <figcaption>Round 1 wireframes: Welcome, Dog Details, Wash Options, Preparation, Payment and Cleaning.</figcaption>
</figure>

## Visual direction

For round two I made two mood boards: **Calm &amp; Reassuring** (sage, cream, soft natural light) and **Playful &amp; Welcoming** (bubbles, warm yellow, rounded type). I chose the calm direction as the base, because the owner is often already stressed. I kept a few playful details from the second board, like faint bubbles and rounded Nunito lettering, to give the kiosk some personality.

<figure>
  <img src="/images/work/pawpup/moodboard-calm.webp" alt="Mood board titled Calm and Reassuring with sage and cream imagery" loading="lazy" />
  <figcaption>The calm board set the base palette. I borrowed the rounded type and bubbles from the playful one.</figcaption>
</figure>

Color always has a job here. Yellow marks the next step during setup, coral makes Pause easy to find during washing, and red is saved for alarms. Every status also has a text label, so nobody has to remember what a color means.

## Iterating on feedback

Feedback from classmates and my professor pointed out something I had blurred: “ready” meant two different things. Some checks belong to the owner (*is my dog in position?*), and some belong to the machine (*is the door closed?*). The Preparation screen now separates them, and “Continue to payment” stays locked until both are done.

<figure>
  <img src="/images/work/pawpup/preparation.webp" alt="Preparation screen with owner checkboxes on the left and a kiosk sensor check on the right" loading="lazy" />
  <figcaption>Owner confirmations and the kiosk’s own sensor check are shown separately, so it’s clear who is responsible for what.</figcaption>
</figure>

The same feedback changed how I handle allergies. Reporting an allergy or answering “not sure” no longer quietly switches the dog to a basic wash. Instead, the owner gets product information and help, with a way to leave before paying.

## Final screens

<figure>
  <img src="/images/work/pawpup/wash-options.webp" alt="Wash options screen with a recommended care card showing stages, time and price" loading="lazy" />
  <figcaption>The recommendation, the dog details behind it, the stages, time and price all sit in one care card. Conditioner shows its extra time and cost before you add it.</figcaption>
</figure>

<figure>
  <img src="/images/work/pawpup/cleaning.webp" alt="Cleaning screen with a large 04:00 timer and a coral Pause now button" loading="lazy" />
  <figcaption>During the wash, the current stage and a large timer come first. “What happens next?” answers the question before it’s asked.</figcaption>
</figure>

<figure>
  <img src="/images/work/pawpup/alarm.webp" alt="Alarm screen reading Wash paused. Check the door." loading="lazy" />
  <figcaption>The door alarm says what happened, what the machine already did (water stopped) and what to do next. “Restart is manual” promises the water won’t surprise anyone.</figcaption>
</figure>

## Reflection

Designing for divided attention changed how I write interface copy. Labels like “Continue to preparation” and “Restart is manual” do work that a long instruction screen never could, because the owner only has a second to glance at them.

What I would test next: whether a first-time owner can start, pause and recover from the door alarm *while* handling a real dog, and whether the touch targets and smallest labels hold up at actual kiosk size and viewing distance.
