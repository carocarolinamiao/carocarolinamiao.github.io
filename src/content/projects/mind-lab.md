---
title: "Mind Lab: psychology you can feel"
summary: "Four browser mini-games that let people experience the limits of their own memory and attention, instead of just reading about them."
role: "Solo: concept, design and code"
timeline: "Spring 2026"
context: "PSY 53 Engineering Psychology, Tufts"
tools: ["Hand-coded web app", "GitHub Pages"]
order: 6
cover: "/images/work/mindlab/menu.webp"
coverAlt: "MindGarden main menu with four game cards"
links:
  - label: "Play it"
    href: "https://carocarolinamiao.github.io/mindgarden/"
---

## The idea

In class we learned that working memory is limited, that attention is easily pulled away, and that memory reconstructs rather than records. These ideas are easy to nod along to. They’re far more convincing when you watch yourself fail.

So I designed and coded **Mind Lab** myself (the site is called MindGarden): four mini-games, each designed so that the player runs into a cognitive limit firsthand.

## Structure

I designed the four games as one system rather than separate toys. Each one follows the same pattern: **instructions, task, result, then a short explanation of the concept.** Because every game works the same way, players spend their attention on the task, not on figuring out a new interface. A gentle garden theme ties them together.

Each game has three levels. Difficulty rises in a controlled way, by adding length, speed or distraction, so players can see their own performance change as the load increases.

## The four games

<figure>
  <img src="/images/work/mindlab/memory.webp" alt="Sunlight Bloom game showing the digit sequence 4463 to memorize" loading="lazy" />
  <figcaption>Sunlight Bloom (short-term memory): remember a sequence that grows from 4 to 8 digits, with less time and more distraction at each level.</figcaption>
</figure>

<figure>
  <img src="/images/work/mindlab/attention.webp" alt="Butterfly Watch game with a grid of similar-looking letters" loading="lazy" />
  <figcaption>Butterfly Watch (selective attention): find every “B” in a grid of look-alike letters that gets denser as you go.</figcaption>
</figure>

<figure>
  <img src="/images/work/mindlab/confusion.webp" alt="Dreamy Petals game showing the word tired" loading="lazy" />
  <figcaption>Dreamy Petals (false memory): study a list of related words, like words about sleep. Then you’re asked whether you saw a word that was never there. Many people say yes.</figcaption>
</figure>

<figure>
  <img src="/images/work/mindlab/recall.webp" alt="Seed Harvest game asking the player to select previously seen words" loading="lazy" />
  <figcaption>Seed Harvest (recall and interference): pick out the words you saw from a larger set, with more distractors at each level.</figcaption>
</figure>

## Reflection

Building this made the course concepts concrete for me in a design sense. Small changes, like one more digit, a slightly faster pace or a few similar-looking letters, noticeably change how well people perform. That’s exactly what a designer controls in a real interface, usually without thinking about it.

The project also taught me to keep the frame consistent so the content can vary. A shared structure across all four games did more for usability than any single visual choice.
