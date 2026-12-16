---
id: oral
title: Oral exam (the Dec 27 bar)
part: 2
minutes: 40
day: 14
---
This is the real test. Answer each prompt **out loud, without notes**, in about two minutes, as if a senior engineer or an incident commander asked you. Record yourself on your phone if you can. Then open the rubric and score yourself: one point for each rubric item you covered clearly. Pass mark: 80 percent of rubric items across all prompts. Redo any prompt below 70 percent after reviewing its module.

::explain
P: "Walk me through every radio on this drone and what happens when each one fails."
R: C2, telemetry, video/payload, Remote ID, GNSS, payload radio; Data rate and reliability needs; Failsafe per link; Combined vs separate links; Band choice per link

P: "Why does this link work at 120 m altitude and fail at 30 m?"
R: Fresnel zone intrusion; Ground-reflection multipath; Obstacles and terrain; Horizon; Path loss exponent near 2 at altitude

P: "Do a link budget for me, out loud, for a 900 MHz control link to 5 km."
R: Ptx dBm, losses, gains, EIRP; FSPL at 915 MHz ~91.7 dB at 1 km, +14 dB at 5 km; Sensitivity at data rate; Margin 10 to 20 dB; Hidden losses named

P: "Explain antennas to me: gain, patterns, polarization, and where you'd mount them on this airframe."
R: Gain is focus; Dipole doughnut and nulls; Omni vs directional; Linear vs circular and mismatch losses; Placement away from carbon/battery/other antennas, GNSS on top, diversity

P: "Why can't we just use 5 watts everywhere?"
R: 3 dB per doubling, square-root range gain; Legal limits (15.247, 97.215, licenses); Heat, battery, weight; Interference footprint; Desense of own receivers; Real limits are terrain, margin, noise

P: "Explain noise floor, sensitivity and desense, and how you'd test this drone for self-noise."
R: −174 dBm/Hz + bandwidth + NF; Sensitivity = noise + required SNR; First-stage NF; Desense = overload; Bench test procedure step by step

P: "Explain modulation and the data rate versus range trade, and why HD video breaks up before control does."
R: Shannon; Modulation order and SNR; FEC code rate; Bandwidth vs noise; Adaptive MCS; Control link narrow and robust

P: "Design a repeater drone for a wildfire incident and defend it."
R: Architecture choice (cross-band, split-site, MANET node, tethered vs free-flying); Coverage plot, altitude, dead zone; Isolation plan; Harmonic/IMD chart; Endurance/handoff; Authorization (agency channels, 90.423 check); FAA rules; Talkaround fallback

P: "We have three drones and a team in a valley. Build me the network."
R: Relay placement with LOS and Fresnel; Per-hop link budgets; Hop count and throughput; Channel plan and QoS; Redundancy and cut-vertex risk; Failure behavior

P: "What are the legal options for our links on a commercial job versus your personal experiments, and what changed for drone equipment in 2025 and 2026?"
R: Part 15 certified, 15.247 limits, antenna rules; Part 90 licensed; Part 88 5030 to 5091 MHz; Cellular plans; Part 97 non-commercial, no encryption, ID, 1 W telecommand; Covered List Dec 22 2025 and Jan 7 2026 exemptions; Part 108 status

P: "The link fails at 800 m. The spec says 5 km. Find it."
R: Connector/antenna check, VNA; Desense test; Spectrum survey; Reduced-power range test with rotation; Ground station height and body blocking; Settings (packet rate, power); Logs RSSI/LQ/SNR

P: "How do you keep a drone flying safely when its spectrum is congested or contested?"
R: Survey and channel plan; Margin; Spreading/hopping/FEC; Directional antennas; Band diversity; Authentication where legal; GNSS resilience; Lost-link autonomy; Emissions discipline
