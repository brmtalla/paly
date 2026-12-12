/* ------------------------------------------------------------------
   Paly app screens, rebuilt at iPhone point scale for the App Store
   shots. Layout, copy and colour follow the real app (src/theme,
   app/(tabs), app/class, app/study); the sample data is fictional so
   no student's course, name or number appears on the store listing.

   The frame cuts the phone at the tab bar, so roughly 795pt of body
   is visible. Each screen is built a little taller than that: content
   running past the cut reads as a screen you can scroll, where a
   screen that stops short just reads as empty.
   ------------------------------------------------------------------ */

/* ---------------- icons (24x24 stroke) ---------------- */

const P = {
  back: "M15 5 L8 12 L15 19",
  flame: "M12 3c3 4 5 5.4 5 8.6A5 5 0 0 1 7 11.6C7 9.5 8 8 9 7c.3 1.6 1 2.4 1.8 2.4C12 9.4 12 7 12 3Z",
  bulb: "M9.2 17a6 6 0 1 1 5.6 0 M9.5 20h5 M10 22h4",
  lock: "M7 10V8a5 5 0 0 1 10 0v2 M5.5 10h13v10h-13z",
  chat: "M4 5.5h16v11H11l-4.5 4v-4H4z",
  doc: "M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6",
  sparkle:
    "M12 3l1.9 4.9L19 10l-5.1 2.1L12 17l-1.9-4.9L5 10l5.1-2.1z M18 15.5l.8 2.1 2.2.9-2.2.9-.8 2.1-.8-2.1-2.2-.9 2.2-.9z",
  cap: "M12 4 2 9l10 5 10-5z M6 11.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5",
  cal: "M4 6h16v15H4z M4 11h16 M8 3v5 M16 3v5",
  person: "M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4.5 21a7.5 7.5 0 0 1 15 0",
  plus: "M12 5v14 M5 12h14",
  check: "M5 13l4.5 4.5L19 7",
  checkC: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M8 12.2l2.8 2.8L16 9.5",
  circle: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  close: "M6 6l12 12 M18 6L6 18",
  upload: "M12 16V4 M7.5 8.5 12 4l4.5 4.5 M4 16v3.5h16V16",
  pencil: "M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z",
  plane: "M21 3 10.5 13.5 M21 3l-7 18-3.5-7.5L3 10z",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M9.6 9.3A2.5 2.5 0 1 1 12 13v1.6 M12 17.4v.2",
  chev: "M9 5l7 7-7 7",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5.3l3.4 2",
  pin: "M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  refresh: "M20 12a8 8 0 1 1-2.6-5.9 M20 4v4h-4",
};

/** Stroke icon. `w` is the rendered size in points. */
function ic(name, w = 18, sw = 2) {
  return (
    `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" ` +
    `stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="${P[name]}"/></svg>`
  );
}

/* ---------------- shared chrome ---------------- */

function statusBar(time = "9:41") {
  return `
    <div class="sb">
      <div class="sb-time">${time}</div>
      <div class="sb-island"></div>
      <div class="sb-right">
        <svg width="18" height="13" viewBox="0 0 18 13" fill="currentColor">
          <rect x="0" y="9" width="3" height="4" rx="1"/>
          <rect x="5" y="6.5" width="3" height="6.5" rx="1"/>
          <rect x="10" y="3.5" width="3" height="9.5" rx="1"/>
          <rect x="15" y="0" width="3" height="13" rx="1"/>
        </svg>
        <svg width="17" height="13" viewBox="0 0 17 13" fill="none" stroke="currentColor"
             stroke-width="1.8" stroke-linecap="round">
          <path d="M1 4.4a11 11 0 0 1 15 0"/><path d="M4 7.5a7 7 0 0 1 9 0"/>
          <path d="M6.8 10.5a3 3 0 0 1 3.4 0"/>
        </svg>
        <div class="sb-batt"><i></i></div>
      </div>
    </div>`;
}

/** Sits below the frame's cut line on every shot, but keeps the mock honest. */
function tabBar(active) {
  const items = [
    ["cal", "Today"],
    ["cap", "Classes"],
    ["doc", "Notes"],
    ["sparkle", "Study"],
    ["person", "Profile"],
  ];
  return `
    <div class="tabs">
      ${items
        .map(
          ([n, l], i) =>
            `<div class="tab${i === active ? " on" : ""}">${ic(n, 24, 1.9)}<span>${l}</span></div>`
        )
        .join("")}
      <div class="home-ind"></div>
    </div>`;
}

function nav(title) {
  return `<div class="nav"><div class="back">${ic("back", 17, 2.4)}</div>
          <div class="title">${title}</div></div>`;
}

function sectionLabel(text, top = 20) {
  return `<div class="label" style="margin:${top}px 0 10px">${text}</div>`;
}

/* ---------------- screens ---------------- */

const SCREENS = {};

/* 1 — Study, scrolled to the chunk list. The hero shot: the SMS bubble
       overlays the lower left, so the app and the text it sends read
       together. Section order matches the real screen. */
SCREENS.study = () => `
  <div class="phone">
    ${statusBar("8:12")}
    <div class="body">
      ${nav("Applied Systems Design")}

      ${sectionLabel("Daily chunks", 16)}

      <div class="card" style="margin-bottom:10px">
        <div class="spread">
          <div class="pill">${ic("bulb", 11, 2.3)} Takeaway</div>
          <div class="t3">Day 3</div>
        </div>
        <div class="t2" style="margin-top:9px">
          Design the constraint first — the solution follows from it. A system is
          people and process, not only the tool.
        </div>
      </div>

      <div class="card" style="margin-bottom:10px">
        <div class="spread">
          <div class="pill amber">${ic("help", 11, 2.3)} Recall</div>
          <div class="t3">Day 4</div>
        </div>
        <div class="t2" style="margin-top:9px">
          Name the three forces that pull a systems design out of shape over a
          product's life.
        </div>
      </div>

      <div class="card" style="margin-bottom:10px">
        <div class="spread">
          <div class="pill">${ic("sparkle", 11, 2.3)} Flashcard</div>
          <div class="t3">Day 4</div>
        </div>
        <div class="t2" style="margin-top:9px">
          Feedback loop → the path by which an output re-enters the system as an
          input.
        </div>
      </div>

      ${sectionLabel("Quizzes")}

      <div class="card row" style="gap:12px">
        <div class="glyph">${ic("cap", 18)}</div>
        <div class="grow">
          <div class="t1" style="font-size:15px">Module 9 check</div>
          <div class="t3" style="margin-top:2px">5 questions · 3 min</div>
        </div>
        <div class="pill amber">Due Tue</div>
      </div>

      <div class="btn ghost" style="margin-top:12px;height:44px;font-size:14px">
        ${ic("refresh", 16, 2.2)} Request next chunk
      </div>

      ${sectionLabel("Text me")}

      <div class="card">
        <div class="row" style="gap:12px">
          <div class="glyph solid">${ic("chat", 19)}</div>
          <div class="grow">
            <div class="t1">Send the next chunk</div>
            <div class="t3" style="margin-top:2px">Arrives 8:30am, before class</div>
          </div>
        </div>
        <div class="btn sm" style="margin-top:12px;height:38px;background:#6366F1;color:#fff">
          ${ic("plane", 15, 2.2)} Text me now
        </div>
      </div>
    </div>
    ${tabBar(3)}
  </div>`;

/* 2 — Class detail: the upload surface. */
SCREENS.classDetail = () => {
  const uploads = [
    ["Module 9 — Systems in practice", "PDF · 42 slides", "Ready"],
    ["Module 8 — Feedback loops", "PDF · 31 slides", "Ready"],
    ["Week 7 lecture notes", "DOCX · 6 pages", "Ready"],
    ["Module 7 — Constraints", "PDF · 28 slides", "Ready"],
    ["Course outline", "PDF · 4 pages", "Ready"],
  ];
  return `
  <div class="phone">
    ${statusBar("4:39")}
    <div class="body">
      ${nav("Applied Systems Design")}

      <div class="row" style="gap:16px;margin:2px 0 14px 4px">
        <div class="row eyebrow" style="gap:5px">${ic("pin", 13, 2.1)} Room 204</div>
        <div class="row eyebrow" style="gap:5px">${ic("clock", 13, 2.1)} Tue · 18:10</div>
      </div>

      <div class="card row" style="gap:12px">
        <div class="glyph">${ic("person", 18)}</div>
        <div class="grow"><div class="t1" style="font-size:15px">Professor Morgan Hale</div></div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
        <div class="card" style="padding:14px">
          <div class="glyph">${ic("pencil", 18)}</div>
          <div class="t1" style="margin-top:9px;font-size:15px">Take notes</div>
        </div>
        <div class="card" style="padding:14px;outline:2.5px solid #FBC54F;outline-offset:-1px">
          <div class="glyph solid">${ic("upload", 18)}</div>
          <div class="t1" style="margin-top:9px;font-size:15px">Upload slides</div>
        </div>
        <div class="card" style="padding:14px">
          <div class="glyph">${ic("sparkle", 18)}</div>
          <div class="t1" style="margin-top:9px;font-size:15px">Synthesize</div>
        </div>
        <div class="card" style="padding:14px">
          <div class="glyph">${ic("cap", 18)}</div>
          <div class="t1" style="margin-top:9px;font-size:15px">Study</div>
        </div>
      </div>

      ${sectionLabel("Uploads (5)")}

      ${uploads
        .map(
          ([name, meta, state]) => `
        <div class="card row" style="gap:12px;margin-bottom:9px;padding:13px 16px">
          <div class="glyph">${ic("doc", 17)}</div>
          <div class="grow">
            <div class="t1" style="font-size:14px">${name}</div>
            <div class="t3" style="margin-top:2px">${meta}</div>
          </div>
          <div class="pill green">${ic("check", 10, 3)} ${state}</div>
        </div>`
        )
        .join("")}
    </div>
    ${tabBar(1)}
  </div>`;
};

/* 3 — Study tab: the chunk stream across every class. */
SCREENS.chunks = () => {
  const items = [
    ["bulb", "", "Takeaway", "Systems design connects people, tools and process over time.", "Day 1", true],
    ["help", "amber", "Recall", "What breaks first when a feedback loop runs too slowly?", "Day 2", true],
    ["sparkle", "", "Flashcard", "Constraint → the limit that shapes every downstream choice.", "Day 2", true],
    ["bulb", "", "Takeaway", "Design the constraint first — the solution follows from it.", "Day 3", false],
    ["help", "amber", "Recall", "Name three forces that pull a design out of shape.", "Day 4", false],
    ["sparkle", "", "Flashcard", "Feedback loop → an output that re-enters as an input.", "Day 4", false],
  ];
  return `
  <div class="phone">
    ${statusBar("4:38")}
    <div class="body">
      <div class="h-screen" style="margin:6px 0 14px">Study</div>

      <div class="seg">
        <div class="on"><b>12</b>PROMPTS</div>
        <div><b>3</b>QUIZZES</div>
      </div>

      <div class="row" style="gap:10px;margin:18px 0 10px">
        <div class="label" style="margin:0">This week</div>
        <div class="grow bar" style="margin-left:4px"><i style="width:60%"></i></div>
        <div class="eyebrow" style="font-size:12px">3 of 5</div>
      </div>

      ${items
        .map(
          ([icn, tone, lbl, txt, day, done]) => `
        <div class="card row" style="gap:12px;margin-bottom:9px;padding:14px 16px">
          <div class="grow">
            <div class="spread">
              <div class="pill ${tone}">${ic(icn, 11, 2.3)} ${lbl}</div>
              <div class="t3">${day}</div>
            </div>
            <div class="t2" style="margin-top:8px${done ? ";color:#8A8A95" : ""}">${txt}</div>
          </div>
          <div style="flex:none;color:${done ? "#10B981" : "#D2D2DC"}">
            ${ic(done ? "checkC" : "circle", 22, 2)}
          </div>
        </div>`
        )
        .join("")}
    </div>
    ${tabBar(3)}
  </div>`;
};

/* 4 — Quiz, mid-question. Shows the selected-answer state fixed in 9418787:
       a ring on the row plus a filled letter chip, never a blank white chip. */
SCREENS.quiz = () => `
  <div class="phone">
    ${statusBar("4:16")}
    <div class="body">
      <div class="spread" style="height:44px">
        <div style="width:34px;height:34px;margin-left:-6px;border-radius:12px;
             display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.14)">
          ${ic("close", 16, 2.4)}
        </div>
        <div class="label" style="margin:0">Question 2 of 5</div>
        <div style="width:34px"></div>
      </div>

      <div class="bar" style="margin:2px 0 8px"><i style="width:40%"></i></div>
      <div class="eyebrow" style="text-align:center;font-size:12px">Applied Systems Design · Module 9</div>

      <div class="card" style="padding:26px;margin-top:22px">
        <div style="font-size:21px;font-weight:750;line-height:1.32;letter-spacing:-0.025em">
          What is the primary difference between product management and project
          management?
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:14px;margin-top:24px">
        <div class="opt" style="padding:19px;font-size:15px"><div class="mark">A</div>
          <div>Budget ownership versus team ownership</div></div>
        <div class="opt sel" style="padding:19px;font-size:15px"><div class="mark">B</div>
          <div>Long-term product value versus delivery of a defined scope</div></div>
        <div class="opt" style="padding:19px;font-size:15px"><div class="mark">C</div>
          <div>Fixed scope versus evolving scope</div></div>
        <div class="opt" style="padding:19px;font-size:15px"><div class="mark">D</div>
          <div>None of the above</div></div>
      </div>

      <div class="btn" style="margin-top:26px;height:52px;font-size:16px">Submit answer</div>

      <div class="row" style="gap:7px;justify-content:center;margin-top:22px">
        ${[1, 1, 0, 0, 0]
          .map(
            (done) =>
              `<div style="width:8px;height:8px;border-radius:4px;background:${
                done ? "#FBC54F" : "rgba(255,255,255,.28)"
              }"></div>`
          )
          .join("")}
      </div>
      <div class="eyebrow" style="text-align:center;margin-top:10px;font-size:12px">
        Pass 4 of 5 to unlock the next chunk
      </div>
    </div>
  </div>`;

/* 5 — Today. */
SCREENS.today = () => `
  <div class="phone">
    ${statusBar("9:41")}
    <div class="body">
      <div class="sheet row" style="gap:10px;padding:10px 14px">
        <span style="font-size:15px">⭐</span>
        <div style="font-size:14px;font-weight:750">45<span class="muted" style="font-weight:500"> / 200</span></div>
        <div class="grow bar" style="margin-left:4px"><i style="width:22%"></i></div>
      </div>

      <div style="margin:16px 0 14px">
        <div class="eyebrow">Wednesday, April 8</div>
        <div class="h-screen" style="margin-top:4px">Good morning!</div>
      </div>

      <div class="card">
        <div class="row" style="gap:10px">
          <div class="glyph">${ic("cal", 18)}</div>
          <div class="t1">Today's overview</div>
        </div>
        <div class="row" style="margin-top:14px;text-align:center">
          ${[
            ["3", "Classes"],
            ["2", "Prompts"],
            ["1", "Completed"],
          ]
            .map(
              ([n, l]) => `<div class="grow">
                <div style="font-size:26px;font-weight:800;letter-spacing:-.03em">${n}</div>
                <div style="font-size:10px;font-weight:700;letter-spacing:.11em;
                     text-transform:uppercase;color:#7A7A7A;margin-top:2px">${l}</div>
              </div>`
            )
            .join("")}
        </div>
      </div>

      ${sectionLabel("Next class", 18)}
      <div class="card spread">
        <div>
          <div class="t1">Applied Systems Design</div>
          <div class="t3" style="margin-top:3px">18:10 – 20:00 · Room 204</div>
        </div>
        <div class="pill">${ic("pencil", 11, 2.3)} Notes</div>
      </div>

      ${sectionLabel("Study prompts", 18)}
      <div class="card" style="margin-bottom:10px">
        <div class="spread">
          <div class="pill">${ic("bulb", 11, 2.3)} Takeaway</div>
          <div class="t3">2 min</div>
        </div>
        <div class="t2" style="margin-top:9px">
          Design the constraint first — the solution follows from it. A system is
          people and process, not only the tool.
        </div>
        <div class="row" style="gap:8px;margin-top:13px">
          <div class="btn sm" style="background:#6366F1;color:#fff;flex:1">
            ${ic("check", 14, 2.6)} Mark done
          </div>
          <div class="btn sm" style="background:rgba(99,102,241,.10);color:#6366F1;box-shadow:none">
            Later
          </div>
        </div>
      </div>

      <div class="card">
        <div class="spread">
          <div class="pill amber">${ic("help", 11, 2.3)} Recall</div>
          <div class="t3">1 min</div>
        </div>
        <div class="t2" style="margin-top:9px">
          What breaks first when a feedback loop runs too slowly?
        </div>
      </div>

      ${sectionLabel("Today's classes", 18)}

      <div class="card row" style="gap:12px;margin-bottom:9px;padding:13px 16px">
        <div class="glyph">${ic("cap", 17)}</div>
        <div class="grow">
          <div class="t1" style="font-size:14px">Decision Strategy</div>
          <div class="t3" style="margin-top:2px">14:20 – 15:50</div>
        </div>
        <div style="color:#C9C9D4">${ic("chev", 16, 2.4)}</div>
      </div>

      <div class="card row" style="gap:12px;padding:13px 16px">
        <div class="glyph">${ic("cap", 17)}</div>
        <div class="grow">
          <div class="t1" style="font-size:14px">Applied Systems Design</div>
          <div class="t3" style="margin-top:2px">18:10 – 20:00</div>
        </div>
        <div style="color:#C9C9D4">${ic("chev", 16, 2.4)}</div>
      </div>
    </div>
    ${tabBar(0)}
  </div>`;

/* 6 — Classes. */
SCREENS.classes = () => {
  const days = ["M", "T", "W", "T", "F"];
  const list = [
    ["Applied Systems Design", "Tue · 18:10", [1], "12 prompts"],
    ["Decision Strategy", "Mon, Wed · 14:20", [0, 2], "8 prompts"],
    ["Organizational Behavior", "Thu · 09:00", [3], "5 prompts"],
    ["Data for Managers", "Fri · 11:30", [4], "9 prompts"],
    ["Operations & Supply", "Mon · 16:00", [0], "6 prompts"],
    ["Organic Chemistry II", "Wed · 10:15", [2], "4 prompts"],
  ];
  return `
  <div class="phone">
    ${statusBar("9:41")}
    <div class="body">
      <div class="spread" style="margin:6px 0 16px">
        <div class="h-screen">Classes</div>
        <div class="glyph lg solid" style="border-radius:15px">${ic("plus", 20, 2.6)}</div>
      </div>

      <div class="seg">
        <div class="on"><b>6</b>ACTIVE</div>
        <div><b>7</b>ASSIGNMENTS</div>
      </div>

      <div style="margin-top:16px">
        ${list
          .map(
            ([name, when, on, prompts]) => `
          <div class="card" style="margin-bottom:10px;padding:14px 16px">
            <div class="spread">
              <div class="grow">
                <div class="t1">${name}</div>
                <div class="t3" style="margin-top:3px">${when}</div>
              </div>
              <div style="color:#C9C9D4">${ic("chev", 17, 2.4)}</div>
            </div>
            <div class="row" style="gap:6px;margin-top:11px">
              ${days
                .map(
                  (d, i) =>
                    `<div style="width:24px;height:24px;border-radius:12px;display:flex;
                      align-items:center;justify-content:center;font-size:11px;font-weight:700;
                      ${
                        on.includes(i)
                          ? "background:#6366F1;color:#fff"
                          : "background:rgba(26,26,26,.06);color:#A3A3A3"
                      }">${d}</div>`
                )
                .join("")}
              <div class="grow"></div>
              <div class="pill">${prompts}</div>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>
    ${tabBar(1)}
  </div>`;
};

/* 2 — The Messages thread. Paly delivers through SendBlue (iMessage with an
       SMS fallback), so its messages are received bubbles — grey, on the
       left — and only the student's replies are blue. Message text uses the
       real templates from supabase/functions/_shared/promptMessage.ts and
       deliver-prompts; the two-way Q&A is the shipped inbound feature in
       sendblue-inbound (`handleQuestion`), which is Pro-gated. */
SCREENS.imessage = () => `
  <div class="phone light">
    ${statusBar("8:34")}

    <div class="imsg-nav">
      <div class="chev">${ic("back", 22, 2.6)}</div>
      <img src="../../assets/icon.png" alt="" />
      <div class="who">Paly ${ic("chev", 9, 3)}</div>
    </div>

    <div class="thread">
      <div class="stamp"><b>Today</b> 8:30 AM</div>

      <div class="msg them">
        <div class="bub">
          <span class="hdr">📚 Organic Chemistry II · Key takeaway, day 2</span>
          <ul>
            <li>A stereocentre is a carbon with four different groups attached.</li>
            <li>That one feature is what makes a molecule chiral.</li>
          </ul>
        </div>
      </div>

      <div class="msg me">
        <div class="bub">wait so diastereomers arent mirror images?</div>
      </div>

      <div class="msg them">
        <div class="bub">
          Right — enantiomers are the mirror images. Diastereomers differ at some
          stereocentres but not all, so melting point and solubility actually
          differ. That's the bit the quiz will go after 👀
        </div>
      </div>

      <div class="msg me">
        <div class="bub">ok that finally clicked</div>
      </div>

      <div class="msg them">
        <div class="bub">Nice — that's 4 days in a row. I'll send Thursday's before class 🔥</div>
      </div>

      <div class="msg them">
        <div class="bub">
          Paly here! 📋 Your quiz for Organic Chemistry II is ready. Pass it before
          tomorrow's class to keep your 4-day streak alive!
        </div>
      </div>
    </div>

    <div class="imsg-input">
      <div class="plus">${ic("plus", 19, 2.4)}</div>
      <div class="field">iMessage</div>
    </div>
  </div>`;
