---
title: Window heat loss and infrared thermography
summary: A framework for assessing window heat loss with infrared images. Accepted to TFEC 2027.
context: Gurupatham Lab, KSU
date: Sep 2026 to present
order: 5
featured: true
kind: research
disciplines: [Research, Software]
role: Helped develop the heat-loss estimate and the proposed image workflow.
status: Accepted, TFEC 2027
stack: [Infrared thermography, Heat transfer, Machine learning]
card:
  kind: image
  src: /media/cards/tfec-card.webp
  alt: Two exterior FLIR infrared views of a window, shown side by side on a neutral ground
  caption: 'Both panels of Fig. 1 from the paper: exterior FLIR thermal views of a window. Qualitative only; panels are scaled, not altered.'
proof:
  - { label: 'TFEC 2027 conference site', href: 'https://www.astfe.org/tfec2027/' }
figures:
  - { kind: image, ratio: '1600 / 614', src: /media/tfec/tfec-fig1-full-with-caption.webp, alt: 'Figure 1 as printed in the paper: two FLIR thermal views of a window, with the paper''s caption', caption: 'Fig. 1 as printed in the paper, with its own caption. Representative exterior FLIR screenshots, used for qualitative interpretation only. TFEC 2027 paper (preliminary framework).' }
did:
  - I helped develop the heat-loss estimate, which checks how much the answer moves when the assumed U-value changes.
  - I helped plan the image-segmentation workflow the paper proposes.
team:
  - Kinza Molvi and Dr. Gurupatham are the other two authors. I'm a co-author, 2nd of 3.
specs:
  - { k: Camera, v: 'FLIR E8 infrared, from outdoors' }
  - { k: Case, v: 'One 0.5 m x 0.8 m double-pane window, 25 °C inside and -2 °C outside' }
  - { k: ML part, v: 'Proposed segmentation workflow (Mask R-CNN / Detectron2)' }
  - { k: Venue, v: 'TFEC 2027, 12th Thermal and Fluids Engineering Conference (ASTFE), Dallas' }
  - { k: Authorship, v: 'Co-author, 2nd of 3' }
credits: Gurupatham Lab, Kennesaw State University. PI Dr. Sathish Kumar Gurupatham.
---
## The problem

An infrared camera shows you where a window looks warm. It doesn't tell you how many watts are going through the glass. The camera estimates surface temperature, and wind, reflections and viewing angle all change what it sees.

## The approach

The paper takes one double-pane window on a winter night, 25 °C inside and -2 °C outside. There was no certified U-value for it, which is the number that says how easily heat gets through. So the paper assumes three U-values and works out the heat loss for each, using the window's size and the temperature difference. Heat loss scales directly with the U-value, so the estimate is only as good as that number.

The second half is a plan for the images. The idea is to fine-tune a pretrained model (Mask R-CNN, in Detectron2) on labeled images so it can separate glass, frame and wall. With calibrated thermal files, each region would then get its own temperature.

## Limits

The watt figures don't come from the images, and we haven't trained a model yet. Two screenshots aren't enough to train or test a segmentation model, and the paper says so. It also lists what has to come next: the original radiometric files, more labeled windows, and an independent heat-flux measurement to check against.

## Where it stands

It's accepted to TFEC 2027 in Dallas, in March 2027.
