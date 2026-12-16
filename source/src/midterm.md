---
id: midterm
title: Midterm exam (Modules 1 to 7)
part: 1
minutes: 35
day: 7
---
25 questions. No notes. Target 80 percent (20 of 25). Then read every explanation, including for questions you got right, and redo the explain-it-back prompts for any module where you missed two or more.

::quiz
Q: Which drone link most needs low latency and high reliability but very little data?
* Command and control
- Video downlink
- Remote ID
- Payload data
E: Control packets are tiny but must arrive on time, every time.

Q: What is the wavelength at 2.4 GHz?
- 1.25 m
- 30 cm
* 12.5 cm
- 2.4 cm
E: 300 / 2400 = 0.125 m.

Q: Which is the best reason a 900 MHz control link outranges a 2.4 GHz link with the same dipoles?
- 900 MHz signals travel faster
* The receiving dipole's capture area is larger at lower frequency, and diffraction around obstacles is better
- 2.4 GHz is absorbed by air
- 900 MHz has more bandwidth
E: Fixed-gain antennas capture less power as frequency rises; lower frequencies also bend around edges better.

Q: Convert 4 W to dBm.
- 30 dBm
- 33 dBm
* 36 dBm
- 40 dBm
E: 1 W = 30 dBm; ×4 = +6 dB → 36 dBm.

Q: A signal is received at −80 dBm. A second identical signal arrives with equal power. What is the total?
- −160 dBm
* −77 dBm
- −80 dBm
- −40 dBm
E: Two equal powers double the total: +3 dB.

Q: Transmitter 30 dBm, cable 3 dB, antenna 9 dBi. EIRP?
- 33 dBm
* 36 dBm
- 39 dBm
- 42 dBm
E: 30 − 3 + 9 = 36 dBm.

Q: FSPL at 915 MHz is 91.7 dB at 1 km. What is it at 8 km?
- 99.7 dB
* 109.7 dB
- 115.7 dB
- 733 dB
E: 8 km is three doublings: +18 dB → 109.7 dB.

Q: Approximately how far is the radio horizon between two antennas each 30 m high?
- 10 km
* 45 km
- 90 km
- 5 km
E: 4.12 × (√30 + √30) ≈ 4.12 × 10.95 ≈ 45 km.

Q: What happens to the first Fresnel zone radius if you double the path length at the same frequency?
- It doubles
* It grows by about 1.41 times
- It halves
- It stays the same
E: Midpoint radius is proportional to the square root of distance.

Q: Which blockage typically costs the most at 2.4 GHz?
- Light rain over 1 km
- A single wooden fence post
* A ridge between the drone and the pilot
- Dry air
E: Terrain diffraction losses are often 20 dB or more; rain is negligible at 2.4 GHz.

Q: What pattern does a vertical half-wave dipole have?
* Doughnut with nulls along its axis
- Narrow beam forward
- Perfect sphere
- Figure-eight in the horizontal plane
E: Strong toward the horizon all around, weak straight up and down.

Q: You connect an RHCP transmit antenna to an LHCP receive antenna. Expected loss?
- 0 dB
- 3 dB
* 20 dB or more
- It improves multipath rejection with no loss
E: Opposite-handed circular antennas reject each other.

Q: A patch antenna has a 60° by 60° beamwidth. Roughly what is its gain?
- 2 dBi
* 9 dBi
- 15 dBi
- 25 dBi
E: 30,000 / 3,600 ≈ 8.3 → about 9 dBi.

Q: An SWR of 3:1 corresponds to what reflection coefficient?
- 0.33
* 0.5
- 0.75
- 3
E: Γ = (3 − 1)/(3 + 1) = 0.5, so 25 percent of power is reflected.

Q: Why is a long feed line before the LNA bad for a receiving system?
- It increases transmit power
* Its loss adds directly to the system noise figure
- It changes polarization
- It improves selectivity
E: Loss in front of the first amplifier degrades noise figure dB for dB.

Q: Noise floor of a 200 kHz receiver with a 5 dB noise figure?
- −174 dBm
* About −116 dBm
- About −121 dBm
- About −100 dBm
E: −174 + 10·log10(200,000) + 5 = −174 + 53 + 5 = −116 dBm.

Q: A receiver needs 10 dB SNR and has a −110 dBm noise floor. Its sensitivity is:
- −120 dBm
* −100 dBm
- −110 dBm
- −10 dBm
E: Sensitivity = noise floor + required SNR.

Q: Two signals at 433.10 and 433.30 MHz mix in a nonlinear amplifier. Which frequency is a third-order product?
- 433.20 MHz
* 433.50 MHz
- 866.40 MHz
- 0.20 MHz
E: 2 × 433.30 − 433.10 = 433.50 MHz (the other is 432.90 MHz).

Q: Allowed path loss is 128 dB. You want 12 dB margin. FSPL at your frequency is 100 dB at 1 km. Free-space range?
- 2 km
- 4 km
* About 6 km
- 16 km
E: 128 − 12 = 116 dB of path loss allowed. 116 − 100 = 16 dB above the 1 km value. Distance ratio = 10^(16/20) ≈ 6.3, so about 6.3 km. Two 6 dB doublings (4 km) plus 4 dB more (×1.6).

Q: Which change usually helps most for a link that fails low over trees at 3 km?
- Doubling transmit power
* Gaining altitude to clear the Fresnel zone over the trees
- Using a longer antenna cable
- Switching to 5.8 GHz
E: Clearing the obstruction can recover tens of dB; doubling power gives 3 dB.

Q: Which link direction usually limits a handheld-serving repeater drone?
- Talk-out
* Talk-in
- GNSS
- Remote ID
E: The handheld's low power and poor antenna, plus airborne receiver desense, make talk-in the weaker direction.

Q: What does LQ (link quality) measure on ExpressLRS-class systems?
* The percentage of packets successfully received
- Signal strength in dBm
- Antenna SWR
- GNSS accuracy
E: LQ counts received packets; it reveals interference that RSSI alone misses.

Q: What is the first thing to suspect when RSSI is strong but LQ is poor?
- Too much distance
* Interference or self-noise
- The antenna has too much gain
- The drone is too high
E: Strong signal with packet loss means the noise or interference level is high.

Q: Fade margin of 20 dB on a Rayleigh-like path gives roughly what availability?
- 90 percent
* 99 percent
- 99.99 percent
- 50 percent
E: About 1 percent outage at 20 dB margin in Rayleigh fading.

Q: Which onboard source most often harms GNSS reception?
- The barometer
* Nearby transmitters, their harmonics, and high-speed digital electronics
- The propellers
- The LiPo chemistry
E: GNSS signals are below the noise floor; any local emission near 1575 MHz hurts.
