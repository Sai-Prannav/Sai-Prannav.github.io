---
title: Estimating tumor blood flow from temperature
summary: Working out how much blood flows through a heated tumor from how fast it warms up. Accepted to TFEC 2027.
context: Gurupatham Lab, KSU
date: Sep 2026 to present
order: 4
featured: true
kind: research
disciplines: [Research, Software]
role: Helped develop and test the models.
status: Accepted, TFEC 2027
stack: [Bioheat transfer, Finite differences, Machine learning]
card:
  kind: image
  src: /media/tfec/bioheat-card.webp
  alt: Left, a cross-section of a heated spherical tumor, hottest at the center. Right, three warming curves that sit lower as blood flow increases
  caption: 'Drawn for this page with a simplified version of the model: a 10 mm tumor heated for five minutes, at three levels of blood flow. Not a figure from the paper.'
proof:
  - { label: 'TFEC 2027 conference site', href: 'https://www.astfe.org/tfec2027/' }
widgets: [bioheat]
did:
  - I helped develop and test the three models that estimate blood flow from the simulated temperatures.
team:
  - Mallikarjun Rao Yetukuri, Siddhartha Ravi and Dr. Gurupatham are the other three authors. I'm a co-author, 3rd of 4.
specs:
  - { k: Physics, v: 'Transient Pennes bioheat equation, spherical tumor inside normal tissue' }
  - { k: Simulated cases, v: '625: five values each of tumor size, blood flow, heating power and conductivity' }
  - { k: Models compared, v: 'Random forest, XGBoost and a neural network' }
  - { k: Venue, v: 'TFEC 2027, 12th Thermal and Fluids Engineering Conference (ASTFE), Dallas' }
  - { k: Authorship, v: 'Co-author, 3rd of 4' }
credits: Gurupatham Lab, Kennesaw State University. PI Dr. Sathish Kumar Gurupatham.
---
## The problem

Hyperthermia treats a tumor by heating it. Blood works against that, because it carries heat away as it flows through. How much blood is flowing matters a lot, and it's hard to measure directly. Temperature is much easier to measure.

## The approach

The paper starts with the physics. The Pennes equation says how tissue warms up when you heat it and blood cools it. Solving it for a ball-shaped tumor gives the temperature over five minutes of heating, and the paper does that for 625 combinations of tumor size, blood flow, heating power and conductivity.

Then it goes the other way. Three models see the temperatures and the settings, and each one has to estimate the blood flow that caused them.

## Testing it fairly

All 625 cases sit on a grid, so if you split them at random, the test cases look a lot like the training ones and the scores come out too good. So the paper also tests on a second set of simulations with blood-flow values the models never saw.

## Limits

It's all simulation, with no patient or lab data yet. The tumor is a perfect sphere, its properties don't change as it heats up, and large blood vessels aren't modeled. The paper calls it a proof of concept.

## Where it stands

It's accepted to TFEC 2027 in Dallas, in March 2027. I'll add the results here after it's presented.
