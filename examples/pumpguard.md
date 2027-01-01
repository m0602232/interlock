---
id: pumpguard
title: pumpguard
flow:
  - name: pumpguard gets
    text: |
      water 42 cm
      switch on
  - name: It compares
    text: |
      below 15 cm? no
  - name: The pump
    text: |
      RUNS
---
## How it works

**pumpguard** is a made-up program. In your garden there is a water tank in the ground, and a pump that takes water from it to a hose. If the pump runs without water, it is ruined within minutes.

A sensor in the tank measures how deep the water is, in cm, once a second. On the wall is a switch for watering. pumpguard runs the pump while the switch is on. When the water is below 15 cm, it stops the pump.

The sensor and the switch are all that the program knows about. It can't see whether water comes out of the hose.
