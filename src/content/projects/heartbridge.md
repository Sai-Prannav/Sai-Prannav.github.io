---
title: HeartBridge
summary: A Telegram agent that checks in on heart-failure patients after discharge, with a nurse dashboard.
context: Built at HackGT 13 (Georgia Tech)
date: Fall 2026
order: 5
featured: true
kind: software
disciplines: [Software]
role: Built the core engine. Now building v2.
status: v2 in progress
statusWaiting: true
stack: [Node.js, Express, React, Telegram, LLM, Rule-based triage]
repo: heartbridge
widgets: [triage]
card:
  kind: video
  src: /media/heartbridge/heartbridge-demo.mp4
  webm: /media/heartbridge/heartbridge-demo.webm
  fit: contain
  poster: /media/heartbridge/heartbridge-dashboard.png
  alt: Screen recording of the HeartBridge demo
  caption: Demo recording. Every patient shown is made up.
specs:
  - { k: Triage, v: 'Fixed rules sort each check-in as green, yellow or red' }
  - { k: LLM's job, v: 'Reads free text and words the replies. It can flag a green check-in yellow for a nurse, never lower a tier.' }
  - { k: Backend tests, v: '1,214 passing' }
  - { k: Languages, v: '5 (English, Spanish, Vietnamese, Hindi, Chinese)' }
  - { k: AI-assisted evaluation, v: 'On 414 synthetic emergency messages worded in ways the rules were not built for, rules alone caught 40.8%. Adding a local model made it 53.9%, with false alarms up from 9.4% to 11.3%' }
  - { k: Status, v: 'Hackathon prototype, not clinical software' }
figures:
  - { kind: image, src: /media/heartbridge/heartbridge-dashboard.png, alt: The nurse worklist with a red alert and demo patients, caption: 'Nurse worklist (demo data).' }
  - { kind: image, src: /media/heartbridge/heartbridge-conversation.png, alt: A patient conversation in Spanish with English translations, caption: 'Patient check-in in Spanish, with English underneath (demo data).' }
  - { kind: image, src: /media/heartbridge/heartbridge-alert.png, alt: An alert on the nurse dashboard, caption: 'An alert with the reasons it fired (demo data).' }
  - { kind: image, src: /media/heartbridge/heartbridge-patient.png, alt: A patient detail view, caption: 'Patient detail (demo data).' }
  - { kind: image, src: /media/heartbridge/heartbridge-weight-trend.png, alt: A weight trend chart, caption: 'Weight trend (demo data).' }
---
## The problem

Heart-failure patients mostly look after themselves between discharge and the next clinic visit. I think that's when someone can get worse without anyone noticing.

## The design call

The triage is rule-based. Weight change, symptoms and red flags go into a pure function, and a tier comes out with a reason for every flag. The same input to the rules always gives the same answer, and I can test every rule. The LLM helps read what the patient types and words the replies. After a check-in, the LLM can also flag a green result yellow so a nurse takes a look, but it can't lower a tier.

## What I built

I built the core engine at HackGT 13 at Georgia Tech in Fall 2026. The project has Telegram check-ins, the triage rules and a nurse dashboard with live alerts. It speaks English, Spanish, Vietnamese, Hindi and Chinese.

## What testing showed

I ran an AI-assisted evaluation: 873 synthetic messages in 5 languages, with emergencies phrased in ways the rules weren't designed for. The rules alone caught 40.8% (169 of 414), and 34.3% (68 of 198) on a second, held-out batch. With a local model also reading the first batch, that 40.8% went up to 53.9%, but false alarms went from 9.4% to 11.3%. The test set is AI-generated and no clinician reviewed it, so treat it as a stress test, not a clinical result. That gap is why I'm doing v2, and it's what I'm testing against.

## v2

It builds on v1. The rules stay in charge, and a model may raise a red flag they missed but never lower one. I'll compare rules, model and both on a held-out set.
