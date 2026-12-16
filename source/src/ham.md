---
id: ham
title: Ham Technician track
kind: ref
---
## The answer first

The Technician license gives you legal transmit access on amateur bands above 30 MHz (2 m, 70 cm, 23 cm, 13 cm and more), which is where most drone relay experiments live. Most of the exam is covered by Modules 2 to 6, 8, 10, 14 and 15. This page adds the two subelements the modules do not cover in depth: **T6 components** and **T0 safety**, then gives a study plan that fits inside the two weeks.

> [!ham] Exam facts
> 35 questions, 26 correct to pass. Pool: 2026 to 2030 Technician pool, 409 questions, in use from July 1, 2026 (NCVEC Question Pool Committee). FCC application fee $35 now, ordered raised to $45 (Check the date). License term 10 years.

## T6: components in one page

- **Resistor:** opposes current. Ohm's law V = I × R; power P = V × I = I²R = V²/R.
- **Capacitor:** stores energy in an electric field; passes AC, blocks DC; unit farad. Reactance falls as frequency rises.
- **Inductor:** stores energy in a magnetic field; passes DC, opposes changing current; unit henry. Reactance rises with frequency.
- **Resonant circuit:** an inductor and capacitor together resonate at one frequency; this is how filters and tuned antennas pick a frequency.
- **Transformer:** changes AC voltage using coupled coils; turns ratio sets voltage ratio.
- **Diode:** current flows one way; used in rectifiers and detectors. LED emits light. Zener holds a fixed voltage.
- **Transistor (BJT, FET):** a small signal controls a larger current; amplifier or switch. Three terminals: base, collector, emitter (BJT) or gate, drain, source (FET).
- **Integrated circuit:** many components on one chip.
- **Relay:** an electrically operated switch.
- **Fuse:** protects by opening on overcurrent. Never replace with a larger value.
- **Meters:** voltmeter in parallel, ammeter in series; ohmmeter only on unpowered circuits.
- **Schematic symbols:** learn them straight from the pool's figure T-1, T-2 and T-3 diagrams; they appear on the exam.

## T0: safety in one page

- **Electrical:** 120 V AC can kill; the dangerous quantity is current through the body. Disconnect power before working, use a single-point ground, fuse both supply leads for DC equipment, and bond station equipment together.
- **Batteries:** lead-acid and lithium cells can deliver very high current; short circuits cause fire. Charge LiPo packs in a fire-safe container and never leave them unattended.
- **Towers and antennas:** never climb without fall protection and a helper; keep antennas clear of power lines by at least the fall distance plus margin.
- **RF exposure:** body heating is the known effect. Limits depend on frequency (lowest limits in about 30 to 300 MHz, where the body absorbs most), power, duty cycle and distance. Amateur stations must evaluate exposure under 97.13(c). Higher power, closer distance, higher duty cycle all raise exposure.
- **Lightning:** disconnect antennas and ground the feed line entry with lightning arrestors on a common ground.

## Two-week study plan for the exam

1. **Days 1 to 7:** after each module, drill only the matching subelements (see the map in Module 14). Ten minutes a day.
2. **Day 8:** T6 and T0 from this page, then drill those subelements.
3. **Days 9 to 13:** one full 35-question practice exam a day. Note every miss in your notes with the right answer and why.
4. **Day 14:** two practice exams. When you score 30 or more three times in a row, book a session (ARRL or a local VE team; many offer online sessions).

The pool itself is free from NCVEC. Practice with any free drill site that has been updated to the 2026 to 2030 pool. Check the pool's effective dates on the first page of the file before you study it.

::quiz
Q: Which component stores energy in a magnetic field?
- Capacitor
* Inductor
- Resistor
- Diode
E: Inductors store energy in a magnetic field; capacitors in an electric field.

Q: How is a voltmeter connected to measure the voltage across a component?
* In parallel with the component
- In series with the component
- With power removed
- Through a fuse in each lead
E: Voltage is measured across (in parallel). Current is measured in series.

Q: In which range are RF exposure limits lowest because the human body absorbs energy most efficiently?
- 3 to 30 MHz
* About 30 to 300 MHz
- 1 to 3 GHz
- Above 30 GHz
E: Maximum permissible exposure limits are lowest around 30 to 300 MHz, where whole-body resonance makes absorption highest.

Q: What happens to a capacitor's reactance as frequency increases?
* It decreases
- It increases
- It stays the same
- It becomes negative resistance
E: Capacitive reactance is 1/(2πfC), so it falls as frequency rises.
