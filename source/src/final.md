---
id: final
title: Final exam (cumulative)
part: 2
minutes: 45
day: 14
---
40 questions, weighted toward Part 2. No notes. Target 85 percent (34 of 40). Then sit the oral exam.

::quiz
Q: Doubling transmit power in free space changes range by about:
- 2×
* 1.41×
- 1.1×
- 4×
E: +3 dB; range scales with the square root of power.

Q: Which equation gives the free-space path loss in dB?
* 20·log10(d_km) + 20·log10(f_MHz) + 32.44
- 10·log10(d_km) + 10·log10(f_MHz) + 32.44
- −174 + 10·log10(B)
- 300 / f
E: Memorize this one; the 20s mean 6 dB per doubling of distance or frequency.

Q: A drone at 400 ft serves users 30 miles away on VHF. What will most likely stop the link first?
- Free-space path loss
* Terrain shadowing and the radio horizon
- Rain fade
- Polarization of the drone's antenna
E: At VHF, margin over free-space loss is huge at these distances; terrain and horizon dominate.

Q: Why does a narrow-bandwidth control link reach farther than a wide video link at the same power?
- It uses higher frequency
* Narrow bandwidth admits less noise and robust modulation needs less SNR
- Video links use AM
- Control links use more power by law
E: Noise floor rises 10 dB per 10× bandwidth, and dense modulation needs more SNR.

Q: Shannon capacity of 10 MHz at 30 dB SNR is closest to:
- 10 Mbit/s
* 100 Mbit/s
- 1 Gbit/s
- 300 Mbit/s
E: SNR 1000 → log2(1001) ≈ 10 bits/s/Hz × 10 MHz ≈ 100 Mbit/s.

Q: What does a cyclic prefix in OFDM protect against?
- Polarization mismatch
* Echoes (multipath) arriving after the direct signal
- Doppler from high speed only
- Out-of-band harmonics
E: The guard interval absorbs delayed copies so symbols do not overlap.

Q: A link adapts from 64-QAM 5/6 to QPSK 1/2 as the drone flies away. What happened to throughput and required SNR?
- Both increased
* Throughput dropped; required SNR dropped
- Throughput increased; SNR dropped
- No change
E: Lower-order modulation and stronger coding trade rate for robustness.

Q: Which RC system parameter most directly trades latency for range?
- Model name
* Packet rate
- Binding phrase
- Telemetry ratio only
E: Higher packet rate lowers latency and sensitivity.

Q: Why do LTE drones at altitude often see poor SINR even with strong signal?
* They see many cells through side lobes at similar strength
- LTE cannot work above ground
- Cellular uses circular polarization
- The drone's GNSS jams LTE
E: Interference from many cells lowers SINR, and handovers multiply.

Q: Remote ID is broadcast over:
- 1090 MHz
* Bluetooth and Wi-Fi
- LoRa 915 MHz
- Iridium
E: ASTM F3411 means of compliance use Bluetooth 4/5 and Wi-Fi beacon/NAN.

Q: What is the main benefit of a decode-and-forward relay compared to amplify-and-forward?
- Lower latency
* Noise is removed at each hop instead of accumulating
- No need for any antenna
- It uses no power
E: Regenerating the data stops noise from building up across hops.

Q: Repeater transmitter noise falling on the input frequency must be removed:
- At the receiver's IF filter
* At the transmitter output, before it reaches the receiver
- By increasing receiver gain
- It cannot affect a repeater
E: Noise on the receive channel is in-band to the receiver; filter it at the transmitter.

Q: Two antennas stacked vertically by one wavelength give about how much isolation?
- 6 dB
- 16 dB
* 28 dB
- 80 dB
E: 28 + 40·log10(1) = 28 dB.

Q: What is the US 70 cm repeater offset in the common band plan?
- 600 kHz
* 5 MHz
- 1 MHz
- 1.6 MHz
E: 70 cm uses 5 MHz; 2 m uses 600 kHz.

Q: Why is cross-band attractive for an airborne repeater?
- It is required for drones
* Large frequency separation allows small, light filters to give high isolation
- It doubles battery life
- It avoids FAA rules
E: Isolation with wide separation is cheap in weight.

Q: Where is the coverage gap for a repeater drone with a vertical dipole below it?
* Directly beneath the aircraft, at steep angles
- At the radio horizon
- Only behind the pilot
- There is no gap
E: The dipole null along its axis points down.

Q: The elevation angle from a drone at 120 m to a user 300 m away is about:
- 7°
* 22°
- 45°
- 68°
E: arctan(120/300) ≈ 21.8°.

Q: What is the main advantage of a tethered repeater drone?
- No FAA rules apply
* Endurance of hours or days, and possible fiber backhaul
- Unlimited altitude
- It can move anywhere quickly
E: Tether brings power and data; it limits mobility and height.

Q: A repeater payload transmits at 152.0 MHz. Which harmonic falls in the 902 to 928 MHz band?
- 2nd
- 4th
* 6th
- 10th
E: 6 × 152 = 912 MHz.

Q: During a handoff between two repeater drones on the same pair, what must you avoid?
- Using a talkaround channel
* Both repeaters transmitting at once
- Monitoring RSSI
- Briefing users
E: Two repeaters on one pair interfere with each other and capture users.

Q: Which is the best fallback if the repeater drone must land unexpectedly?
* A briefed simplex talkaround channel
- Doubling the repeater's power
- Switching off CTCSS
- Waiting for GNSS
E: Users need a pre-planned way to talk without the repeater.

Q: In a single-channel mesh, what generally happens to throughput as hop count increases?
- It increases
* It decreases
- It stays constant
- It depends only on antenna gain
E: Shared airtime and half-duplex forwarding reduce end-to-end throughput.

Q: Which routing approach keeps routes ready at all times at the cost of overhead?
* Proactive (for example OLSR)
- Reactive (for example AODV)
- Static routing only
- None
E: Proactive protocols maintain tables continuously.

Q: Why use QoS in a drone mesh?
- To raise transmit power
* To keep C2 and telemetry flowing when video congests the network
- To encrypt ham traffic
- To lower antenna SWR
E: Prioritizing control traffic protects flight safety.

Q: The strongest single defensive step against congestion at a busy event is usually:
- Maximum transmit power
* A spectrum survey and a written channel plan, with control and video on different bands
- Removing failsafes
- Using a single shared channel
E: Know the spectrum, plan channels, diversify bands.

Q: Which GNSS practice improves resilience?
* Multi-constellation, multi-frequency receivers plus inertial sensor fusion
- Single-constellation receivers only
- Mounting the antenna under the battery
- Turning off the barometer
E: More signals and independent sensors let the system detect and ride through problems.

Q: Under Part 97, which is prohibited?
- Telecommand of model craft at 500 mW
* Encrypting messages to obscure meaning on a ham-band drone link
- Identifying with a call sign on video
- Using a 2 m repeater
E: 97.113(a)(4) prohibits obscured messages except narrow cases.

Q: A paid survey company wants to fly a 5.8 GHz video link at 1 W under the pilot's ham license. Correct?
- Yes, any licensee may
* No; pecuniary-interest communications are prohibited on amateur frequencies
- Yes, if they identify
- Only on weekends
E: Commercial use cannot rely on amateur radio.

Q: Under 15.247, a 2.4 GHz mobile link with a 9 dBi antenna must:
- Keep 1 W conducted
* Reduce conducted power by 3 dB (to about 500 mW)
- Use circular polarization
- Get a license
E: Above 6 dBi, reduce conducted power dB for dB for non-fixed links.

Q: As of Dec 2026, the FAA Part 108 BVLOS rule is:
- Final and in effect
* Proposed, with the final rule not yet published
- Withdrawn
- Replaced by Part 107
E: Proposed Aug 2025; the final rule was still under review as of Dec 7, 2026. Check for updates.

Q: Which band did the FCC set aside for UAS control links under Part 88?
- 902 to 928 MHz
* 5030 to 5091 MHz
- 5725 to 5850 MHz
- 1090 MHz
E: Interim access started with 5040 to 5060 MHz via FAA coordination and FCC registration.

Q: What did the Jan 7, 2026 FCC action do?
- Banned all drones
* Exempted Blue UAS listed and Buy American qualifying drones and components from the Covered List addition, until Jan 1, 2027
- Required ADS-B Out
- Opened ham bands to commercial use
E: Check for changes after Jan 1, 2027.

Q: Under 14 CFR 107.51, a drone inspecting a 300 ft tower may fly up to:
- 400 ft AGL only
* 400 ft above the structure's top, within 400 ft of the structure (700 ft AGL here)
- 1000 ft AGL
- Any altitude with a tether
E: The structure exception allows up to 400 ft above the structure's immediate uppermost limit when within a 400 ft radius.

Q: Your VNA shows an antenna's SWR minimum well below your operating frequency. The antenna is:
* Too long (resonant too low)
- Too short
- Perfect
- Circularly polarized
E: Longer elements resonate at lower frequency; trim it shorter to move resonance up.

Q: During a desense test, the C2 receiver's noise floor rises 12 dB when the payload computer boots. Effect on free-space range?
- None
- Cut by 12 percent
* Cut to about a quarter
- Doubled
E: 12 dB is two 6 dB steps, so range falls to about 1/4.

Q: Which tool tells you an antenna is resonant where you need it?
- RTL-SDR
* Vector network analyzer
- Multimeter
- Power meter
E: A VNA measures SWR and return loss across frequency.

Q: What is the best way to estimate field range safely?
* A reduced-power range test with headings rotated, logging RSSI and LQ
- Fly until failsafe triggers
- Trust the box label
- Double power and hope
E: 20 dB less power ≈ 10× distance in free space; rotation finds nulls.

Q: A pilot reports "link dies whenever I turn my back to the drone." Cause?
- Rain
* Body blocking, often 10 to 20 dB at 2.4 to 5.8 GHz
- GNSS loss
- FCC Covered List
E: Bodies absorb RF strongly at these frequencies.

Q: A colleague proposes 8 dBi omnis on a repeater drone to "extend coverage." Best critique?
- Omnis cannot be used on drones
* A flatter pattern helps the horizon but deepens the dead zone near and below the drone, and coverage is usually terrain-limited anyway
- Higher gain always helps
- It violates Part 97
E: Gain reshapes the pattern; it does not create power.

Q: The single most useful habit for an RF engineer on drone projects is:
- Always maximizing power
* Writing link budgets and a link map, then measuring to confirm
- Using only one band
- Avoiding logs
E: Plan with numbers, verify with measurements, record results.

Q: A ridge just touches the straight line between pilot and drone. Using the knife-edge model, about how much extra loss should you plan for?
- 0 dB
* About 6 dB
- About 16 dB
- About 40 dB
E: At grazing (v = 0) the knife-edge loss is about 6 dB. One Fresnel radius above the line is about 16 dB.

Q: A receiver chain without an LNA has a noise figure near 11 dB; with an LNA first it is near 2.3 dB. In free space, the LNA is worth about how much range?
- 10% more
- 1.5 times
* About 2.7 times
- 10 times
E: 8.7 dB of sensitivity. Range ratio in free space = 10^(8.7/20) ≈ 2.7.

Q: Why do airborne repeater designs favour cross-band or split-site layouts over a VHF duplexer?
- Duplexers do not work in the air
* A VHF duplexer that gives 70 to 90 dB isolation weighs kilograms, while antenna spacing on a drone gives only about 20 to 30 dB
- Cross-band is required by Part 107
- Split-site designs need no license
E: The isolation must come from somewhere; frequency separation and physical distance are lighter than VHF cavities.

Q: Two selection-diversity antennas fade independently. For 99% availability in Rayleigh fading, each needs roughly:
- 20 dB margin
* 10 dB margin
- 3 dB margin
- 30 dB margin
E: Both must fade together for an outage, so each can have about 10% outage, which needs about 10 dB.

Q: A drone's LTE modem shows excellent RSSI at 120 m but throughput collapses. The best first explanation is:
- The modem is too far from the tower
* It sees many towers at similar strength, so SINR is poor
- LTE does not work above 30 m
- The drone is moving too fast for LTE
E: Altitude raises interference from many towers' side lobes faster than it raises the wanted signal.
