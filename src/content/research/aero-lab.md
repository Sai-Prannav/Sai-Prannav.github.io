---
lab: AERO Lab
pi: Dr. Adeel Khalid
role: Undergraduate Researcher, Counter-UAS Perception
period: Sep 2025 to May 2026
order: 4
caseStudy: aero-uav-detection
summary: Counter-drone sensing. I worked on the LiDAR data, the labeling tool and an early detection model.
tags: [LiDAR, Thermal imaging, Deep learning]
papers:
  - title: Multi-Modal Intruder UAV Detection and Tracking Using LiDAR and Thermal Imagery with Deep Learning
    venue: AIAA SciTech Forum 2027, Orlando
    position: Co-author, 3rd of 6
    status: Accepted · to be presented Jan 2027
posters:
  - title: "Smarter Signals: Predicting the SNR Threshold for Accurate Direction-of-Arrival Detection in UAV Communication Systems"
    position: 3rd of 10 authors, first-listed student
    when: Fall 2025
    link: smarterSignals
  - title: Evaluation of LiDAR, RGB, and Thermal Sensors for UAV Detection
    position: 3rd of 6 authors
    when: Spring 2026
    link: uavSensors
  - title: AI Assisted Pedestrian Identification Using Drones
    position: 6th of 6 authors
    when: Fall 2025
    link: pedestrian
---
We had LiDAR point clouds of drones and no way to train on them. Daniel Byers and I built a data-processing app and a labeling app. I hand-labeled 530 clusters, and we trained an early model on them. That work fed the dataset in the SciTech paper. I'm a co-author, and Owais Ahmed presents it in January.

For the sensor poster I helped run flights comparing LiDAR, RGB and thermal detection across drone size, altitude and range. The signals poster is a different problem: how weak can a UAV's radio link get before you can't tell which direction it's coming from? It uses random matrix theory, and it's validated on LoRa, USRP and Raspberry Pi hardware.
