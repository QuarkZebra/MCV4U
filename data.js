/* ═══════════════════════════════════════════════════════════
   MCV4U COURSE DATA — this is the only file you edit.
   Semester 2, 2026–27: 88 class days, Mon Feb 1 to Wed Jun 16 2027,
   dated from MCV4U Course Plan 2027 S2.

   Each day looks like:
     {d:2, iso:"2027-02-02", topic:"Rationalizing", num:"1.2",
      note:"", ans:"", extras:[]}

   - note: paste the URL of the blank note & practice problems.
           Empty "" shows a greyed-out link with "Coming soon".
   - ans:  paste the URL of the answers. Empty "" is greyed out
           with "Coming soon"; once filled it goes live with the
           ☠︎ "do not look" hover. ansLabel renames the link
           ("Solutions" on the practice exam and review stations).
   - num:  the note number shown to students ("1.2 Blank Note &
           Practice Problems"). Days with no note (tests, work
           periods) just leave num out. noteLabel overrides the
           whole label when a day has no clean number (reviews,
           practice quizzes, speed quizzes).
   - flag: "pquiz" | "quiz" | "test" | "exam" tints the row and puts
           a flag at the top of the day; "review" only tints it.
   - covers: the topics written inside that flag, after the colon
           ("PRACTICE QUIZ: 1.2–1.5"). Leave "" and the flag is just
           the word.
   - topic: the lesson taught that day. On a flagged day it sits
           below the flag; leave "" if nothing else happens.
   - extras: [ ["Title","https://…","kind"], … ]
           kind = "doc" (worksheet/handout), "ans" (solutions,
           shows the ☠︎ warning), "vid" (video), "skills"
           (Prerequisite Skills sheet).

   D(id) is shorthand for a Google Drive link — paste either a
   full URL or D("fileId"), both work.

   KEYS: every KEY's id is stashed in a comment right after ans:""
   — after class, move it into the ans field. Speed Quiz II's key
   is a commented-out extras entry: uncomment it after class.

   UNITS 1–4 link the LaTeX notes rebuilt in Oct 2026. UNITS 5–7
   link the 2026 vectors notes (to be rebuilt); their 2026 textbook
   homework is kept in a comment on each day, not shown on the site.

   SHARING: the notes live in the gmail Drive (Classes/02B MCV4U).
   They open for students only once each unit folder (01 Calc Intro
   to 07 Lines & Planes) is set to "anyone with the link, viewer".
   Never share Assessments/ (tests, exams, SOLUTIONS). The outline
   is in Course Planning/Public, already shared.

   To Save Time:

   git add . && git commit -m "1.2 key add" && git push origin main
   ═══════════════════════════════════════════════════════════ */

const D = id => `https://drive.google.com/file/d/${id}/view`;

const COURSE = {
  code: "MCV4U",
  title: "Calculus & Vectors",
  sub: "Grade 12 · University Preparation",

  /* Pinned under the title, above the units: [label, url, kind, warn].
     kind = "outline" | "routine" | "calc". A warn string shows as a hazard
     note on hover (desktop) or first tap (phone). */
  essentials: [
    ["Course Outline",D("1_I277HeaNLCcZnPxaKvVWXA7BaKM-TSm"),"outline"],   /* Course Planning/Public, LaTeX outline of 12 Oct 2026 */
    ["Approved Calculators",D("1Hq2HE1EzSy2frKT0pfDUSWshgf0GB7A1"),"calc","Must be one of these exact models"],
  ],

  units: [
  /* ── INTRODUCTION TO CALCULUS ────────────────────────────── */
  {name:"Introduction to Calculus", days:[
    {d:1, iso:"2027-02-01", topic:"Introduction to Calculus", num:"1.1",
      note:D("1ajuuuMcajyecMPlMl-T8G81n63AKI4EM"),
      ans:D("1QAwtlBdgtuCOChwEkmdF5jMgjAsuYoot"), /* key: D("1QAwtlBdgtuCOChwEkmdF5jMgjAsuYoot") */
      extras:[["Unit 1 Prerequisite Skills", D("1xWNhVo-Dk2Ri_aU2-h4eRZ9TyDawi2g-"), "skills"],
              ["Basic Skills Review", D("1aMuLCLJ0HEaUJA44qXr8Vd-gys5t6g85"), "skills"],
              ["Approximating the Instantaneous Rate of Change (5 min)", "https://www.youtube.com/watch?v=jTvTthjtIrk", "vid"],
              ["Khan Academy: Secant Lines and Average Rate of Change (5 min)", "https://www.youtube.com/watch?v=0z_MDIWMBwU", "vid"],
              ["Ms. Havrot’s Videos", "https://www.youtube.com/c/MsHavrotsCanadianUniversityMathPrerequisites/playlists", "vid"],
              ["TVO Learn: MCV4U", "https://tvolearn.com/collections/courses/products/mcv4u-calculus-and-vectors", "doc"]]},
    {d:2, iso:"2027-02-02", topic:"Rationalizing", num:"1.2",
      note:D("18cI94Y4fW1MtPsLBYsbZclSg0Xnz8weC"),
      ans:"", /* key: D("1mHskIc9XUN3CAQAUo8ze7gJBP4PYIeXw") */
      extras:[["Core Concepts: Rationalizing (answers included)", D("1WSn00r1BV8PaOsLzZFmFP8chI5wKyqqc"), "skills"],
              ["Rationalizing the Numerator (6 min)", "https://www.youtube.com/watch?v=Su7KluuWMhE", "vid"],
              ["Ms. Havrot: Rationalizing Radical Expressions (Calculus 1.1, 9 min)", "https://www.youtube.com/watch?v=Yh-5B9VIHOY", "vid"],
              ["What Are These Symbols?", "https://www.youtube.com/watch?v=fUCEg3HznX4", "vid"],
              ["Khan Academy: Rationalizing", "https://www.youtube.com/watch?v=ENIUcjdPO54", "vid"]]},
    {d:3, iso:"2027-02-03", topic:"Slope of a Tangent", num:"1.3",
      note:D("1esaQ0YCo5tAfpXJS84_Hjc3xNkJAmLzL"),
      ans:"", /* key: D("1u9r1FmpYnwflJ5JrBV62WZB0TzFrNEcZ") */
      extras:[["Core Concepts: The Slope of a Tangent (answers included)", D("1NVdpPAVI5jANn1HTLBALmTFrvu-3LaAA"), "skills"],
              ["Prerequisite Skills", D("1geuqBK6jy6EgInleW0rE0h0Fy_qo0-J3"), "skills"],
              ["Tangent Line Sim (Desmos)", "https://www.desmos.com/calculator/8gstpreekm", "doc"],
              ["Secant Line Approaching a Tangent Line, Animated (3 min)", "https://www.youtube.com/watch?v=9aWZGbBSwas", "vid"],
              ["Mario's Math: Tangent Line Using the Difference Quotient (3 min)", "https://www.youtube.com/watch?v=Rs9wLm9g91o", "vid"],
              ["Mario's Math: Slope at a Point Using the Difference Quotient (4 min)", "https://www.youtube.com/watch?v=WmtRYTXvi8Q", "vid"]]},
    {d:4, iso:"2027-02-04", topic:"Rates of Change", num:"1.4",
      note:D("1EUaufRWU6N2zjKkr4Kmyw7MZllXiNNBl"),
      ans:"", /* key: D("1-f154vuGApWhDdcRhFWJRWrDnvzc-dIP") */
      extras:[["Core Concepts: Rates of Change (answers included)", D("1_G1RZzEocuJEcI2WpS0K82H7GVLKLCLR"), "skills"],
              ["Instantaneous Velocity and Limits (5 min)", "https://www.youtube.com/watch?v=NMgk8fpZhBU", "vid"],
              ["Instantaneous Velocity Example (3 min)", "https://www.youtube.com/watch?v=jX2-K_GkYuc", "vid"],
              ["Ms. Havrot: Rates of Change (Calculus 1.3, 13 min)", "https://www.youtube.com/watch?v=6yp6eRcXoeQ", "vid"],
              ["Average & Instantaneous Rate of Change", "https://www.youtube.com/watch?v=4Up5gsDeluw", "vid"]]},
    {d:5, iso:"2027-02-05", topic:"Limits", num:"1.5",
      note:D("1VrzTiaMPZezKhMH4ukZqJIVkmM1xq-x5"),
      ans:"", /* key: D("1HIsK9CPtEZeYqzWMYNfQnnMcxoTK_4Uj") */
      extras:[["Core Concepts: Limits from Graphs and Tables (answers included)", D("1H6AmslS5F0JbGxgsybv8xRGbNomqjiQg"), "skills"],
              ["Limits Extra Practice (answers included)", D("1J1vq-MaqeM-L8BT0CuXGDlrLIWeDKDhx"), "doc"],
              ["Khan Academy: Limits by Factoring (6 min)", "https://www.youtube.com/watch?v=EAa3J_nDkoI", "vid"],
              ["Khan Academy: Limits from Graphs (6 min)", "https://www.youtube.com/watch?v=mols6pMKrto", "vid"],
              ["Khan Academy: Introduction to Limits (8 min)", "https://www.youtube.com/watch?v=W0VWO4asgmk", "vid"],
              ["Problems with Zero", "https://www.youtube.com/watch?v=BRRolKTlF6Q", "vid"],
              ["The Opposite of Infinity", "https://www.youtube.com/watch?v=WYijIV5JrKg", "vid"]]},
    {d:6, iso:"2027-02-08", flag:"pquiz", covers:"1.2–1.5", topic:"", noteLabel:"U1 Practice Quiz",
      note:D("1n993GpuMD48uvNfUNj_CGCnfcsLsq1KN"),
      ans:"", /* key: D("1ZcfuI4oHsCEqzAvptU4gPZThQ3UvklqB") */
      extras:[["Evaluating Limits Practice (answers included)", D("1h99YM0ZSSyqD-MzU2JFZadyuq3iZ6GpJ"), "doc"]]},
    {d:7, iso:"2027-02-09", topic:"Properties of Limits", num:"1.6",
      note:D("118IvMinkFc3W5cEs5PR-gdVp9XssixLc"),
      ans:"", /* key: D("1OhfMOnPKc36FXh6mTNT101QMV53LxUDn") */
      extras:[["Core Concepts: Evaluating Limits (answers included)", D("1EVsFYYOM4_NCqOucioJ0BwAnzGttBhdp"), "skills"],
              ["Khan Academy: Limit Properties (5 min)", "https://www.youtube.com/watch?v=lSwsAFgWqR8", "vid"],
              ["Limits at Infinity of a Rational Function (6 min)", "https://www.youtube.com/watch?v=iUbvL-GJZbA", "vid"],
              ["Khan Academy: Limits by Rationalizing (10 min)", "https://www.youtube.com/watch?v=yVWxxQ7SMOw", "vid"]]},
    {d:8, iso:"2027-02-10", topic:"Continuity", num:"1.7",
      note:D("13QYRU5Y7Q1RGCsSpxYUhqE_BxWQzrnw5"),
      ans:"", /* key: D("13Fy0988Xc3RxgZoopuKIaY521DHfiNqH") */
      extras:[["Core Concepts: Continuity (answers included)", D("1OE3srUZ-yfjJILHuqdXwnDx7c6r2OMJ-"), "skills"],
              ["Introduction to Continuity: The 3 Conditions (4 min)", "https://www.youtube.com/watch?v=vKtSA-oeq4I", "vid"],
              ["Khan Academy: Types of Discontinuities (7 min)", "https://www.youtube.com/watch?v=NVGBq_V-F6U", "vid"],
              ["3-Step Continuity Test with Piecewise Functions (10 min)", "https://www.youtube.com/watch?v=WT7oxiiFYt8", "vid"]]},
    {d:9, iso:"2027-02-11", flag:"review", topic:"Unit 1 Review", noteLabel:"Unit 1 Review",
      note:D("1pDEWhXw7NJbxkWg1IdYQ98v8lg_PUYW5"),
      ans:"", /* key: D("1SqD_4x3nf7r-ZVjydjzL6fa2fZFmhuBm") */
      extras:[["Unit 1 Summary", D("1nL2_9N0htkzF3R68ZniUbYNHisO63EOY"), "summary"],
              ["Core Concepts Review", D("1nAj-pJLFJXT09hhn4pNQR-VpBLlPuqhr"), "skills"], ["Solutions", D("1cBzfcNT1wCyo8PaKD4VPQI-5MciUnibG"), "ans"]]},
    {d:10, iso:"2027-02-12", flag:"test", covers:"Unit 1", topic:"",
      extras:[]},
  ]},

  /* ── DERIVATIVES ─────────────────────────────────────────── */
  {name:"Derivatives", days:[
    {d:11, iso:"2027-02-16", topic:"The Derivative", num:"2.1",
      note:D("1KQkeLO7J3lZnvbvtjH_3jz9SgDP7J6B_"),
      ans:"", /* key: D("1T8bIQ9-1Nc5v_eFl8g0zWPsTq1BOGVnw") */
      extras:[["Unit 2 Prerequisite Skills", D("1vjKVXCIGq3HewK2MstPyAgCy1tvK3RvE"), "skills"],
              ["Core Concepts: The Derivative Function (answers included)", D("16cwKU2uJHVAkgXEGystdkFAv-ZLo8SJu"), "skills"],
              ["Khan Academy: Sketching the Graph of a Derivative (5 min)", "https://www.youtube.com/watch?v=eVme7kuGyuo", "vid"],
              ["Mario's Math: The Derivative from the Limit Definition (12 min)", "https://www.youtube.com/watch?v=0njTsbxe8Oo", "vid"],
              ["Ms. Havrot: The Derivative Function (2.1, 13 min)", "https://www.youtube.com/watch?v=5DPVkcEOd3s", "vid"],
              ["How You Could Have Come Up with Calculus", "https://www.youtube.com/watch?v=WUvTyaaNkzM", "vid"],
              ["Derivatives: A Physics Perspective", "https://www.youtube.com/watch?v=ObHJJYvu3RE", "vid"]]},
    {d:12, iso:"2027-02-17", topic:"Power Rule", num:"2.2",
      note:D("140qn8wTSipqyBIc56BDajTlhSQuqTwPx"),
      ans:"", /* key: D("1M-DnGGjZV_v6l9lPZT07Gqk2NaBQA8Yo") */
      extras:[["Core Concepts: The Power Rule (answers included)", D("13DjOAVldsABpavGOm00eCMjVm5IN1Wrs"), "skills"],
              ["Khan Academy: Power Rule with Roots and Reciprocals (4 min)", "https://www.youtube.com/watch?v=H-v4oraDjuM", "vid"],
              ["JensenMath: Derivatives of Polynomial Functions (11 min)", "https://www.youtube.com/watch?v=6WjSyrIftm8", "vid"],
              ["Khan Academy: Power Rule", "https://www.youtube.com/watch?v=bRZmfc1YFsQ", "vid"],
              ["Power Rule: Intuitive Proof", "https://www.youtube.com/watch?v=_yDsJ-P_X9g", "vid"],
              ["Power Rule: Proof by the Binomial Theorem", "https://www.youtube.com/watch?v=OSDutJBx_TM", "vid"]]},
    {d:13, iso:"2027-02-18", topic:"Product Rule", num:"2.3",
      note:D("1gEPrpzEWcysMr7ev_c9LNZiUBv8JHqpl"),
      ans:"", /* key: D("1o3Wj0JvZLf1my5pUk_ucjhqAyM4q6b_J") */
      extras:[["Core Concepts: The Product Rule (answers included)", D("1os6oPy0f-TLHX9ZvLl0s9t_mMVlY1WWR"), "skills"],
              ["Product Rule as a Growing Rectangle (4 min)", "https://www.youtube.com/watch?v=y9mq3i7P5rw", "vid"],
              ["JensenMath: Product Rule (9 min)", "https://www.youtube.com/watch?v=s1vw5ehLLjY", "vid"],
              ["Ms. Havrot: The Product Rule (2.3, 16 min)", "https://www.youtube.com/watch?v=DbwcyVvHVcQ", "vid"]]},
    {d:14, iso:"2027-02-19", flag:"quiz", topic:"Speed Quiz I", noteLabel:"Speed Quiz I",
      note:D("1Cor7Tb3IdjhE8tf6ODOSivxkRLX92Qas"),
      ans:"", /* key: D("1ThVUJwTpgcefQLB2KaTImW-lvxLt-U3c") */
      extras:[]},
    {d:15, iso:"2027-02-22", topic:"Quotient Rule", num:"2.4",
      note:D("1d3uWckq-YlbCcqHugo_Jco4IutAgTwc1"),
      ans:"", /* key: D("169sxJnmF9QtbLwcQIdOPr_lt1cKz7SYz") */
      extras:[["Core Concepts: The Quotient Rule (answers included)", D("15sjrVLlsOuAXtWnXQVcuFgHTNFfL_tEq"), "skills"],
              ["Quotient Rule Practice", D("19NqPMhaMJ0-Ld9nwvGA-enzjZSwMYA-s"), "doc"],
              ["Answers", D("1UteoBo4A8I7EQ6x7N9mlDG0aiXLe79Xt"), "ans"],
              ["JensenMath: Quotient Rule (10 min)", "https://www.youtube.com/watch?v=fGOHZmjtJAg", "vid"],
              ["Ms. Havrot: The Quotient Rule (2.4, 14 min)", "https://www.youtube.com/watch?v=_HRT0AouBZw", "vid"]]},
    {d:16, iso:"2027-02-23", topic:"Chain Rule", num:"2.5",
      note:D("1wvwEunx0dKL4GDcoZ6eJxWYqR6g_kf-1"),
      ans:"", /* key: D("10-gK8Y6nU6_I-PC12xkcR-fTG-fxQl1X") */
      extras:[["Core Concepts: The Chain Rule (answers included)", D("1KlTYIptbUWJEHGkODcGo0PviJPgx3vgW"), "skills"],
              ["Chain Rule Practice", D("1AeAPhsiUEovZ6pDYX5_YM4mNGUG_GIfU"), "doc"],
              ["Answers", D("18sd2OHLJ2DkltQxlilON7iEZkGrh5_Lu"), "ans"],
              ["Chain Rule in Leibniz Notation (4 min)", "https://www.youtube.com/watch?v=a6Rx-J3IzY8", "vid"],
              ["JensenMath: Chain Rule (14 min)", "https://www.youtube.com/watch?v=3ChWPlXA7zU", "vid"],
              ["Ms. Havrot: Derivatives of Composite Functions (2.5, 17 min)", "https://www.youtube.com/watch?v=cqPV1668eYg", "vid"]]},
    {d:17, iso:"2027-02-24", flag:"review", topic:"Chapter 2 Review + Speed Quiz II", noteLabel:"Chapter 2 Review",
      note:D("1RJjDaiqMpERSXLt2TDUhKN0slpi8Skm6"),
      ans:"", /* key: D("1bb-oZhhbdNsLIsRyzbghfAt4gNOCOMqD") */
      extras:[["Speed Quiz II", D("1MPCpr9YmHGRpMpBdYl7bEF1tAg70x6FE"), "doc"],
              /* key: ["Answers", D("1DFUF5XPD8ZIgYKGaMCPhis3IoxB-fawv"), "ans"] */]},
    {d:18, iso:"2027-02-25", topic:"Exponentials (eˣ) and ln", num:"2.6",
      note:D("1ypvABZ8WQpIPymXWlV1QngpuvPwhLphF"),
      ans:"", /* key: D("1yFMqtUGEDNxDfSj18Dd8Y8EBDGdtawNa") */
      extras:[["Derivative of e^(2x) with the Chain Rule (5 min)", "https://www.youtube.com/watch?v=RtGjBRIwONA", "vid"],
              ["3Blue1Brown: What's So Special About e? (14 min)", "https://www.youtube.com/watch?v=m2MIpDrF7Es", "vid"]]},
    {d:19, iso:"2027-02-26", topic:"General Exponentials", num:"2.7",
      note:D("12p85MymW3tprsal21NUHWnCMKH0oyzMK"),
      ans:"", /* key: D("1oxJ9cF0C06w6jJZvIa6Vy0u87Dcm1Dw4") */
      extras:[["Core Concepts: Derivatives of Exponential Functions (answers included)", D("1PsHpJwOFsFncLt20Bm6Qy612EXyD4c9R"), "skills"],
              ["Derivative of the General Exponential Function (5 min)", "https://www.youtube.com/watch?v=cAo8hHUI74M", "vid"],
              ["Khan Academy: Derivatives of Exponential Functions (5 min)", "https://www.youtube.com/watch?v=gHzLHknEk1M", "vid"],
              ["JensenMath: Derivatives of Exponential Functions (full lesson, 22 min)", "https://www.youtube.com/watch?v=rUDQy8yHsB0", "vid"]]},
    {d:20, iso:"2027-03-01", topic:"Derivatives of sin and cos", num:"2.8",
      note:D("1P40VjFJXU-GKMpbaFXavDMb1ZIl0T97E"),
      ans:"", /* key: D("1V27kE40OSy9AeSqIDyFoFspFci7GDwY9") */
      extras:[["Sine & Cosine Derivatives Practice", D("1N34bQwlz4Q0cDn_yORUAKtrPQ_6UK2k_"), "doc"],
              ["Answers", D("1_8Ffnga3NFjMPw_N2aFEcnNLdLDQ_BoB"), "ans"],
              ["Khan Academy: Derivatives of sin x and cos x (4 min)", "https://www.youtube.com/watch?v=UwFlrPNf5ZE", "vid"],
              ["Derivative of sin(x^3), sin^3(x) and sin(3x) (6 min)", "https://www.youtube.com/watch?v=VqCFYOc_4i8", "vid"],
              ["JensenMath: Derivatives of Sine, Cosine and Tangent (full lesson, 22 min)", "https://www.youtube.com/watch?v=-EYIT2VPeXY", "vid"]]},
    {d:21, iso:"2027-03-02", topic:"Derivatives of tan; combinations", num:"2.9",
      note:D("1o-mKjagWiEIRGtcDqhaHcN1YbFoHSaCG"),
      ans:"", /* key: D("1FGe3jJRCahmlUJ_dc3R7N83f1zSNg5dx") */
      extras:[["Core Concepts: Derivatives of Sine, Cosine and Tangent (answers included)", D("1BjQ6rSavSmX4JpEaQgw-NUXMWKZ21VzZ"), "skills"],
              ["Khan Academy: Derivative of tan x by the Quotient Rule (4 min)", "https://www.youtube.com/watch?v=eJUGoAtF-7A", "vid"],
              ["JensenMath: Derivatives of Trig Functions (12 min)", "https://www.youtube.com/watch?v=my7370ExbGI", "vid"]]},
    {d:22, iso:"2027-03-03", topic:"Mixed practice: Speed Quiz III", noteLabel:"Speed Quiz III",
      note:D("1dffjpJq_4s7-JPn73G9MPIIhdQkMv0uI"),
      ans:"", /* key: D("1nnlniSn5by4ZQV9oZ0UjHfNN4J2HVl6w") */
      extras:[["Derivative Formulas to Memorize", D("1Eq_ssFSV9sqgnHFDjj2GzP8B_Hu89DPM"), "doc"],
              ["Trig Rules Practice", D("1egp7UBrvQkoUmVxNMvHwXjJAkGHzYULu"), "doc"],
              ["Answers", D("1BvuAcqpmE4YSbCVIwl4EAUtfYBbszc46"), "ans"],
              ["Exponential Rules Practice", D("1VfSZj48liQlncO6-p3d_WCZfAhc1fbYJ"), "doc"],
              ["Answers", D("1hr6mdPga_lzhySIOhG90bAXLdHqlia0-"), "ans"]]},
    {d:23, iso:"2027-03-04", flag:"review", topic:"Practice Test", noteLabel:"U2 Practice Test",
      note:D("1KpfaobE55Y3ErnnbjpIDd78B3usSviCD"),
      ans:"", /* key: D("171R489nw1blqTYgzJrdx1TJvv-Xvk4lV") */
      extras:[["Unit 2 Summary", D("1lqwqT2DvT5DXU0WZdVn6vVXBOto2PVCa"), "summary"],
              ["Core Concepts Review", D("1pVO3aNmo6zu9qu0LX9HIe4XHucUU8AOu"), "skills"],
              ["Solutions", D("1PbLMTmDXbElfN00zcrLrazLNbjk3w7KC"), "ans"]]},
    {d:24, iso:"2027-03-05", flag:"test", covers:"Unit 2", topic:"",
      extras:[]},
  ]},

  /* ── APPLICATIONS OF DERIVATIVES ─────────────────────────── */
  {name:"Applications of Derivatives", days:[
    {d:25, iso:"2027-03-08", topic:"Second Derivatives & Motion", num:"3.1",
      note:D("1H3ig5PupucW5mRWhcFoRsOhlyi1DlXkv"),
      ans:"", /* key: D("1OpBL375v8748LsS-9pz-xYI3VJQQnMD-") */
      extras:[["Unit 3 Prerequisite Skills", D("1Teuc5ktxQ3tn7Hx-8foV_9nupRdzAgKZ"), "skills"],
              ["Core Concepts: Velocity and Acceleration (answers included)", D("1kubLhwNYa-TYsVYLBuzyDFgT42OvWL4a"), "skills"],
              ["Higher Order Derivative Practice", D("1WZYb0Ry3hfjvYJKpqmyNJJNdWuRtMRZl"), "doc"],
              ["Answers", D("1oX-tMGsZKX-CLyTy7W-e_GlKq6HHZoCt"), "ans"],
              ["Patrick JMT: Position, Velocity and Acceleration using Derivatives (9 min)", "https://www.youtube.com/watch?v=pFeuGMMiZWw", "vid"],
              ["Khan Academy: Motion Problems, When a Particle Is Speeding Up (9 min)", "https://www.youtube.com/watch?v=SE1ltVuE5yM", "vid"],
              ["Ms. Havrot: Velocity and Acceleration, Part 1 (3.1, 18 min)", "https://www.youtube.com/watch?v=OCTYcY7-dpE", "vid"],
              ["Half Derivatives?", "https://www.youtube.com/watch?v=2dwQUUDt5Is", "vid"]]},
    {d:26, iso:"2027-03-09", topic:"Extrema", num:"3.2",
      note:D("1QDVtwKaAowz0jXPX5JkCbqPSaQju4X2y"),
      ans:"", /* key: D("1aHcdibWQpGCjo0jki1dL6PceSX3A18Z-") */
      extras:[["Core Concepts: Maximum and Minimum Values (answers included)", D("10h3dOaOhGxAQ-afPkD7Y1OrCJXGVHtvT"), "skills"],
              ["Khan Academy: Critical Points Introduction (8 min)", "https://www.youtube.com/watch?v=lDY9JcFaRd4", "vid"],
              ["Patrick JMT: The Closed Interval Method for Absolute Max and Min (9 min)", "https://www.youtube.com/watch?v=oYI-wyYoWxc", "vid"],
              ["JensenMath: The Second Derivative Test (10 min)", "https://www.youtube.com/watch?v=rPtx3yTtbpU", "vid"]]},
    {d:27, iso:"2027-03-10", topic:"Optimization I: geometry", num:"3.3",
      note:D("1f8s_9MPGF2_Y_sNr7PtBwMOfKa_QFvDe"),
      ans:"", /* key: D("1NLIutF29j4pt4cDiEqz12IoTvirh-l9_") */
      extras:[["Core Concepts: Optimization, Building the Model (answers included)", D("1WQ4hKZ_F4Z0DnMwL2ba3Qx_FfLNtWbq1"), "skills"],
              ["Core Concepts: Optimization, Finding the Best Value (answers included)", D("1IGKT-SynAseEzgeT8vjhCoWboQ9_WvaP"), "skills"],
              ["JensenMath: Optimization Warm-Up, Max Area of a Rectangle (9 min)", "https://www.youtube.com/watch?v=Un8hJBNe8h8", "vid"],
              ["JensenMath: Optimization Problem 3, Shortest Distance (12 min)", "https://www.youtube.com/watch?v=GQ4EqMhEOuY", "vid"]]},
    {d:28, iso:"2027-03-11", flag:"pquiz", covers:"3.1–3.3", topic:"Check-In", noteLabel:"U3 Practice Quiz",
      note:D("1afSb2lFr1v0Dm2gEzNnffIVSQhkwWmnB"),
      ans:"", /* key: D("1kU_MugBnO25_G2pK57ARbEzr6t3uR1Y9") */
      extras:[["SkyBlast Check-In", D("1qi8smige0HG46OD9Oxgc11j1WDQJ8LS_"), "doc"]]},
    {d:29, iso:"2027-03-12", topic:"Optimization II: economics, open domains", num:"3.4",
      note:D("1qKBSPqAe4Z8Nq1FUYTD0xo2C30kcgz5L"),
      ans:"", /* key: D("1O4boMNLGZpqQUH0B3ZN11SANSQkScXwf") */
      extras:[["Core Concepts: Revenue, Cost and Profit (answers included)", D("1KYph4JVbyA9d0IkaXX9DKAVlsHl5LbiY"), "skills"],
              ["Mathispower4u: Ticket Price that Maximizes Revenue (6 min)", "https://www.youtube.com/watch?v=CG2vO6R3Op4", "vid"],
              ["Mathispower4u: Minimize the Average Cost (7 min)", "https://www.youtube.com/watch?v=cPx-QGVQTNk", "vid"],
              ["Khan Academy: Optimization, Profit (11 min)", "https://www.youtube.com/watch?v=dam16G6cZ8k", "vid"]]},
    {d:30, iso:"2027-03-22", topic:"Optimization with Exponentials", num:"3.5",
      note:D("1p0yjVawXb6OyKwrSFM7yJcigmKfY33PL"),
      ans:"", /* key: D("1bfq-NzjM7uYrWb0NrxRl4ecpYNEVWsBO") */
      extras:[["Core Concepts: Optimization with Exponentials (answers included)", D("1WdnB76qjdNpyC0D7lPGdyLUDIJFVPeQC"), "skills"],
              ["Optimization Word Problems I & II", D("1m6nQW0Jc2heNBBSxNV2QcRWGaiNlonOs"), "doc"],
              ["Answers", D("1hXz0kk4lyxO_0HsNTZ0ipRJunTj0wuve"), "ans"],
              ["Optimization with an Exponential Demand Function (9 min)", "https://www.youtube.com/watch?v=NLsuYUImz4c", "vid"]]},
    {d:31, iso:"2027-03-23", flag:"review", topic:"Unit 3 Review", noteLabel:"Unit 3 Review",
      note:D("1nfqUUNdVTNGfUtAUgjR-C5TYghNZkiAc"),
      ans:"", /* key: D("1s5wbI_WGX8iRO3eJIoLNkrWDaSO5iTQe") */
      extras:[["Unit 3 Summary", D("1exKrGX6utxiMlCoJQ87ivlmzX442KDnZ"), "summary"],
              ["Core Concepts Review", D("1_swdAtBCp5bEcT2fkaj2OQZirHzXyH_V"), "skills"],
              ["Solutions", D("1Y_PYo84vufwnXmSsOb1Kr5lS2m6-wyhm"), "ans"]]},
    {d:32, iso:"2027-03-24", flag:"review", topic:"Review / work period",
      extras:[["Review II", D("1-R9uPr0rmZJDYF2cqCa5uTZO33HhjB22"), "doc"],
              ["Answers", D("1FmD1LOFSLLXjKBPnKGvYmbrUuo9SflZy"), "ans"],
              ["Optimization Challenge", D("15n3ggfAG5k3I761K_-P0B1-6aVCNlFl6"), "doc"],
              ["Answers", D("1eLtJbo0FL7ew1a4Joym1HMUUNSwluZ7b"), "ans"]]},
    {d:33, iso:"2027-03-25", flag:"test", covers:"Unit 3", topic:"",
      extras:[]},
  ]},

  /* ── CURVE SKETCHING ─────────────────────────────────────── */
  {name:"Curve Sketching", days:[
    {d:34, iso:"2027-03-30", topic:"Increasing/Decreasing + Critical Points", num:"4.1",
      note:D("1MY7gdb3iLGddb2jPR0BWIY0Gz6qe2AI0"),
      ans:"", /* key: D("1EXUtVcD26pOaeLj1v_MuGACCNCfyphI1") */
      extras:[["Unit 4 Prerequisite Skills", D("11t8P5wjse6ws_ukXFzfTW1bTXByynJes"), "skills"],
              ["Core Concepts: Increasing, Decreasing and Critical Points (answers included)", D("1csPxQtWCrAm3PnFo4suZrMFy2Av89YKY"), "skills"],
              ["Khan Academy: Finding Where a Function Is Decreasing (5 min)", "https://www.youtube.com/watch?v=KblYjo1Ijws", "vid"],
              ["JensenMath: Increasing/Decreasing from the Derivative (full lesson, 42 min)", "https://www.youtube.com/watch?v=H5w22X_pcQ8", "vid"]]},
    {d:35, iso:"2027-03-31", topic:"Graphs of f, f′ and f″", num:"4.2",
      note:D("1GYSo0fe6vMgD6vrMMO0pCOp9KNRhZE7Q"),
      ans:"", /* key: D("1mp-1gzqNaJhA1VBB9NoeAhVkVJcfB2tj") */
      extras:[["Core Concepts: Graphs of f, f′ and f″ (answers included)", D("1K65xYgSlM2hA40FVqVHQV7pv9JkJkL5z"), "skills"],
              ["Khan Academy: Connecting f, f' and f'' Graphically (6 min)", "https://www.youtube.com/watch?v=elugjT_Np3M", "vid"],
              ["Khan Academy: Analyzing a Function with Its Derivative (10 min)", "https://www.youtube.com/watch?v=pInFesXIfg8", "vid"]]},
    {d:36, iso:"2027-04-01", topic:"Asymptotes", num:"4.3",
      note:D("1cIPbPsqveBhcgqMBOZCE87T-Q-uEOX44"),
      ans:"", /* key: D("1Z0_ftYe89MWK14O4X5a-TG21P2sqplU-") */
      extras:[["Core Concepts: Asymptotes (answers included)", D("1ZZp46xsleL64eaGQfA4dCFBV6jHezglH"), "skills"],
              ["Mario's Math: Holes and Vertical Asymptotes in Rational Functions (4 min)", "https://www.youtube.com/watch?v=irSg7rstDf0", "vid"],
              ["Mathispower4u: One-Sided Limits and Vertical Asymptotes (4 min)", "https://www.youtube.com/watch?v=uJnpUoVm4jo", "vid"],
              ["Organic Chemistry Tutor: Limits with Horizontal and Vertical Asymptotes (8 min)", "https://www.youtube.com/watch?v=AQG04eVO4AY", "vid"]]},
    {d:37, iso:"2027-04-02", topic:"Concavity + polynomial sketching", num:"4.4",
      note:D("1CkY-Ic9v2jSq8PZwStkn08ez77CGWord"),
      ans:"", /* key: D("1DHlD7K722caST4ELqsSRAs4N_NDyrJ13") */
      extras:[["Core Concepts: Concavity and Points of Inflection (answers included)", D("1CMvs-nEr9wRNEe5wWA7GUzdTTbd8N6xs"), "skills"],
              ["Core Concepts: Sketching a Polynomial (answers included)", D("17W8PFF2mThnLEY0SLNTBqdIs057C7QRz"), "skills"],
              ["Khan Academy: Inflection Points, Algebraic (6 min)", "https://www.youtube.com/watch?v=RoxefQ_Qgm8", "vid"],
              ["Khan Academy: Concavity Introduction (10 min)", "https://www.youtube.com/watch?v=LcEqOzNov4E", "vid"],
              ["JensenMath: Curve Sketching Polynomial Functions (16 min)", "https://www.youtube.com/watch?v=HQRb-_RVDN4", "vid"]]},
    {d:38, iso:"2027-04-05", topic:"Oblique asymptotes + rational sketching", num:"4.5",
      note:D("1nmFUwl30d_mCYpvUeyBQd32GomyQxFdH"),
      ans:"", /* key: D("1znvatuUUzbPQoY63iQZfp50flUvuENri") */
      extras:[["Core Concepts: Sketching a Rational Function (answers included)", D("1z9Mcr7i86jXRnk5Z899OSpbgvL2gZNsm"), "skills"],
              ["Rational Functions Practice", D("13-VuIAXTP8wI6Bq5LuGb5Agt_cFeMf8B"), "doc"],
              ["Answers", D("138Y07JaUY_sbkYBEXeCHyyzeqYRWmloa"), "ans"],
              ["Khan Academy: Finding Oblique Asymptotes (5 min)", "https://www.youtube.com/watch?v=aYRquz4FsKk", "vid"],
              ["JensenMath: Curve Sketching Rational Functions (25 min)", "https://www.youtube.com/watch?v=vcP3K-lGUk4", "vid"]]},
    {d:39, iso:"2027-04-06", flag:"pquiz", covers:"4.1–4.5", topic:"Work period", noteLabel:"U4 Practice Quiz",
      note:D("19EilWNskD9Ua1-Yxgs-VVDm-JvpT2npw"),
      ans:"", /* key: D("1lbFFr_vFiT2AHdQsC8EfNhFKPJtLoP6e") */
      extras:[["HARD Curve Sketching Practice Quiz", D("1Kp3z4nzCxFNPexXpoD5tIn5tOYFCAh2C"), "doc"],
              ["Answers", D("1x0Gj-Mq5Put-BKm8F-G6Y3uq536s7fx3"), "ans"]]},
    {d:40, iso:"2027-04-07", flag:"review", topic:"Unit 4 Review", noteLabel:"Unit 4 Review",
      note:D("1O9FG8KE1bdsKfdV7RQ1_KrYjE7K-Mv8-"),
      ans:"", /* key: D("1t5DrlI7lM0N-Oe0SPGGNVCWQVG1rq4BM") */
      extras:[["Unit 4 Summary", D("1Mc6isWPU295Q9bXVLFiCOsncAw7WWVJ4"), "summary"],
              ["Core Concepts Review", D("1JfcCdCx4Kol38SS-0vygtiCbplXKp_wm"), "skills"],
              ["Solutions", D("1w-Sp0kia4Z2IEqmj9v5M2Un2mRxxtEae"), "ans"]]},
    {d:41, iso:"2027-04-08", flag:"test", covers:"Unit 4", topic:"",
      extras:[]},
  ]},

  /* ── CALCULUS EXAM ───────────────────────────────────────── */
  {name:"Calculus Exam", noNumber:true, days:[
    {d:42, iso:"2027-04-09", flag:"review", topic:"Calculus review 1: practice exam", noteLabel:"Calculus Practice Exam", ansLabel:"Solutions",
      note:D("1W3zj5zZr9SC_gfI01WKXsUBZrRz32fuw"),
      ans:"", /* key: D("1e8BdYfZVr0c77kGBMBEDEdqaHDxsSlfD") */
      extras:[["Another Practice Exam (JensenMath)", D("1bb7dmdvLFdTQ_-TLh6b4NhogCEW0p18c"), "doc"],
              ["Video Solutions", "https://www.youtube.com/watch?v=-bykU5Y9Y48&t=32s", "vid"]]},
    {d:43, iso:"2027-04-12", flag:"review", topic:"Calculus review 2: retrieval by question type", noteLabel:"Calculus Review Stations", ansLabel:"Solutions",
      note:D("1KR1u4F2RJHbVvaeCHlV_MqdyzEHvTEFO"),
      ans:"", /* key: D("1VOZBZMz5U36QfZxtpXQHEzY1KeOSZhph") */
      extras:[["Cumulative Review of Calculus (textbook)", D("1Nv2P1BX19vWor2FV9DAxfQS5ftS9iDo_"), "doc"],
              ["JensenMath: All of Grade 12 Calculus in 1 Hour, Part 1 (28 min)", "https://www.youtube.com/watch?v=lCXKau5u7j8", "vid"],
              ["JensenMath: All of Grade 12 Calculus in 1 Hour, Part 2 (29 min)", "https://www.youtube.com/watch?v=n8vvXCp6J4Q", "vid"],
              ["JensenMath: All of Grade 12 Calculus in 1 Hour, Part 3 (23 min)", "https://www.youtube.com/watch?v=1SaEfoQQGjQ", "vid"]]},
    {d:44, iso:"2027-04-13", flag:"exam", covers:"Calculus, Units 1–4", topic:"",
      extras:[]},
  ]},

  /* ── VECTORS ─────────────────────────────────────────────── */
  {name:"Vectors", days:[
    {d:45, iso:"2027-04-14", topic:"Trig Review", num:"5.1",
      /* 2026 textbook HW: Questions from today’s note */
      note:D("1H6nvrX6QQP-0HwU2YBdaR8iwY50RQuYR"),
      ans:"", /* key: D("1EmkQ3ys0CLQKQA2QMjVnmoqw_dAwjH4f") */
      extras:[["Unit 5 Prerequisite Skills", D("1Jc4rCs_YWKhqm4aBw53qV7qzObA29shY"), "skills"],
              ["Core Concepts: Solving Triangles (answers included)", D("1XfUcbTdcfC83I61tIPvn0Up8n2bdtLM7"), "skills"],
              ["Right Angle Triangle Practice", D("1M7EI-Rk66vTMcYHfHvxg63xrZV4XiiaY"), "skills"],
              ["Sine & Cosine Law Practice", D("16wxf6U4K5SPPrlmrgbCcpTTVUReSx7Ym"), "skills"],
              ["Mario's Math: Ambiguous Case of the Sine Law (5 min)", "https://www.youtube.com/watch?v=S1oDtGHC2iA", "vid"],
              ["Mario's Math: Law of Sines and Law of Cosines, 4 Examples (9 min)", "https://www.youtube.com/watch?v=T--nPHdS1Vo", "vid"]]},
    {d:46, iso:"2027-04-15", topic:"Vectors", num:"5.2",
      /* 2026 textbook HW: §6.1 p. 279 #1, 2, 4, 5bce, 8ab, 9, 10 */
      note:D("1xi4E4BexF52jNsdfQpdPs35FZNH5eHuF"),
      ans:"", /* key: D("1NKlK0BOfU5wqO6p81_AxvH5lYw2482Oj") */
      extras:[["Core Concepts: Vectors in Cartesian Form (answers included)", D("1l7gBXEYvOsrqTo8-Y8PnIsghGzsDcudC"), "skills"],
              ["Core Concepts: Direction: Polar Form, Compass Directions and Bearings (answers included)", D("1jX--2-h4_MCqNZHdsL2gM8qhitokx96_"), "skills"],
              ["Describing Vectors Using North, South, East, West (3 min)", "https://www.youtube.com/watch?v=lHVwLiAyCFs", "vid"],
              ["Mario's Math: How to Find the Direction Angle of a Vector (6 min)", "https://www.youtube.com/watch?v=VfNebK-O6Cw", "vid"],
              ["Khan Academy: Intro to Vectors and Scalars (9 min)", "https://www.youtube.com/watch?v=ihNZlp7iUHE", "vid"],
              ["What Is a Vector?", "https://www.youtube.com/watch?v=ml4NSzCQobk", "vid"],
              ["What Is a Tensor?", "https://www.youtube.com/watch?v=f5liqUk0ZTw", "vid"]]},
    {d:47, iso:"2027-04-19", topic:"Vector Addition", num:"5.3",
      /* 2026 textbook HW: §6.2 p. 290 #4, 6, 8, 14 */
      note:D("1m0TcJ68pJBlosV9fzN-1r5RixZOfoJkh"),
      ans:"", /* key: D("1j1V2TUI9fwCcUqZkzm4ed8eCvCUv-ok9") */
      extras:[["Core Concepts: Adding and Subtracting Vectors (answers included)", D("1OtugOmhISlfhYTIrsp4UQ8ENGlrr7I91"), "skills"],
              ["Core Concepts: Resultants by Components (answers included)", D("1P3469bIQzoUm1knQRq2B3R2Vb6xptyv1"), "skills"],
              ["Mario's Math: Adding and Subtracting Vectors (5 min)", "https://www.youtube.com/watch?v=ci29I7a0HI8", "vid"],
              ["MCV4U: Resultant Velocity of a Plane with Wind (9 min)", "https://www.youtube.com/watch?v=BNDnDYE9-ZU", "vid"],
              ["Adding Vectors Made Simple", "https://www.youtube.com/watch?v=Emphi2zDMTo", "vid"]]},
    {d:48, iso:"2027-04-20", topic:"Scalar Multiplication", num:"5.4",
      /* 2026 textbook HW: §6.3 p. 298 #1, 5bc, 12, 20 · Extra: p. 298 #4cde, 7, 16, 21 */
      note:D("1LYLqr2qK655Ed9Offtps_CRlITiZ9SGL"),
      ans:"", /* key: D("1ZjijXyJoEOjIaBSpffF5tq9hr8YjNB4g") */
      extras:[["Core Concepts: Scalar Multiples, Collinear Vectors and Unit Vectors (answers included)", D("1xcH8xjgC8KKtQvsdsug10Y4qwDxhPufc"), "skills"],
              ["Collinear Vectors (2 min)", "https://www.youtube.com/watch?v=LG0IWUiPOao", "vid"],
              ["Khan Academy: Unit Vector in the Same Direction (5 min)", "https://www.youtube.com/watch?v=mzQQ9n-eoLs", "vid"],
              ["Khan Academy: Understanding Multiplying Vectors by Scalars (6 min)", "https://www.youtube.com/watch?v=JuTvjQgpUMQ", "vid"]]},
    {d:49, iso:"2027-04-21", topic:"Properties of Vectors: investigation", num:"5.5",
      /* 2026 textbook HW: §6.4 p. 306 #2, 4, 8a */
      note:D("1Sr1i8DYmWCLEJKYcnb4L042EOAtlLr-P"),
      ans:"", /* key: D("1H6Ft3SX-Wha4ayRD6_sKq8WFGkIWsXvs") */
      extras:[["Core Concepts: Vector Algebra and Magnitudes (answers included)", D("1feWvE1rNsxEQ2U9kBt1GrDbkkko-yjSm"), "skills"],
              ["Commutative Law of Vector Addition (4 min)", "https://www.youtube.com/watch?v=mv6HIW6fSxU", "vid"],
              ["Distributive Property of Vector Addition (4 min)", "https://www.youtube.com/watch?v=6cJ_bHttrik", "vid"],
              ["MCV4U: Vector Algebra, Solving for Two Vectors (8 min)", "https://www.youtube.com/watch?v=SVi_y7ayC40", "vid"],
              ["Properties of Vectors", "https://www.youtube.com/watch?v=9F1cZUwQg9A", "vid"]]},
    {d:50, iso:"2027-04-22", topic:"Vectors in 3-Space", num:"5.6",
      /* 2026 textbook HW: §6.5 p. 316 #2, 6, 9, 14, 19 */
      note:D("177Sz6IJqNUHs-EursdQRwxDdt8uUmxRZ"),
      ans:"", /* key: D("1WKqdADWa6oFCPMUvaxwmohw7dZ83roGq") */
      extras:[["Core Concepts: Points and Vectors in 3-Space (answers included)", D("12ZA8Zd-FkN_UDmuErqxqcu5ylUZRl73t"), "skills"],
              ["Desmos 3D", "https://www.desmos.com/3d", "doc"],
              ["Mario's Math: Plotting Points in 3 Dimensions (3 min)", "https://www.youtube.com/watch?v=ozUycof2D_U", "vid"],
              ["Professor Dave: Three-Dimensional Coordinates (7 min)", "https://www.youtube.com/watch?v=5sJdfciNM20", "vid"]]},
    {d:51, iso:"2027-04-23", topic:"Operations in Cartesian form", num:"5.7",
      /* 2026 textbook HW: §6.6/6.7 p. 324 #4, 5, 7b, 15 · p. 332 #3, 5b, 8 · Extra: p. 324 #1, 2, 11 · p. 332 #2, 4ac, 14 */
      note:D("130rrSPxQ7lG1m-fJrDwyRjoci7OeTV0m"),
      ans:"", /* key: D("1iF4YVxZrnpkel4OOj3exKtxsepLHetqe") */
      extras:[["Core Concepts: Operations in Cartesian Form (answers included)", D("1SCtU30vUrGo3O86kWm1ZP_jY_93QTfao"), "skills"],
              ["The Standard Unit Vectors i and j (3 min)", "https://www.youtube.com/watch?v=j8jZaMGIEGU", "vid"],
              ["Ms. Havrot: Operations with Vectors in R3 (6.7, 21 min)", "https://www.youtube.com/watch?v=L2vPGVTdaeA", "vid"]]},
    {d:52, iso:"2027-04-26", flag:"pquiz", covers:"5.2–5.7", topic:"", noteLabel:"U5 Practice Quiz",
      note:D("1zSoXhX2rlwRImRHLJigFIM5nzJl36cF9"),
      ans:"", /* key: D("1SMze7E86ZjrBiPBgPatYJ-OSbC8w0m6v") */
      extras:[]},
    {d:53, iso:"2027-04-27", topic:"Linear Combinations", num:"5.8",
      /* 2026 textbook HW: §6.8 p. 340 #2, 6, 10, 11, 14 · Extra: p. 340 #1, 7b, 13a */
      note:D("1Jabrn0tzrOsqUnhS5oy3IaoC4n_7sZ9L"),
      ans:"", /* key: D("137BcykfwIsMFtMEYfPflSvLzGl03wFHG") */
      extras:[["Core Concepts: Linear Combinations (answers included)", D("1N5Xy0feEPfCTHmNxtOJWB0fgxpZ2eaQJ"), "skills"],
              ["MCV4U: Show That 3 Vectors Are Coplanar (4 min)", "https://www.youtube.com/watch?v=0uVtDfuTLk8", "vid"],
              ["Finding the Right Linear Combinations of Vectors (8 min)", "https://www.youtube.com/watch?v=vVC1eGEWJQs", "vid"],
              ["Linear Combinations, Span & Basis", "https://www.youtube.com/watch?v=k7RM-ot2NWY", "vid"]]},
    {d:54, iso:"2027-04-28", flag:"review", topic:"Unit 5 Review", noteLabel:"Unit 5 Review",
      /* 2026 textbook HW: p. 344 #1, 2a, 4, 10, 17 */
      note:D("1LorOSp_yjQJNLpfVwugU3bwUrfdABaLj"),
      ans:"", /* key: D("18lzoK7x1HIqu_Wjns1Y0oXGM1baVGTYj") */
      extras:[["Unit 5 Summary", D("1GKo9hq3k4C5qKhT-TE_95LFGWnrJlQon"), "summary"],
              ["Core Concepts Review", D("1QwzGJB2QuSidgGKBOvdrFFDmehsSn_kv"), "skills"],
              ["Solutions", D("1ghsU5-h9UahKGthjQ9B1YkUKu4_kI3nP"), "ans"]]},
    {d:55, iso:"2027-04-29", flag:"test", covers:"Unit 5", topic:"",
      extras:[]},
  ]},

  /* ── VECTOR PRODUCTS ─────────────────────────────────────── */
  {name:"Vector Products", days:[
    {d:56, iso:"2027-04-30", topic:"Forces & Velocities", num:"6.1",
      /* 2026 textbook HW: §7.1/7.2 p. 362 #1, 3, 5, 6, 11 · p. 369 #1, 2, 4, 6, 10, 13 */
      note:D("19z368z4L5DzzLgYLDNkQe6nN5M_ED4_B"),
      ans:"", /* key: D("1BB3H5ZNuX2Kkyq3nhWjqS71XbNtnXK_o") */
      extras:[["Unit 6 Prerequisite Skills", D("1b5cZyu9exDaH42ZyBXccgqw5PSaxOpd8"), "skills"],
              ["Core Concepts: Forces in Equilibrium (answers included)", D("1vFkzrDHblHeYpuTsWzHOIfnIYosy-X67"), "skills"],
              ["Core Concepts: Heading and Track (answers included)", D("1i2B--mbttIQUFRvkA2ntilfmeQoWzHjo"), "skills"],
              ["Vectors in Equilibrium: tension in two cords (6 min)", "https://www.youtube.com/watch?v=j0JMEd9UTGw", "vid"],
              ["Ms. Havrot: Take me to the River (7.2, 13 min)", "https://www.youtube.com/watch?v=trONC30i7mo", "vid"],
              ["Ms. Havrot: Rope Tension and Velocity (7.1/7.2, 21 min)", "https://www.youtube.com/watch?v=JjAv9X-x2NA", "vid"]]},
    {d:57, iso:"2027-05-03", topic:"Dot Product (geometric)", num:"6.2",
      /* 2026 textbook HW: §7.3 p. 377 #3, 5, 7c, 12a, 16 */
      note:D("16a9olqafo-mO-3WzPXljT8y3Blqk59gV"),
      ans:"", /* key: D("1YF-bUS_A7cCrbLy6tbUHQGNNDKtmFMGh") */
      extras:[["Core Concepts: The Dot Product from Lengths and an Angle (answers included)", D("1r2bHTt3J6V435uy418JsiE8EZZmffBnd"), "skills"],
              ["Mr. Cioffi: Dot Product of Geometric Vectors (7.3, 9 min)", "https://www.youtube.com/watch?v=R1j8Dbk8wYM", "vid"],
              ["MCV4U: Dot Product of Geometric Vectors (19 min)", "https://www.youtube.com/watch?v=Sxs8dtqwfkQ", "vid"],
              ["Dot Products & Duality", "https://www.youtube.com/watch?v=LyGKycYT2v0", "vid"]]},
    {d:58, iso:"2027-05-04", topic:"Dot Product (algebraic)", num:"6.3",
      /* 2026 textbook HW: §7.4 p. 385 #1, 6d, 7a, 14, 19 */
      note:D("1AQtVpTuUfkwxJ00GJcdYXPIOrLqgns2V"),
      ans:"", /* key: D("1eMMSGMFeBkzZDw5PYKCSNTKLup3jaMy7") */
      extras:[["Core Concepts: The Dot Product in Cartesian Form (answers included)", D("1rY8uO6E6KypGhwop2JJ_nOJJsdqeUMYe"), "skills"],
              ["Professor Dave: The Vector Dot Product (7 min)", "https://www.youtube.com/watch?v=0iNrGpwZwog", "vid"],
              ["Mr. Cioffi: Dot Product of Algebraic Vectors (7.4, 15 min)", "https://www.youtube.com/watch?v=fJf771Mnqhg", "vid"]]},
    {d:59, iso:"2027-05-05", topic:"Projections", num:"6.4",
      /* 2026 textbook HW: §7.5 p. 398 #1, 8a, 11, 14 · Extra: p. 398 #3, 7b, 10, 15a */
      note:D("14HcYUAHornTITrCqq3EQYQ1_yUoH1FFq"),
      ans:"", /* key: D("1FCJC6CUkd77DetdqhWUMUaO0-bwlDRTO") */
      extras:[["Core Concepts: Scalar Projection (answers included)", D("1nksRMy2mAcuAOfF8_AaREj1Ij4FKh68X"), "skills"],
              ["Core Concepts: Vector Projection (answers included)", D("1rllX7KybR9TkGdFkSh57V9gtaN4Wfm6x"), "skills"],
              ["PatrickJMT: Scalar and Vector Projections (3 min)", "https://www.youtube.com/watch?v=FvcHKhdaAyw", "vid"],
              ["Krista King: Scalar and Vector Projections (8 min)", "https://www.youtube.com/watch?v=gXn2wmZkpLI", "vid"],
              ["Ms. Havrot: Scalar and Vector Projections (7.5, 20 min)", "https://www.youtube.com/watch?v=HD8ErvT5tnU", "vid"]]},
    {d:60, iso:"2027-05-06", flag:"pquiz", covers:"6.1–6.4", topic:"", noteLabel:"U6 Practice Quiz",
      note:D("1tomU-nisp9WZRB1-xcuF7FHiqLJJgnBD"),
      ans:"", /* key: D("1IRGx-RTZtBjHwGlBT9Dx-LQgINUymWKN") */
      extras:[]},
    {d:61, iso:"2027-05-07", topic:"Cross Product: investigation", num:"6.5",
      /* 2026 textbook HW: §7.6 p. 407 #1, 4c, 5, 13 · Extra: p. 407 #4f, 7, 9ac */
      note:D("1_e1c9W0ahrkwEFPqn0sf2VeY5Aqy4qc5"),
      ans:"", /* key: D("1MLcTku_ILwU0PLSZ6VTxcJ7ShglkXehI") */
      extras:[["Core Concepts: The Cross Product (answers included)", D("1M4Ngi7-kuQLl5ruVtgdSkIUIddOlO9ed"), "skills"],
              ["Cross Product Interactive", "http://mechanicsmap.psu.edu/websites/A1_vector_math/A1-4_crossproduct/crossproduct.html", "doc"],
              ["Right-hand rule for vector cross product (2 min)", "https://www.youtube.com/watch?v=zGyfiOqiR4s", "vid"],
              ["Ms. Havrot: The Easiest Way to Find the Cross Product (7.6, 11 min)", "https://www.youtube.com/watch?v=0XnLFYwinOs", "vid"],
              ["JensenMath: Cross Product (full lesson, 28 min)", "https://www.youtube.com/watch?v=zBe0hz40eT4", "vid"],
              ["Cross Product Explained", "https://www.youtube.com/watch?v=eu6i7WJeinw", "vid"]]},
    {d:62, iso:"2027-05-10", topic:"Applications: work, torque, area, volume", num:"6.6",
      /* 2026 textbook HW: §7.7 p. 414 #1, 2, 5a, 8 */
      note:D("1AYhWOhsMQ0HHa5IRlbp2qbi7mZduYFke"),
      ans:"", /* key: D("1RwafR4vpibykWyNlZpIWZV3Rvpbc4gBs") */
      extras:[["Core Concepts: Work and Torque (answers included)", D("1DE4ria3bYGbGEUb8xkA4uZKLnrPsAdAR"), "skills"],
              ["Core Concepts: Area and Volume (answers included)", D("1zEiFDvHtBYqmFQyk2iyJT2YtlCedravs"), "skills"],
              ["Find the Work Done by a Force (3 min)", "https://www.youtube.com/watch?v=_AQdyn_GPZM", "vid"],
              ["Area of a Triangle from Three Points (Cross Product) (6 min)", "https://www.youtube.com/watch?v=hQMbD2JT-qA", "vid"],
              ["JensenMath: Applications of Dot & Cross Product (full lesson, 38 min)", "https://www.youtube.com/watch?v=pgJKeJhx2Zw", "vid"]]},
    {d:63, iso:"2027-05-11", flag:"review", topic:"Unit 6 Review", noteLabel:"Unit 6 Review",
      /* 2026 textbook HW: p. 418 #1, 2ad, 5, 7, 9, 13, 16a, 22, 29, 32 */
      note:D("1IamqqHaftma37qxTL66lA-tnmXdNfl8z"),
      ans:"", /* key: D("13iehZzRYv3Km-tWBM41pVwbNX-uoFNDa") */
      extras:[["Unit 6 Summary", D("1BqDNaa5z1ql3u8YyRpiu1An7C4IaUSkm"), "summary"],
              ["Core Concepts Review", D("1mN_Ypz5Ttwq25qyoML05ZMLp9whLrFMn"), "skills"],
              ["Solutions", D("1OELobhdywEz7zD98SN8MrJ_9tUW_18ie"), "ans"],
              ["Play Vectors Connections", "https://mathbrown.com/Vectors-Connections/", "doc"]]},
    {d:64, iso:"2027-05-12", flag:"review", topic:"Consolidation: which product, what output?", noteLabel:"Which Product?",
      note:D("153dDLMdkK5t3ya2cEAuPgsoIA08Prqwd"),
      ans:"", /* key: D("1CCCcOuxyC6Sq49c1eY-TSBeLgK3oQbzF") */
      extras:[["Core Concepts: Choosing the Product (answers included)", D("1u9X0oS63Ga3ZCeXkwIlQuqXUeg0NVj4D"), "skills"]]},
    {d:65, iso:"2027-05-13", flag:"test", covers:"Unit 6", topic:"",
      extras:[]},
  ]},

  /* ── LINES & PLANES ──────────────────────────────────────── */
  {name:"Lines & Planes", days:[
    {d:66, iso:"2027-05-14", topic:"Vector & Parametric Equations of a Line", num:"7.1",
      /* 2026 textbook HW: §8.1 p. 433 #1, 4, 5a, 10 · Extra: p. 433 #2, 7, 14 */
      note:D("1H-Az9ObAmC37KoU2Xlnt0jg7aIiDXB6u"),
      ans:"", /* key: D("1pp72mAc-piEiJZtRpEYo4fDExTi8OkFU") */
      extras:[["Unit 7 Prerequisite Skills", D("17ChSr4rF-9xwpIG_H2c8ASRAi1D5pjYa"), "skills"],
              ["Core Concepts: Vector and Parametric Equations of a Line (answers included)", D("1UWQVdvJTGpiFf3IraxfdG93CgD8mIr5Z"), "skills"],
              ["Vector Equation of a Line in 2D (4 min)", "https://www.youtube.com/watch?v=6LB_5zzCpaE", "vid"],
              ["Vector Equation of a Line in 2D (5 min)", "https://www.youtube.com/watch?v=84wYuxpPS3Y", "vid"],
              ["JensenMath: Vector Equation of a Line in 2-space (full lesson, 32 min)", "https://www.youtube.com/watch?v=eRbF7VZJ3PU", "vid"]]},
    {d:67, iso:"2027-05-17", topic:"Cartesian Equation of a Line", num:"7.2",
      /* 2026 textbook HW: §8.2 p. 443 #1, 3c, 8, 14 · Extra: p. 443 #4ad, 5, 6 */
      note:D("1kdtV65VCTMD3oWUOHfIdeyE9qaRVQQYR"),
      ans:"", /* key: D("16QZxJiuzNGnsdUfav65xKjhmO35byquK") */
      extras:[["Core Concepts: The Cartesian Equation of a Line (answers included)", D("1lJBsgZoGstJekSkOzFK4MPL3jANyMcaf"), "skills"],
              ["Anil Kumar: Cartesian Equation of a Line from a Normal and a Point (2 min)", "https://www.youtube.com/watch?v=i6cIiqV6VRw", "vid"],
              ["Anil Kumar: Cartesian Equation of a Line Perpendicular to a Line (2 min)", "https://www.youtube.com/watch?v=ZFkQ76lw4ik", "vid"],
              ["Anil Kumar: Cartesian Equation of a Line through Two Points (3 min)", "https://www.youtube.com/watch?v=HamYOdDIoC4", "vid"]]},
    {d:68, iso:"2027-05-18", topic:"Lines in R³", num:"7.3",
      /* 2026 textbook HW: §8.3 p. 449 #1d, 4, 6, 13 · Extra: p. 449 #1ef, 8 */
      note:D("1pbZo762a4oB7pvyoScG_xsiAgpHDxVyD"),
      ans:"", /* key: D("14iGZ1mG_0uwCssHSRCGInzFJgY9f_NNb") */
      extras:[["Core Concepts: Lines in 3-Space (answers included)", D("1P92ANpvUixd-E-OgvLVtbOlEMN48rO1S"), "skills"],
              ["Mathispower4u: Vector, Parametric and Symmetric Equations through Two Points (5 min)", "https://www.youtube.com/watch?v=eaD722OgY7s", "vid"],
              ["Ms. Havrot: Vector, Parametric and Symmetric Equations of Lines in R3 (8.3, 26 min)", "https://www.youtube.com/watch?v=te0rNvGiP6s", "vid"]]},
    {d:69, iso:"2027-05-19", topic:"Vector & Parametric Equations of a Plane", num:"7.4",
      /* 2026 textbook HW: §8.4 p. 459 #3, 5, 7, 15 · Extra: p. 459 #1, 4a, 10 */
      note:D("1MHKUl1rMMMYyyIGzISoKwwOpTolSPoBW"),
      ans:"", /* key: D("1xMFIF9Ex8SkeKOreYJgSasR4-Xd5Rpn6") */
      extras:[["Core Concepts: Vector and Parametric Equations of a Plane (answers included)", D("1atiHZfnSM4pYSaJF6N4kVIKNGF40E316"), "skills"],
              ["Lines & Planes Practice Quiz", D("1jtRM6UcIRHVMGv7yEWCou6MEdradTr3d"), "doc"],
              ["Vector and Parametric Equations of a Plane (5 min)", "https://www.youtube.com/watch?v=fSypBfWO0N4", "vid"],
              ["Ms. Havrot: Vector Equation of a Plane (8.4, 21 min)", "https://www.youtube.com/watch?v=vX2RXK9I4vU", "vid"],
              /* key: ["Lines & Planes Practice Quiz: Answers", D("1xFkzKmMtQTwcPdApwTUg5tCpmJscgcdD"), "ans"] */]},
    {d:70, iso:"2027-05-20", topic:"Cartesian Equation of a Plane", num:"7.5",
      /* 2026 textbook HW: §8.5 p. 468 #1ab, 4a, 7, 14 · Extra: p. 468 #2ab, 8, 9a */
      note:D("11R6TkQ3N2C6sDaVUDIiwQlIiObN-ml28"),
      ans:"", /* key: D("1aSGpxO40G5XUKxEv1AVLEotj70K6TNav") */
      extras:[["Core Concepts: The Cartesian Equation of a Plane (answers included)", D("1ZMgPX9yHqUGqEBSf3KUFZJA21yuMlkCD"), "skills"],
              ["Core Concepts: Changing Forms and Comparing Planes (answers included)", D("1QJDdukYYgy5HaMGRqrIOTp8PpteDz20o"), "skills"],
              ["Dr. Trefor Bazett: Equations of Planes from a Point and a Normal (4 min)", "https://www.youtube.com/watch?v=HjJ140TYbXQ", "vid"],
              ["The Organic Chemistry Tutor: Equation of a Plane Given Three Points (7 min)", "https://www.youtube.com/watch?v=rL9UXzZYYo4", "vid"],
              ["Ms. Havrot: The Cartesian Equation of a Plane (8.5, 14 min)", "https://www.youtube.com/watch?v=A0t6nxDm0ic", "vid"]]},
    {d:71, iso:"2027-05-21", topic:"Sketching Planes + Desmos 3D", num:"7.6",
      /* 2026 textbook HW: §8.6 p. 476 #1, 2, 3, 6, 7, 8ad, 9 */
      note:D("1NOf65TwjDI6eT1UZpQkHpTS-BDy2bAPw"),
      ans:"", /* key: D("1gVTWkuvSwrlP1y6HBeQsCJ71Bpd87ci0") */
      extras:[["Core Concepts: Sketching Planes (answers included)", D("1My9AbqUALyGkxgRa3A_CpADpvWvLGHjk"), "skills"],
              ["Desmos 3D", "https://www.desmos.com/3d", "doc"],
              ["Michel van Biezen: How to Draw a Plane in 3-D (3 min)", "https://www.youtube.com/watch?v=NSUukj3akss", "vid"],
              ["Anil Kumar: Find Intercepts and Sketch a Plane, MCV4U (5 min)", "https://www.youtube.com/watch?v=7HpgD54y5EM", "vid"],
              ["Mathispower4u: Graphing a Plane Using Traces (9 min)", "https://www.youtube.com/watch?v=9xlaRFC9bOs", "vid"]]},
    {d:72, iso:"2027-05-25", flag:"review", topic:"U7 Part 1 Review", noteLabel:"U7 Part 1 Review",
      /* 2026 textbook HW: p. 480 #2, 3a, 4, 8, 14d, 15a, 17, 22, 25, 34 */
      note:D("1BLtz-xmlD32aDhkLVUhp3kE4eByfrzC_"),
      ans:"", /* key: D("1eKAY8qg7R1vFG353soYjNmNad8YXZlRr") */
      extras:[["Unit 7 Part 1 Summary", D("162X53LUlTZXecbe9iZ7jUop1XMnblgFL"), "summary"],
              ["Core Concepts Review", D("1I_APkM4KzrOnO4UGIUmsUhvTbHDkK1yk"), "skills"],
              ["Solutions", D("1SaskCkdxRKxq76IIRJPjEXEUUCqL7NHy"), "ans"]]},
    {d:73, iso:"2027-05-26", flag:"test", covers:"Unit 7 Part 1 (7.1–7.6)", topic:"",
      extras:[]},
    {d:74, iso:"2027-05-27", topic:"Intersection of a Line & a Plane", num:"7.7",
      /* 2026 textbook HW: §9.1 p. 496 #2b, 4a, 7a, 10 */
      note:D("1L5wtnDP0L-8XbQ0uCB1MLWi7J6rZtD5r"),
      ans:"", /* key: D("17Uh6kFEJFiN95f_Cm4G1zUhNx0EGOfxu") */
      extras:[["Core Concepts: Intersection of a Line and a Plane (answers included)", D("1YAc1JBkfcKgPsyk8nVvaNXb2iXoNM7Aw"), "skills"],
              ["Krista King: Point Where a Line Meets a Plane (4 min)", "https://www.youtube.com/watch?v=Td9CZGkqrSg", "vid"],
              ["Ms. Havrot: Intersection of a Line and a Plane (9.1, 15 min)", "https://www.youtube.com/watch?v=nicsEkfZHTI", "vid"]]},
    {d:75, iso:"2027-05-28", topic:"Intersection of Two Lines", num:"7.8",
      /* 2026 textbook HW: §9.1 p. 496 #8b, 9, 10, 11a, 15, 18; worked #18: D("1x6Qu4_EfIPnPGa-LYZsQBJxomfHaCCec") */
      note:D("18siHFqzh6UG9G6_sUriHTG1OT-c6RWaE"),
      ans:"", /* key: D("1VYbYcM9ja9KgRnKlAEAUDYpJfD4XE5UM") */
      extras:[["Core Concepts: Intersection of Two Lines (answers included)", D("1469riEhRWMui6xpvCyRvgyL_r6jlKKIP"), "skills"],
              ["Deciding Whether Two Lines Are Skew (4 min)", "https://www.youtube.com/watch?v=LlRo9hM--go", "vid"],
              ["Parallel, Intersecting or Skew Lines (5 min)", "https://www.youtube.com/watch?v=nKVCvY-FW5Q", "vid"],
              ["Ms. Havrot: Intersection of Two Lines in R2 and R3 (9.1 Part 2, 24 min)", "https://www.youtube.com/watch?v=7RE0LpjST6M", "vid"]]},
    {d:76, iso:"2027-05-31", topic:"Systems of Equations (+ matrix notation)", num:"7.9",
      /* 2026 textbook HW: §9.2 p. 507 #1, 2, 5b, 9, 12f, 14 */
      note:D("1NJ4H1tErFzQPHwVeWv4CkOOJYdkr49FO"),
      ans:"", /* key: D("1XNUrMLefq57BuvYLZ8-0psz0492czLEa") */
      extras:[["Core Concepts: Solving Systems by Elimination (answers included)", D("1781vucEQyVjZZkQ7afvFML5wJ2ORFibI"), "skills"],
              ["Systems of Equations Challenge (optional)", D("1ZzJQKAh8vA5EyZfCWD70sXU3cLXGznjg"), "doc"],
              ["Mario's Math: Elimination with 3 Equations and 3 Variables (4 min)", "https://www.youtube.com/watch?v=MRN9ebjBfaU", "vid"],
              ["Augmented Matrix with Infinitely Many Solutions (5 min)", "https://www.youtube.com/watch?v=FSNIU0svV74", "vid"],
              ["Ms. Havrot: Systems of Equations with Matrices (9.2, 24 min)", "https://www.youtube.com/watch?v=qGx1ZFPJeoQ", "vid"]]},
    {d:77, iso:"2027-06-01", topic:"Intersection of Two Planes", num:"7.10",
      /* 2026 textbook HW: §9.3 p. 516 #1, 2, 6c */
      note:D("1b6cL89eVkXPZA-2wjx4q4Wupx64_WlNS"),
      ans:"", /* key: D("1n0YndJb59xqK8nYqOTsMeb5CGbEpaIzk") */
      extras:[["Core Concepts: Intersection of Two Planes (answers included)", D("1Z6FH5vED4waOvhO2ArGy2FuhDEAR4Oyj"), "skills"],
              ["Line of Intersection of Two Planes (7 min)", "https://www.youtube.com/watch?v=o7CfCDkRwfY", "vid"],
              ["Line of Intersection Using the Cross Product (8 min)", "https://www.youtube.com/watch?v=q2FO675dmyM", "vid"],
              ["JensenMath: Intersection of Two Planes (full lesson part 1, 18 min)", "https://www.youtube.com/watch?v=hiNLzejshU4", "vid"]]},
    {d:78, iso:"2027-06-02", flag:"pquiz", covers:"7.7–7.10", topic:"", noteLabel:"Intersections Practice Quiz",
      note:D("1jT5wS9UOXrB7IdR7fKOBnzxm6ayqCsyD"),
      ans:"", /* key: D("1cB2MeA_fXRIjVhxX6fMsKuozkKFAsgwj") */
      extras:[]},
    {d:79, iso:"2027-06-03", topic:"Intersection of Three Planes: the eight cases", num:"7.11",
      /* 2026 textbook HW: §9.4 p. 530 #5, 8a, 12ad, 15 */
      note:D("13tDGtxc96VLJ8ccs2-Vj2BhVxCrYCnCD"),
      ans:"", /* key: D("12HNUZYSVPSt9hjhaOMgXPnwdTuOA_cU-") */
      extras:[["Core Concepts: Three Planes: Predicting and Solving (answers included)", D("1SiFMQpGvH-9p3jj-Tq5-57kifRzosfF0"), "skills"],
              ["Desmos 3D", "https://www.desmos.com/3d", "doc"],
              ["Intersections of Three Planes, Part 1: The Arrangements (10 min)", "https://www.youtube.com/watch?v=duFRYId7kNU", "vid"],
              ["Intersections of Three Planes, Part 2: Finding the Point (7 min)", "https://www.youtube.com/watch?v=zga9_x-rh3E", "vid"],
              ["Ms. Havrot: Intersection of Three Planes (9.4 Part 1, 28 min)", "https://www.youtube.com/watch?v=JYzcpuabn2U", "vid"]]},
    {d:80, iso:"2027-06-04", topic:"Interpreting Three-Plane Systems", num:"7.12",
      note:D("1D756MyaPF1_8C4w-Wjcp0R3wp3G2eCte"),
      ans:"", /* key: D("18QVOki6Eqa8QSf8Ld_yWSMjAoZumN7vs") */
      extras:[["Core Concepts: Interpreting Three-Plane Systems (answers included)", D("15hh3eInAzNoznXKXzu13WCAERUtYmrQ1"), "skills"],
              ["Three Planes Forming a Triangular Prism (2 min)", "https://www.youtube.com/watch?v=AQ4JUdeS4ew", "vid"],
              ["Three Planes Meeting in a Line (4 min)", "https://www.youtube.com/watch?v=V9Lo9M7gwCg", "vid"],
              ["JensenMath: Intersection of Three Planes (full lesson part 2, 28 min)", "https://www.youtube.com/watch?v=11vlYZh6G8E", "vid"]]},
    {d:81, iso:"2027-06-07", topic:"Distance: Point to Line", num:"7.13",
      /* 2026 textbook HW: p. 540 #1b, 4a · Extra: p. 540 #3a */
      note:D("12MjR12kt3052d46u42Sv6QE-rgr_ha1s"),
      ans:"", /* key: D("1qFjh8FDSBFUbDVMq3gamZXJwsqybfZ7q") */
      extras:[["Core Concepts: Distance from a Point to a Line (answers included)", D("1pmG9dH4B5OUW3bzws6lS0VLBs1QCyuzy"), "skills"],
              ["Mario's Math: Distance from a Point to a Line, Formula (3 min)", "https://www.youtube.com/watch?v=h13wI_gi4GA", "vid"],
              ["Shortest Distance from a Point to a Line, Perpendicular Method (4 min)", "https://www.youtube.com/watch?v=dKWZG6UQHAw", "vid"],
              ["Ms. Havrot: Distance from a Point to a Line in R2 and R3 (9.5, 21 min)", "https://www.youtube.com/watch?v=0xlWhT6zlp8", "vid"]]},
    {d:82, iso:"2027-06-08", topic:"Distance: Point to Plane + Skew Lines", num:"7.14",
      /* 2026 textbook HW: §9.6 p. 549 #1, 2ae, 3, 5, 7, 8 */
      note:D("1Yr_0zVlRrgYVDlz88ONT9vQ-akWDZMxo"),
      ans:"", /* key: D("1JoqYX3s0-YwqgYQFtfB3r5Bowbt02yPS") */
      extras:[["Core Concepts: Distance from a Point to a Plane (answers included)", D("1dpAmXa8CTfXOhqiXD6E9Qu9Lpc9uPIkK"), "skills"],
              ["Core Concepts: Distance Between Skew Lines (answers included)", D("13KbZWZempR6hRq_EVOsRsZeC57X5uWkU"), "skills"],
              ["Distance from a Point to a Plane (5 min)", "https://www.youtube.com/watch?v=3JXpqOwvHFY", "vid"],
              ["Distance Between Two Parallel Planes (5 min)", "https://www.youtube.com/watch?v=CEO1SHYMnAs", "vid"],
              ["Shortest Distance Between Two Skew Lines (7 min)", "https://www.youtube.com/watch?v=ISEPPTEGtSo", "vid"]]},
    {d:83, iso:"2027-06-09", flag:"review", topic:"U7 Part 2 Review", noteLabel:"U7 Part 2 Review",
      /* 2026 textbook HW: p. 552 #1–4, 7, 9a, 12a, 15, 18, 22 */
      note:D("1E57-ZZjMLi-NH6bGR35ukSxU6EI1WAbs"),
      ans:"", /* key: D("102QPotVQz6-ejOCxoZHymY9t8fPZCiNl") */
      extras:[["Unit 7 Part 2 Summary", D("1zgkYc2q69QHOdUrpdXTwUc-pYTXbD6Qu"), "summary"],
              ["Core Concepts Review", D("1indemqSfSybEBiTvWy9B6Bn6tfQ0ODLb"), "skills"],
              ["Solutions", D("1VXQkph4xC8M4Mgw4DETMtZeR82Ppb9ne"), "ans"]]},
    {d:84, iso:"2027-06-10", flag:"test", covers:"Unit 7 Part 2 (7.7–7.14)", topic:"",
      extras:[]},
  ]},

  /* ── VECTORS EXAM REVIEW ─────────────────────────────────── */
  {name:"Vectors Exam Review", noNumber:true, days:[
    {d:85, iso:"2027-06-11", flag:"review", topic:"Vectors exam review 1: practice exam", noteLabel:"Vectors Practice Exam", ansLabel:"Solutions",
      /* 2026 textbook HW: p. 557 #1–36 */
      note:D("1vIhJOygIGBJd8qO6h0sTzgKEzwWcw5kd"),
      ans:"", /* key: D("1bByi7QDybPCtcDfbnk_QpKvVGVcDXyYq") */
      extras:[["Vectors Exam Review (2026)", D("19WVvGTQtPz26r5fAJ0HV48en8eEQ_bkn"), "doc"],
              ["Full Solutions", D("1-kEnOCKBLlQUsKkV5m0bNNJSbRFniKl4"), "ans"]]},
    {d:86, iso:"2027-06-14", flag:"review", topic:"Vectors exam review 2: retrieval by question type", noteLabel:"Vectors Review Stations", ansLabel:"Solutions",
      note:D("1J3teaXoCgoeIO-76FoPt2VwcL1RMRLkH"),
      ans:"", /* key: D("1slZ_3ragv3dgG_gBe3QnQUy4UbDnZKYz") */
      extras:[]},
    {d:87, iso:"2027-06-15", flag:"review", topic:"Vectors exam review 3",
      extras:[["JensenMath: Calculus & Vectors Final Exam, Part 2: Vectors (40 min)", "https://www.youtube.com/watch?v=T9_N19gXY7Q", "vid"]]},
    {d:88, iso:"2027-06-16", flag:"review", topic:"Last class · Exam review",
      extras:[]},
  ]},

  ],
};
