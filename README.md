# Boxing Bet Lab

A full working static web app prototype for a safety-first, personalized 6-month at-home boxing course for two complete beginners.

## How to run

Open `index.html` directly in a browser, or serve the folder with any static server.

Example:

```bash
cd boxing-bet-lab
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Included prototype features

- Landing page for the 6-month boxing bet concept
- Full onboarding for two friends
- Safety flags and medical-clearance reminders
- Personalized 24-week / 6-month course generation
- First/current week generation immediately after onboarding
- Daily workout player with readiness, warm-up, skill lesson, drills, bag work, strength/conditioning, cooldown, and log
- Round timer and session timer
- Adaptive weekly coach loop
- Monthly assessment and unlock logic
- Technique library
- Bag Work Studio with round builder and combo generator
- Strength and conditioning page
- Progress tracker and benchmark updates
- Manual video review checklist
- Friend challenge dashboard with safe scoring and badges
- localStorage persistence
- JSON export and browser reset

## Safety boundary

The app does not recommend unsupervised sparring, head contact, street fighting, hard partner drills, or dangerous impact training. It focuses on stance, guard, footwork, shadowboxing, safe bag work, skipping or alternatives, strength, mobility, balance, video self-review, boxing theory, and safe technique development.

Users should stop training for sharp pain, chest pain, dizziness, numbness, unusual shortness of breath, joint instability, or new/worsening pain. Users with heart issues, joint pain, breathing issues, dizziness, prior injuries, medical restrictions, or health concerns should seek medical clearance before training.


## Visual + Video Guides Update

This version adds built-in SVG image guides for stance, guard, footwork, punch paths, bag distance, shadowboxing, skipping, and hand wrapping. It also adds a Visual + Video Guides page with embedded external YouTube reference videos. Internet is required for embedded videos, but the app remains usable offline through the diagrams, written cues, and manual video review checklists.
