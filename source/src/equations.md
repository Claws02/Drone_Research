---
id: equations
title: Key equations
kind: ref
---
Memorize these. Each line says what the equation tells you, so you can reason with it without a calculator.

| What | Equation | Rule of thumb |
|---|---|---|
| Wavelength | λ (m) = 300 / f (MHz) | 146 MHz ≈ 2 m, 440 MHz ≈ 68 cm, 915 MHz ≈ 33 cm, 2.4 GHz ≈ 12.5 cm, 5.8 GHz ≈ 5.2 cm |
| Decibels (power) | dB = 10 log10(P2/P1) | 3 dB = ×2, 10 dB = ×10, 20 dB = ×100 |
| Decibels (voltage) | dB = 20 log10(V2/V1) | 6 dB = ×2 voltage |
| dBm | dBm = 10 log10(P / 1 mW) | 0 dBm = 1 mW, 20 dBm = 100 mW, 30 dBm = 1 W, 37 dBm = 5 W |
| EIRP | EIRP (dBm) = Ptx − cable loss + antenna gain (dBi) | ERP = EIRP − 2.15 dB |
| dBd vs dBi | dBi = dBd + 2.15 | A dipole is 2.15 dBi |
| Free-space path loss | FSPL (dB) = 20 log10(d km) + 20 log10(f MHz) + 32.44 | ×2 distance = +6 dB, ×10 = +20 dB; ×2 frequency = +6 dB |
| Radio horizon | d (km) ≈ 4.12 (√h1 + √h2), heights in m | Drone at 120 m, person at 2 m: about 51 km |
| First Fresnel radius (midpoint) | r (m) = 8.66 √(D km / f GHz) | Keep 60 percent clear; 5 km at 2.4 GHz: r ≈ 12.5 m |
| Link budget | Prx = Ptx − Ltx + Gtx − PL − Lother + Grx − Lrx | Margin = Prx − Sensitivity |
| Thermal noise floor | N (dBm) = −174 + 10 log10(B Hz) + NF | 1 MHz: −114 dBm + NF |
| Sensitivity | S (dBm) = N + required SNR | Lower (more negative) is better |
| Friis noise cascade | F = F1 + (F2 − 1)/G1 + … | First stage sets the noise figure |
| Shannon capacity | C = B log2(1 + SNR) | Doubling bandwidth beats doubling power |
| Dipole length | Half-wave (ft) ≈ 468 / f (MHz); half-wave (m) ≈ 143 / f (MHz) | Quarter-wave ground plane: half of that |
| Antenna gain from beamwidth | G ≈ 30000 / (θE × θH), degrees | Narrower beam, more gain |
| Reflection coefficient | Γ = (Z − Z0)/(Z + Z0); SWR = (1 + \|Γ\|)/(1 − \|Γ\|) | SWR 2:1 loses about 0.5 dB; return loss = −20 log10 \|Γ\| |
| Third-order IMD | 2f1 − f2 and 2f2 − f1 | Lands near your own channels |
| Harmonics | n × f | 152 MHz × 6 = 912 MHz; 1575.42 MHz is GPS L1 |
| Fade margin (Rayleigh) | 10 dB ≈ 90 %, 20 dB ≈ 99 %, 30 dB ≈ 99.9 % availability | Plan 10 dB clear LOS, 20 dB with clutter |
| Antenna isolation, vertical | I (dB) ≈ 28 + 40 log10(d/λ) | Stack repeater antennas vertically |
| Antenna isolation, horizontal | I (dB) ≈ 22 + 20 log10(d/λ) | Much worse than vertical |
| Range from power | Δrange = 10^(ΔdB/20) | +6 dB ≈ ×2 range in free space |
| Relay throughput | Single-radio relay: about 1/2 per hop pair; multi-hop chain on one channel: roughly 1/n | Use separate radios or channels for each hop |
| Friis transmission | Pr = Pt × Gt × Gr × (λ / 4πd)² | The dB path loss formula is this equation in logs |
| Gain and aperture | G = 4π A_e / λ² | Same area: 4× the frequency gives 16× (12 dB) more gain |
| Knife-edge diffraction | v ≈ √2 · h / r1; J(v) ≈ 6.9 + 20 log10(√((v − 0.1)² + 1) + v − 0.1) | Grazing ≈ 6 dB; one Fresnel radius above the line ≈ 16 dB |
| Two-ray breakpoint | d ≈ 4 · ht · hr / λ | Beyond it, loss grows 12 dB per doubling |
| Foliage (Weissberger) | L ≈ 1.33 f(GHz)^0.284 d(m)^0.588 | 20 m of trees ≈ 10 dB at 2.4 GHz |
| Range from extra margin | ratio = 10^(ΔdB / 10n) | n = 2: 6 dB doubles range; n = 4: 12 dB does |
| Volts and dBm (50 Ω) | dBµV = dBm + 107 | 0.5 µV ≈ −113 dBm |
| Friis noise cascade | F = F1 + (F2 − 1)/G1 + (F3 − 1)/(G1 G2) | Loss before the LNA adds dB for dB |
| Third-order intermod level | P_IM3 ≈ 3 P_in − 2 IIP3 | 10 dB less input → 30 dB less intermod |
| Image frequency | f_image = f_RF ± 2 × IF | Front-end filter must reject it |
| SNR and Eb/N0 | SNR = Eb/N0 + 10 log10(R / B) | Half the data rate → about 3 dB more sensitivity |
| LoRa bit rate | Rb = SF × BW / 2^SF × CR | SF7/125 kHz ≈ 5.5 kb/s; SF12 ≈ 0.29 kb/s |
| Doppler | f_d = v / λ | 30 m/s at 5.8 GHz ≈ 580 Hz |
| Amplify-and-forward SNR | 1/SNR = 1/SNR1 + 1/SNR2 | Two 20 dB hops → 17 dB |
| Dead zone under a drone | r ≈ h × tan(null half-angle) | 120 m, 15° → about 32 m |
| Processing gain | Gp = 10 log10(chip rate / bit rate) | GPS C/A: about 43 dB |

## Mental math tricks

- **log10 of 2 is 0.3, of 3 is 0.48, of 5 is 0.7.** So 20 log10(5) = 14 dB.
- **FSPL anchors:** 1 km at 915 MHz ≈ 91.7 dB; 1 km at 2.4 GHz ≈ 100 dB; 1 km at 5.8 GHz ≈ 107.7 dB; 1 km at 146 MHz ≈ 75.7 dB. Add 6 dB per doubling of distance.
- **Power anchors:** 25 mW = 14 dBm, 100 mW = 20 dBm, 250 mW = 24 dBm, 500 mW = 27 dBm, 1 W = 30 dBm, 2 W = 33 dBm, 5 W = 37 dBm, 10 W = 40 dBm.
