/*
  What's new, newest first. Shown in Settings → About.
  The app version is CHANGELOG[0].version.

  Every release: add an entry at the top (plain language, for the people
  using the app), and set VERSION in sw.js to "strength-<version>".
*/
window.CHANGELOG = [
  {
    version: "1.6", date: "2026-12", items: [
      "Change the order of a day’s blocks: tap Rearrange on the day, then drag the handles. Only that day changes, and Reset order puts it back",
      "Timed blocks are marked with ⏱️",
    ],
  },
  {
    version: "1.5", date: "2026-12", items: [
      "New Free workout block after the finisher (Tue–Fri): 2 exercises of your choice, 3 supersets, with the week’s reps and rest",
      "Turn it off in Settings → Workout",
    ],
  },
  {
    version: "1.4", date: "2026-12", items: [
      "New Settings: set your own rest times, change time, countdown and cool-down stretch",
      "Sound volume, a vibration switch and spoken voice cues",
      "Log weights in kg or lb",
      "Coach notes and auto-advance in the workout player",
      "About page with this list of changes",
    ],
  },
  {
    version: "1.3", date: "2026-10", items: [
      "Tap the magnifier next to an exercise in the workout to see pictures of how it’s done",
    ],
  },
  {
    version: "1.2", date: "2026-09", items: [
      "The program now repeats every 4 weeks (October = Sep 29 – Oct 24)",
      "The calendar shows the month name where a new month starts",
    ],
  },
  {
    version: "1.1", date: "2026-09", items: [
      "Timed blocks get a 5-second change between exercises",
      "5-minute cool-down stretch after every workout",
      "Removed the gym’s branding",
    ],
  },
  {
    version: "1.0", date: "2026-09", items: [
      "Calendar, full-screen workout player, rest timer, sounds, works offline",
    ],
  },
];
