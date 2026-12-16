# Drone RF course

A self-paced, two-week course on radio engineering for drones: decibels and link budgets, propagation, antennas, modulation, the radios used on real drones, relays and repeater drones, mesh networks, jamming, the rules, and a module on a real parts list. 16 modules, a midterm, a final, an oral exam, flashcards, interactive calculators, animations, 8 narrated video lessons, and a two-week study plan ending Dec 27, 2026.

## Take the course

**Open it here:** https://claws02.github.io/Drone_Research/

It is one HTML file (`index.html`) with everything built in, so it also works offline: download `index.html` and open it in any browser.

- **Your notes, quiz answers and progress** save in the browser on that device, for that address. Notes you took in another copy of the course (the claude.ai page or the offline file) don't carry over by themselves. Use **Backup file** in the course to save them there, then restore the file here. Restoring merges, and the newest version of each note wins.
- **Video lessons** play inside the page with no internet. The 32 linked YouTube videos need a connection.

## What's in this repo

| Path | What it is |
|---|---|
| `index.html` | The full interactive course |
| `downloads/Drone RF Course (phone).pdf` | The same course as a phone-size PDF, about 300 pages |
| `downloads/Drone RF Course (Obsidian).zip` | The course as an Obsidian vault, with tickable checklists and folded answers |
| `downloads/videos/` | The 8 video lessons (Days 5 to 12) as MP4s, silent with captions burned in |
| `source/src/` | Course text in Markdown (one file per module), video lesson scripts (`lessons.json`) and figures (`figs/`) |
| `source/build/` | Build script, page template, interactive widgets and animations |

## Rebuild after editing the source

```
cd source/build
python3 build.py
```

That writes `source/out/drone-rf-course.html` (copy it over `index.html`), the Obsidian pack and its zip, and `print.html`. The PDF is printed from `print.html` at 4.2 by 8.6 inches with backgrounds on. `source/out/` is not committed.

## Change log

- **Dec 16, 2026:** Put the whole course in this repo: current course as `index.html`, PDF, Obsidian pack, video MP4s and source. Replaced the two older course HTML files (they are still in the git history).
- **Dec 15, 2026:** Added 8 narrated video lessons for Days 5 to 12.
- **Dec 14, 2026:** Added Module 16 on the parts list, animations, flashcards, 32 videos and notes that save.
- **Dec 13, 2026:** First version: 15 modules, exams, PDF and Obsidian pack.

## Next tasks and possible follow-ups

- Try the Voice button in the video lessons on an iPhone; it hasn't been tested on a real phone.
- Add sound to the MP4s if a text-to-speech voice becomes available.
- Video lessons for Days 1 to 4 and 13, if they'd help.
