---
id: airguard
title: airguard
flow:
  - name: The sensor sends
    text: |
      5.8 bar
  - name: airguard compares
    text: |
      below 6? yes
  - name: The motor
    text: |
      STARTS
---
## How it works

**airguard** is a made-up program for an air compressor. That is a machine with a motor that fills a tank with compressed air for tools.

A sensor measures the pressure in the tank once a second, in **bar**. Below 6 bar, airguard starts the motor. Above 8 bar, it stops the motor. In between, the motor goes on doing what it was doing.

The tank also has a safety valve. It opens at 10 bar by itself, without the program.
