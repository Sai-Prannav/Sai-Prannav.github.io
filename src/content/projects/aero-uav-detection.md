---
title: LiDAR and thermal UAV detection
summary: Finding intruder drones in LiDAR and thermal data. The paper is accepted to AIAA SciTech 2027.
context: AERO Lab, KSU
date: Sep 2025 to May 2026
order: 3
featured: true
kind: research
disciplines: [Research, Software]
role: "LiDAR side: data processing, labeling tool and an early detection model, with Daniel Byers."
status: Accepted, SciTech 2027
stack: [LiDAR, Thermal imaging, Deep learning, Python]
posters: [uavSensors, smarterSignals, pedestrian]
card:
  kind: image
  src: /media/cards/aero-card.webp
  alt: Left, a quadcopter drone in flight against clouds. Right, a false-color thermal frame of a drone in the sky with a detection box labeled aircraft 0.75
  caption: 'Left, a flight-test photo (cropped, color-graded). Right, a thermal frame with the detector''s "aircraft 0.75" box, from the poster "Evaluation of LiDAR, RGB, and Thermal Sensors for UAV Detection" (KSU Undergraduate Symposium, Spring 2026). The thermal frame is cropped and scaled only. I''m a co-author.'
proof: [] # SciTech: add the public program listing here once it exists
did:
  - I built the data-processing and labeling apps for the raw LiDAR data with Daniel Byers.
  - I hand-labeled 530 LiDAR clusters, an early dataset (307 drone, 223 not).
  - Daniel and I trained a small neural net on those labels. That work fed the paper's dataset.
  - I helped run the flight tests for the sensor poster, comparing LiDAR, RGB and thermal sensing across drone size, altitude and range.
team:
  - Flight tests were a team effort, and other authors ran the wider project.
  - Owais Ahmed is the presenting author.
specs:
  - { k: Task, v: 'Detecting and tracking intruder UAVs' }
  - { k: Sensors, v: 'LiDAR and thermal imagery' }
  - { k: Labeled data, v: '530 LiDAR clusters by hand (307 drone / 223 not), an early set' }
  - { k: Venue, v: 'AIAA SciTech Forum 2027, Orlando' }
  - { k: Authorship, v: 'Co-author, 3rd of 6' }
credits: AERO Lab, Kennesaw State University. PI Dr. Adeel Khalid.
figures:
  - { kind: image, src: /media/intruas/intruas-clusters.webp, alt: 'IntrUAS evaluation view: raw LiDAR points on the left, clustered points with predicted UAV boxes on the right, and a predictions panel', caption: 'IntrUAS, our LiDAR labeling and evaluation tool from the AERO Lab project. Raw point cloud on the left, clusters and predictions on the right. The red box is a false positive.' }
  - { kind: image, src: /media/posters/uav-sensors-lidar-point-cloud.png, alt: 'A LiDAR point cloud rendered as black rings and points on white, with a small red marker for the drone', caption: 'A LiDAR scan with the drone marked in red. From the poster "Evaluation of LiDAR, RGB, and Thermal Sensors for UAV Detection" (Spring 2026).' }
  - { kind: image, fit: cover, pos: '50% 62%', src: /media/cards/aero-drone-flight-g.webp, alt: A quadcopter drone in flight against a blue sky with clouds, caption: 'The quadcopter in a flight test, AERO Lab. Photo; cropped and color-graded.' }
---
## The problem

A LiDAR records a point cloud: thousands of dots in space, with nothing to say which ones are a drone. We couldn't interpret ours, and we couldn't train a model on it either. So before any detection could happen, somebody had to label it.

## The labeling tool

It started off manual and hard, so Daniel Byers and I built features to help whoever was labeling. The tool groups nearby points into clusters and draws a box around each one. It puts the camera image, the infrared image and the point cloud side by side, which makes it much easier to tell what you're looking at. Then we made it work from the keyboard, because clicking through every cluster is slow.

I hand-labeled 530 clusters, and Daniel and I trained a small neural net on them. That was an early set and an early model. The work fed into the paper's dataset, which grew to be much larger, and the paper uses a different classifier for its LiDAR results.

## Flying in a messy place

As a team we flew a lot of drones, and it was hard to find a clean place to do it. So the recordings have trees and wildlife in them. I think that made the data better than if we'd collected it in a perfect, controlled spot.

## Where it stands

The paper is accepted to AIAA SciTech Forum 2027 in Orlando. Owais Ahmed presents it on January 12, and I'll add the results here after that.
