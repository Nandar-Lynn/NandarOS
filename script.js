
// ══════════════════════════════════════════
// IMAGE DATA (embedded)
// ══════════════════════════════════════════
const IMG_GIF = 'GIFPLACEHOLDER';
const IMG_JPG = 'JPGPLACEHOLDER';

// ══════════════════════════════════════════
// PROJECTS DATA
// ══════════════════════════════════════════
const PROJECTS = [
  {
    name: 'SOTQ',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36" shape-rendering="crispEdges">
  <!-- cartridge body -->
  <rect x="5" y="4" width="26" height="24" fill="#2a2a2a" stroke="#000" stroke-width="1"/>
  <rect x="5" y="4" width="26" height="1" fill="#555"/>
  <rect x="5" y="4" width="1" height="24" fill="#555"/>
  <!-- label area -->
  <rect x="7" y="7" width="22" height="14" fill="#cc2200" stroke="#000" stroke-width="1"/>
  <rect x="7" y="7" width="22" height="1" fill="#ff4422"/>
  <!-- S pixel letter -->
  <rect x="10" y="10" width="4" height="1" fill="#fff"/>
  <rect x="10" y="11" width="1" height="1" fill="#fff"/>
  <rect x="10" y="12" width="4" height="1" fill="#fff"/>
  <rect x="13" y="13" width="1" height="1" fill="#fff"/>
  <rect x="10" y="14" width="4" height="1" fill="#fff"/>
  <!-- Q pixel letter -->
  <rect x="17" y="10" width="4" height="1" fill="#fff"/>
  <rect x="16" y="11" width="1" height="3" fill="#fff"/>
  <rect x="20" y="11" width="1" height="3" fill="#fff"/>
  <rect x="17" y="14" width="4" height="1" fill="#fff"/>
  <rect x="19" y="13" width="2" height="2" fill="#fff"/>
  <!-- connector teeth -->
  <rect x="8" y="28" width="3" height="4" fill="#888" stroke="#000" stroke-width="1"/>
  <rect x="13" y="28" width="3" height="4" fill="#888" stroke="#000" stroke-width="1"/>
  <rect x="18" y="28" width="3" height="4" fill="#888" stroke="#000" stroke-width="1"/>
  <rect x="23" y="28" width="3" height="4" fill="#888" stroke="#000" stroke-width="1"/>
</svg>`,
    desc: 'Search of the Quest — Emergent Behaviour Game',
    safariPage: 'sotq'
  },
  {
    name: 'Auto-Car',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36" shape-rendering="crispEdges">
  <!-- car body -->
  <rect x="3" y="18" width="30" height="10" fill="#1a6699" stroke="#000" stroke-width="1"/>
  <rect x="3" y="18" width="30" height="1" fill="#4499cc"/>
  <rect x="3" y="18" width="1" height="10" fill="#4499cc"/>
  <!-- roof -->
  <rect x="8" y="12" width="20" height="7" fill="#1a6699" stroke="#000" stroke-width="1"/>
  <rect x="8" y="12" width="20" height="1" fill="#4499cc"/>
  <!-- windshield -->
  <rect x="10" y="13" width="7" height="5" fill="#c8e8ff" stroke="#000" stroke-width="1"/>
  <!-- rear window -->
  <rect x="19" y="13" width="7" height="5" fill="#c8e8ff" stroke="#000" stroke-width="1"/>
  <!-- wheels -->
  <rect x="5" y="26" width="8" height="6" rx="0" fill="#111" stroke="#000" stroke-width="1"/>
  <rect x="6" y="27" width="6" height="4" fill="#444"/>
  <rect x="8" y="28" width="2" height="2" fill="#888"/>
  <rect x="23" y="26" width="8" height="6" fill="#111" stroke="#000" stroke-width="1"/>
  <rect x="24" y="27" width="6" height="4" fill="#444"/>
  <rect x="26" y="28" width="2" height="2" fill="#888"/>
  <!-- headlight -->
  <rect x="29" y="20" width="3" height="3" fill="#ffe87c" stroke="#000" stroke-width="1"/>
  <!-- tail light -->
  <rect x="4" y="20" width="3" height="3" fill="#cc2200" stroke="#000" stroke-width="1"/>
</svg>`,
    desc: 'Autonomous Vehicle Simulation — Lane Detection & Control',
    safariPage: 'autocar'
  },
  {
    name: 'LexiAI',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36" shape-rendering="crispEdges">
  <!-- bubble body -->
  <rect x="4" y="4" width="26" height="20" fill="#e8f4ff" stroke="#000" stroke-width="1"/>
  <rect x="4" y="4" width="26" height="1" fill="#fff"/>
  <rect x="4" y="4" width="1" height="20" fill="#fff"/>
  <rect x="4" y="23" width="26" height="1" fill="#808080"/>
  <rect x="29" y="4" width="1" height="20" fill="#808080"/>
  <!-- tail pointing down-left -->
  <rect x="8" y="24" width="3" height="2" fill="#e8f4ff" stroke="#000" stroke-width="1"/>
  <rect x="7" y="26" width="3" height="2" fill="#e8f4ff" stroke="#000" stroke-width="1"/>
  <rect x="8" y="24" width="1" height="4" fill="#fff"/>
  <!-- text lines -->
  <rect x="8" y="9" width="18" height="2" fill="#000080"/>
  <rect x="8" y="13" width="14" height="2" fill="#000080"/>
  <rect x="8" y="17" width="16" height="2" fill="#000080"/>
  <!-- AI sparkle dot -->
  <rect x="25" y="8" width="2" height="2" fill="#cc8800"/>
  <rect x="24" y="9" width="1" height="1" fill="#cc8800"/>
  <rect x="27" y="9" width="1" height="1" fill="#cc8800"/>
  <rect x="25" y="11" width="2" height="1" fill="#cc8800"/>
</svg>`,
    desc: 'Language Learning UX Concept — HCI Figma Project',
    safariPage: 'lexiai'
  },
  {
    name: 'NextRole',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36" shape-rendering="crispEdges">
  <!-- clipboard body -->
  <rect x="6" y="8" width="24" height="26" fill="#fff" stroke="#000" stroke-width="1"/>
  <rect x="6" y="8" width="24" height="1" fill="#fff"/>
  <rect x="6" y="8" width="1" height="26" fill="#fff"/>
  <rect x="6" y="33" width="24" height="1" fill="#808080"/>
  <rect x="29" y="8" width="1" height="26" fill="#808080"/>
  <!-- clip at top -->
  <rect x="13" y="5" width="10" height="5" fill="#c0c0c0" stroke="#000" stroke-width="1"/>
  <rect x="15" y="3" width="6" height="3" fill="#a0a0a0" stroke="#000" stroke-width="1"/>
  <rect x="13" y="5" width="10" height="1" fill="#e0e0e0"/>
  <!-- check lines -->
  <rect x="10" y="14" width="16" height="1" fill="#808080"/>
  <rect x="10" y="18" width="16" height="1" fill="#808080"/>
  <rect x="10" y="22" width="16" height="1" fill="#808080"/>
  <rect x="10" y="26" width="10" height="1" fill="#808080"/>
  <!-- green checkmark -->
  <rect x="22" y="24" width="2" height="2" fill="#009900"/>
  <rect x="24" y="22" width="2" height="2" fill="#009900"/>
  <rect x="20" y="26" width="2" height="2" fill="#009900"/>
</svg>`,
    desc: 'Resume Intelligence Pipeline — Python + LLMs',
    safariPage: 'nextrole'
  }
];

// ══════════════════════════════════════════
// SAFARI PAGES
// ══════════════════════════════════════════
const SAFARI_PAGES = {
  home: {
    title: 'Safari — Home',
    address: 'nandar://home',
    html: `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#888;font-family:var(--chicago);font-size:13px;flex-direction:column;gap:12px;"><div style="font-size:40px;">🧭</div><div>Welcome to Safari</div><div style="font-size:11px;">Open a project from the Projects folder to begin.</div></div>`
  },
  rickroll: {
    title: 'Employment Contract — Loading...',
    address: 'nandar://contract/employment',
    html: `<div id="rr-wrap" style="background:#111;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-family:'Courier New',monospace;color:#33ff33;padding:20px;text-align:center;box-sizing:border-box;">
      <div id="rr-loader">
        <div style="font-size:13px;letter-spacing:1px;margin-bottom:8px;">⚙ COMPILING EMPLOYMENT CONTRACT</div>
        <div style="font-size:11px;color:#888;margin-bottom:12px;">nandar://contract/employment</div>
        <div style="width:280px;height:12px;background:#222;border:1px solid #333;margin:0 auto 10px;">
          <div id="rr-bar" style="height:100%;width:0%;background:#33ff33;transition:width 0.4s linear;"></div>
        </div>
        <div id="rr-msg" style="font-size:11px;color:#aaa;">Initialising...</div>
      </div>
      <div id="rr-player" style="display:none;width:100%;height:100%;position:absolute;top:0;left:0;background:#000;">
        <div style="position:absolute;top:6px;right:8px;z-index:10;">
          <button onclick="closeRickroll()" style="background:#ff6060;border:1px solid #000;color:#000;font-family:var(--chicago);font-size:10px;padding:2px 8px;cursor:pointer;font-weight:bold;">✕ Close</button>
        </div>
      </div>
    </div>`
  },
  sotq: {
    title: 'SOTQ — Emergent Behaviour Game System',
    address: 'nandar://projects/sotq',
    html: `
    <div class="proj-page">
      <h1>SOTQ (Search of the Quest) — Emergent Behaviour Game System</h1>
      <div class="tech-tags">
        <span class="tech-tag">Kotlin</span>
        <span class="tech-tag">Ktor</span>
        <span class="tech-tag">WebSockets</span>
        <span class="tech-tag">Redis</span>
      </div>

      <h2>The Story</h2>
      <p>This was my final year capstone project — built over 6 months with a team of 8 people for the Computing unit coordinator. We built a living simulation environment to demonstrate emergent behavior instead of hardcoded logic.</p>

      <h2>What We Built</h2>
      <p>A multiplayer game server where entities react to the environment, respond to traits/context, and change behavior via runtime scripts. Includes live multiplayer, in-game chat, and real-time world updates.</p>

      <h2>My Contribution</h2>
      <ul>
        <li>Server architecture using Kotlin + Ktor.</li>
        <li>Entity system design (Inheritance for players, NPCs, objects).</li>
        <li>Region-based world processing for scalability.</li>
        <li>Real-time networking via WebSockets/packet-messaging.</li>
        <li>Live multiplayer chat system.</li>
      </ul>

      <h2>Team &amp; Collaboration</h2>
      <p>Worked in a team of 8 across two phases: Planning/Architecture and Full Implementation/Integration. Focused on system stability under real-time load.</p>

      <h2>Gameplay Demo</h2>
      <div class="proj-media">
        <img src="media/sotq-gameplay.gif" alt="SOTQ Gameplay GIF" />
        <div class="proj-media-note">🔒 Source code is private due to university IP restrictions.</div>
      </div>

      <h2>The Team</h2>
      <img class="proj-team-photo" src="media/sotq-team.jpg" alt="Group 28 — SOTQ Team Photo" />

      <div>
        <a class="proj-footer-btn" href="https://tinyurl.com/group28SOTQ" target="_blank">📊 Open Presentation PPT</a>
      </div>
    </div>`
  },

  autocar: {
    title: 'Auto-Car — Autonomous Vehicle Simulation',
    address: 'nandar://projects/autocar',
    html: `
    <div class="proj-page">
      <h1>Autonomous Vehicle Simulation</h1>
      <p style="font-size:13px;color:#444;margin:-4px 0 10px;">A mini self-driving car that can detect lanes and navigate a simulated road environment.</p>
      <div class="tech-tags">
        <span class="tech-tag">Python</span>
        <span class="tech-tag">Computer Vision</span>
        <span class="tech-tag">Lane Detection</span>
        <span class="tech-tag">Control Logic</span>
        <span class="tech-tag">Simulation</span>
      </div>

      <h2>About the Project</h2>
      <p>This was a summer internship project under the Department of Computing, built by a team of 2 people and supervised by the Cyber Security Unit Coordinator.</p>
      <p>The goal was to build a mini autonomous vehicle system that demonstrates how a self-driving car can perceive road structure and make driving decisions based on lane detection.</p>

      <h2>What It Does</h2>
      <p>The system simulates a basic autonomous driving setup where a vehicle:</p>
      <ul>
        <li>Detects lane markings from input frames</li>
        <li>Stays within lane boundaries</li>
        <li>Adjusts steering based on detected lane position</li>
        <li>Maintains forward movement through a road environment</li>
      </ul>
      <p>It's focused on the core idea of how lane detection translates into steering decisions in autonomous systems.</p>

      <h2>My Contribution</h2>
      <p>I worked on the vision and control pipeline, including:</p>
      <ul>
        <li>Lane detection logic using image processing techniques</li>
        <li>Translating lane position into steering adjustments</li>
        <li>Designing the control flow for continuous frame-based decision making</li>
        <li>Structuring the simulation loop for real-time feedback</li>
      </ul>

      <h2>Demo &amp; Hardware</h2>
      <div class="proj-media" style="background:#f8f8f8;">
        <img src="media/autocar-hardware.jpg" alt="Autonomous Vehicle — hardware setup" style="width:100%;display:block;" />
        <div class="proj-media-note">📷 Physical hardware setup — RC car chassis with mounted sensors &amp; compute unit</div>
      </div>

      <h2>Demo Videos</h2>
      <div style="margin-bottom:10px;">
        <div style="font-family:var(--chicago);font-size:11px;color:#555;margin-bottom:4px;">▶️ Simulation run (output.mp4)</div>
        <div class="proj-media" style="background:#000;padding:0;">
          <video controls style="width:100%;display:block;max-height:320px;" preload="metadata">
            <source src="media/autocar-simulation.mp4" type="video/mp4">
            Your browser does not support video playback.
          </video>
        </div>
      </div>
      <div style="margin-bottom:10px;">
        <div style="font-family:var(--chicago);font-size:11px;color:#555;margin-bottom:4px;">▶️ Hardware demo (autocar.MOV)</div>
        <div class="proj-media" style="background:#000;padding:0;">
          <video controls style="width:100%;display:block;max-height:320px;" preload="metadata">
            <source src="media/autocar-demo.mp4" type="video/mp4">
            Your browser does not support video playback.
          </video>
        </div>
      </div>

      <h2>Code</h2>
      <div style="display:flex;align-items:center;gap:10px;margin:8px 0;padding:10px;background:#f5f5f5;border:1px solid #ddd;">
        <span style="font-size:18px;">🐙</span>
        <div>
          <div style="font-family:var(--chicago);font-size:11px;color:#555;margin-bottom:3px;">GitHub Repository</div>
          <a href="https://github.com/Nandar-Lynn/Autonomous-car" target="_blank" style="font-size:12px;color:#000080;font-family:var(--chicago);">github.com/Nandar-Lynn/Autonomous-car</a>
        </div>
      </div>
    </div>`
  },

  lexiai: {
    title: 'LexiAI — Language Learning UX Concept',
    address: 'nandar://projects/lexiai',
    html: `
    <div class="proj-page">
      <h1>LexiAI — Language Learning UX Concept</h1>
      <p style="font-size:13px;color:#444;margin:-4px 0 10px;">A language learning app designed to feel like a daily habit, not homework.</p>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;align-items:center;">
        <span class="tech-tag">UX Design</span>
        <span class="tech-tag">Figma</span>
        <span class="tech-tag">User Research</span>
        <span class="tech-tag">Prototyping</span>
        <span style="font-family:var(--chicago);font-size:10px;color:#555;margin-left:4px;">Team: 5 people &nbsp;·&nbsp; Unit: Human Computer Interface (HCI)</span>
      </div>

      <h2>The Idea</h2>
      <p>Most language apps don't fail because they're bad.</p>
      <p>They fail because people stop using them.</p>
      <p>LexiAI was designed around one goal: <strong>make learning feel easy enough to return to every day.</strong></p>

      <h2>What We Explored</h2>
      <p>Before designing anything, we looked at real users:</p>
      <ul>
        <li>Built personas</li>
        <li>Mapped frustration points</li>
        <li>Studied why users drop off</li>
      </ul>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
        <a href="https://tinyurl.com/LexiAIPersonas" target="_blank" class="proj-footer-btn" style="font-size:11px;padding:4px 12px;">👤 Personas</a>
        <a href="https://tinyurl.com/LexiAiPainpoints" target="_blank" class="proj-footer-btn" style="font-size:11px;padding:4px 12px;">📍 Pain Points</a>
      </div>
      <div style="background:#fffbe6;border-left:3px solid #c8c800;padding:8px 12px;margin:10px 0;font-family:var(--chicago);font-size:12px;">
        💡 <strong>Insight:</strong> Motivation isn't the problem — consistency is.
      </div>

      <h2>What We Designed</h2>
      <p>A lightweight learning experience focused on:</p>
      <ul>
        <li>Short daily practice sessions</li>
        <li>Clean, distraction-free UI</li>
        <li>Clear progress visibility</li>
        <li>Personalised learning flow</li>
        <li>AI-assisted learning concept (adaptive practice idea)</li>
      </ul>

      <h2>Wireframes / Low-Fi Screens</h2>
      <div class="proj-media">
        <img src="media/lexiai-wireframe.png" alt="LexiAI wireframe screens" style="width:100%;display:block;" />
        <div class="proj-media-note">📐 Full wireframe — Sign up, Home, Lesson, Activities, Chat, Progress, Profile, and mini-game screens</div>
      </div>

      <h2>Prototype</h2>
      <p>High-fidelity interactive prototype:</p>
      <a href="https://tinyurl.com/LexiAIHiFi" target="_blank" class="proj-footer-btn">🎨 Open Hi-Fi Prototype in Figma</a>

      <h2>UX in One Line</h2>
      <div style="background:#f0f0f0;border:1px solid #ccc;padding:10px 14px;margin:10px 0;font-family:Georgia,serif;font-style:italic;font-size:13px;color:#333;">
        "Less 'study app', more 'daily check-in that teaches you something'."
      </div>

      <h2>My Role</h2>
      <ul>
        <li>UX research (personas + pain points)</li>
        <li>User flow design</li>
        <li>Figma prototyping</li>
        <li>Refining interaction experience</li>
      </ul>
    </div>`
  },

  nextrole: {
    title: 'NextRole — Resume Intelligence Pipeline',
    address: 'nandar://projects/nextrole',
    html: `
    <div class="proj-page">
      <h1>NextRole — Resume Intelligence Pipeline</h1>
      <p style="font-size:13px;color:#555;margin:-6px 0 12px;font-style:italic;font-family:Georgia,serif;">
        Stop guessing why you're not getting interviews. Start aligning to the job.
      </p>

      <div class="tech-tags">
        <span class="tech-tag">Python</span>
        <span class="tech-tag">LLMs (Gemini API)</span>
        <span class="tech-tag">Resume Parsing</span>
        <span class="tech-tag">NLP Pipeline</span>
      </div>

      <h2>The Idea</h2>
      <p>Most people send the same resume to 50 roles.</p>
      <p>NextRole turns job applications into a system:</p>
      <div style="background:#f0f0f0;border-left:3px solid #000080;padding:10px 14px;margin:10px 0;font-family:var(--chicago);font-size:12px;color:#111;">
        Job description in → tailored resume + gap analysis + action plan out.
      </div>

      <h2>System Features</h2>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0;">
        <div style="border:2px solid;border-color:#fff #404040 #404040 #fff;background:#d4d0c8;padding:10px;">
          <div style="font-family:var(--chicago);font-size:11px;font-weight:bold;margin-bottom:4px;">📊 Match Score</div>
          <div style="font-size:11px;line-height:1.6;">Quantifies how well a resume aligns with a job description. Gives a clear signal before applying.</div>
        </div>
        <div style="border:2px solid;border-color:#fff #404040 #404040 #fff;background:#d4d0c8;padding:10px;">
          <div style="font-family:var(--chicago);font-size:11px;font-weight:bold;margin-bottom:4px;">🔍 ATS / Recruiter Audit</div>
          <div style="font-size:11px;line-height:1.6;">Flags missing keywords, formatting issues, and sections recruiters expect to see — before it hits the pile.</div>
        </div>
        <div style="border:2px solid;border-color:#fff #404040 #404040 #fff;background:#d4d0c8;padding:10px;">
          <div style="font-family:var(--chicago);font-size:11px;font-weight:bold;margin-bottom:4px;">🧩 Skill Gap Identification</div>
          <div style="font-size:11px;line-height:1.6;">Compares resume skills against job requirements. Surfaces what's missing so you can address it directly.</div>
        </div>
        <div style="border:2px solid;border-color:#fff #404040 #404040 #fff;background:#d4d0c8;padding:10px;">
          <div style="font-family:var(--chicago);font-size:11px;font-weight:bold;margin-bottom:4px;">✏️ Automated Rewriting</div>
          <div style="font-size:11px;line-height:1.6;">Uses Gemini to rewrite bullet points to better match job language — preserving facts, improving alignment.</div>
        </div>
      </div>

      <h2>Why I Built It</h2>
      <p>I built this to treat job searching like a feedback-driven system, ensuring resumes are keyword-aligned and clearly mapped to skills.</p>
      <div style="background:#fffbe6;border-left:3px solid #c8c800;padding:8px 12px;margin:10px 0;font-family:var(--chicago);font-size:11px;">
        💡 The pipeline removes the guesswork from applications — replacing it with structured, LLM-powered analysis.
      </div>

      <div style="margin-top:16px;">
        <a class="proj-footer-btn" href="https://github.com/Nandar-Lynn/next-role" target="_blank">🐙 View GitHub Repository</a>
      </div>
    </div>`
  }
};

// ══════════════════════════════════════════
// SAFARI STATE
// ══════════════════════════════════════════
let safariHistory = ['home'];
let safariIdx = 0;

function openSafari(pageKey) {
  openWin('win-safari');
  if (pageKey) {
    safariNavigate(pageKey);
  } else {
    safariRender(safariHistory[safariIdx]);
  }
}

function safariNavigate(key) {
  // trim forward history
  safariHistory = safariHistory.slice(0, safariIdx + 1);
  safariHistory.push(key);
  safariIdx = safariHistory.length - 1;
  safariRender(key);
}

function safariRender(key) {
  const page = SAFARI_PAGES[key] || SAFARI_PAGES.home;
  document.getElementById('safari-title').textContent = page.title;
  document.getElementById('safari-addressbar').value = page.address;
  document.getElementById('safari-viewport').innerHTML = page.html;
  document.getElementById('safari-statusbar').innerHTML = `<span>${page.address}</span>`;
  document.getElementById('safari-back').disabled = safariIdx <= 0;
  document.getElementById('safari-fwd').disabled = safariIdx >= safariHistory.length - 1;
  if (key === 'rickroll') startRickroll();
}

function startRickroll() {
  const steps = [
    [15,  'Verifying credentials...'],
    [35,  'Checking hiring budget...'],
    [55,  'Reviewing qualifications...'],
    [72,  'Consulting HR department...'],
    [88,  'Drafting offer letter...'],
    [100, 'Contract ready. ✓']
  ];
  let i = 0;
  function tick() {
    const bar = document.getElementById('rr-bar');
    const msg = document.getElementById('rr-msg');
    if (!bar || !msg) return;
    bar.style.width = steps[i][0] + '%';
    msg.textContent = steps[i][1];
    i++;
    if (i < steps.length) {
      setTimeout(tick, 650);
    } else {
      setTimeout(() => {
        // Fade out loader, show iframe player
        const loader = document.getElementById('rr-loader');
        const player = document.getElementById('rr-player');
        if (!loader || !player) return;
        loader.style.transition = 'opacity 0.4s';
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.display = 'none';
          player.style.display = 'block';
          // Inject iframe into player div — nocookie domain has relaxed embedding
          SFX.rickroll(); player.innerHTML = '<video autoplay controls loop style="width:100%;height:100%;display:block;background:#000;object-fit:contain;" src="media/rickroll.mp4"></video>';
        }, 420);
      }, 700);
    }
  }
  setTimeout(tick, 500);
}

function safariBack() {
  if (safariIdx > 0) { safariIdx--; safariRender(safariHistory[safariIdx]); }
}
function safariForward() {
  if (safariIdx < safariHistory.length - 1) { safariIdx++; safariRender(safariHistory[safariIdx]); }
}
function safariRefresh() { safariRender(safariHistory[safariIdx]); }
function safariGoAddress() {
  const val = document.getElementById('safari-addressbar').value.trim();
  const key = Object.keys(SAFARI_PAGES).find(k => SAFARI_PAGES[k].address === val) || 'home';
  safariNavigate(key);
}

// ══════════════════════════════════════════
// BOOT
// ══════════════════════════════════════════
(function boot() {
  const bar = document.getElementById('boot-bar');
  const msgEl = document.querySelector('.boot-welcome');
  const messages = ['Loading System Resources…','Starting Extensions…','Preparing Desktop…','Almost ready…'];
  const steps = [15, 35, 60, 85, 100];
  let step = 0;
  const tick = setInterval(() => {
    if (step >= steps.length) { clearInterval(tick); return; }
    const pct = steps[step];
    bar.style.width = pct + '%';
    if (messages[step]) msgEl.textContent = messages[step];
    step++;
    if (pct === 100) {
      setTimeout(() => {
        document.getElementById('boot-screen').style.display = 'none';
        document.getElementById('login-screen').style.display = 'flex';
      }, 600);
    }
  }, 420);
})();

// ══════════════════════════════════════════
// LOGIN
// ══════════════════════════════════════════
function doLogin() {
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('desktop').style.display = 'block';
  document.getElementById('taskbar').style.display = 'flex';
  buildProjects();
  startClock();
  makeDraggable(document.getElementById('sticky'));
  // Show system alert easter egg after 90s
  setTimeout(() => showSysAlert(), 90000);
  setTimeout(refreshTaskbarLeft, 200);
  // Login chime — slight delay so AudioContext can init
  setTimeout(() => SFX.login(), 300);
}

// ══════════════════════════════════════════
// CLOCK
// ══════════════════════════════════════════
function startClock() {
  function tick() {
    const now = new Date();
    let h = now.getHours(), m = now.getMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    const str = `${h}:${String(m).padStart(2,'0')} ${ampm}`;
    document.getElementById('menu-clock').textContent = str;
    document.getElementById('taskbar-clock').textContent = str;
  }
  tick(); setInterval(tick, 10000);
}

// ══════════════════════════════════════════
// PROJECTS
// ══════════════════════════════════════════
function buildProjects() {
  const grid = document.getElementById('proj-grid');
  grid.innerHTML = '';
  document.getElementById('proj-count').textContent = PROJECTS.length + (PROJECTS.length === 1 ? ' item' : ' items');
  PROJECTS.forEach(p => {
    const el = document.createElement('div');
    el.className = 'proj-item';
    el.innerHTML = `<div class="proj-icon">${p.icon}</div><div class="proj-name">${p.name}</div>`;
    el.title = p.desc;
    el.ondblclick = () => {
      openSafari(p.safariPage);
    };
    grid.appendChild(el);
  });
}

// ══════════════════════════════════════════
// WINDOW MANAGEMENT
// ══════════════════════════════════════════
let zTop = 200;

function openWin(id) {
  const w = document.getElementById(id);
  w.style.display = 'flex';
  bringToFront(id);
}
function closeWin(id) {
  document.getElementById(id).style.display = 'none';
  setActive(null);
}
function minimizeWin(id) {
  document.getElementById(id).style.display = 'none';
}
function maximizeWin(id) {
  const w = document.getElementById(id);
  const desk = document.getElementById('desktop');
  if (w.dataset.maximized === '1') {
    w.style.width = w.dataset.ow; w.style.height = w.dataset.oh;
    w.style.left = w.dataset.ol; w.style.top = w.dataset.ot;
    w.dataset.maximized = '0';
  } else {
    w.dataset.ow = w.style.width; w.dataset.oh = w.style.height;
    w.dataset.ol = w.style.left; w.dataset.ot = w.style.top;
    w.style.left = '0'; w.style.top = '0';
    w.style.width = desk.offsetWidth + 'px';
    w.style.height = desk.offsetHeight + 'px';
    w.dataset.maximized = '1';
  }
}

function setActive(id) {
  document.querySelectorAll('.window').forEach(w => {
    w.classList.remove('active-window'); w.classList.add('inactive');
  });
  if (id) {
    const w = document.getElementById(id);
    w.classList.add('active-window'); w.classList.remove('inactive');
  }
}

function bringToFront(id) {
  zTop++;
  const w = document.getElementById(id);
  w.style.zIndex = zTop;
  setActive(id);
}

document.querySelectorAll('.window').forEach(w => {
  w.addEventListener('mousedown', () => bringToFront(w.id));
});

// ══════════════════════════════════════════
// DRAGGING
// ══════════════════════════════════════════
let dragging = null, dragOffX = 0, dragOffY = 0;

function startDrag(e, id) {
  if (e.target.classList.contains('win-btn')) return;
  dragging = document.getElementById(id);
  bringToFront(id);
  dragOffX = e.clientX - dragging.offsetLeft;
  dragOffY = e.clientY - dragging.offsetTop;
  e.preventDefault();
}

function makeDraggable(el) {
  const handle = el.querySelector('.sticky-title') || el;
  handle.onmousedown = (e) => {
    if (e.target.tagName === 'SPAN') return;
    let ox = e.clientX - el.offsetLeft, oy = e.clientY - el.offsetTop;
    function move(e2) { el.style.left = (e2.clientX - ox) + 'px'; el.style.top = (e2.clientY - oy) + 'px'; }
    function up() { document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); }
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
    e.preventDefault();
  };
}

document.addEventListener('mousemove', e => {
  if (!dragging) return;
  const desk = document.getElementById('desktop');
  let nx = Math.max(0, Math.min(e.clientX - dragOffX, desk.offsetWidth - dragging.offsetWidth));
  let ny = Math.max(0, Math.min(e.clientY - dragOffY, desk.offsetHeight - dragging.offsetHeight));
  dragging.style.left = nx + 'px'; dragging.style.top = ny + 'px';
});
document.addEventListener('mouseup', () => { dragging = null; });

// ══════════════════════════════════════════
// MENU DROPDOWNS
// ══════════════════════════════════════════
document.querySelectorAll('.menu-item').forEach(item => {
  item.addEventListener('click', (e) => {
    const wasActive = item.classList.contains('active');
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    if (!wasActive) item.classList.add('active');
    e.stopPropagation();
  });
});
document.addEventListener('click', () => {
  document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
});

// ══════════════════════════════════════════
// APP ACTIONS
// ══════════════════════════════════════════
function showAbout()          { openWin('win-about'); }
function showProjects()       { openWin('win-projects'); }
function showResume()         { openWin('win-resume'); }
function showAboutPortfolio() { openWin('win-about-portfolio'); }
function doEmail()            { window.open('mailto:nandarkokolynn@gmail.com'); }
function showTrash()          { showDialog('🗑️', 'The Trash is empty.\n\nYou deserve a clean desk!'); }

function toggleSticky() {
  const s = document.getElementById('sticky');
  s.style.display = s.style.display === 'none' ? 'block' : 'none';
}

function selectIcon(el) {
  document.querySelectorAll('.desk-icon').forEach(i => i.classList.remove('selected'));
  el.classList.add('selected');
}

function toggleCheck(li) { li.classList.toggle('sticky-checked'); }

function doShutdown() {
  showDialog('💤', 'Are you sure you want to Shut Down?', false, () => {
    ['desktop','menubar','taskbar'].forEach(id => document.getElementById(id).style.opacity = '0');
    setTimeout(() => {
      document.body.innerHTML = '<div style="background:#000;height:100vh;display:flex;align-items:center;justify-content:center;font-family:monospace;color:#fff;font-size:14px;">It is now safe to turn off your computer.</div>';
    }, 600);
  }, true);
}

// ══════════════════════════════════════════
// DIALOG
// ══════════════════════════════════════════
let dialogCallback = null;
function showDialog(icon, msg, hasCancel = false, okCb = null) {
  document.getElementById('dialog-icon').textContent = icon;
  document.getElementById('dialog-msg').textContent = msg;
  document.getElementById('dialog-cancel').style.display = hasCancel ? '' : 'none';
  dialogCallback = okCb;
  document.getElementById('dialog').style.display = 'flex';
}
function closeDialog(isOk) {
  document.getElementById('dialog').style.display = 'none';
  if (isOk && dialogCallback) dialogCallback();
}
function printResume() {
  const content = document.getElementById('resume-printable').innerHTML;
  const w = window.open('', '_blank', 'width=750,height=1000');
  if (!w) { alert('Please allow popups for this page, then try again.'); return; }
  w.document.write(`<!DOCTYPE html>
<html><head><title>Nandar Ko Ko Lynn — Resume</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Georgia, 'Times New Roman', serif; font-size: 12px; color: #111;
         padding: 32px 48px; max-width: 750px; margin: 0 auto; background: #fff; }
  h1.resume-name { font-family: Arial, Helvetica, sans-serif; font-size: 22px; font-weight: bold;
         letter-spacing: 2px; text-align: center; margin-bottom: 4px; }
  .resume-header-sub { font-family: Arial, sans-serif; font-size: 11px; color: #444;
         text-align: center; line-height: 1.8; margin-bottom: 10px; }
  .resume-header-sep { border: none; border-top: 2px solid #222; margin: 10px 0 14px; }
  .resume-section { margin-bottom: 14px; }
  .resume-section h3 { font-family: Arial, sans-serif; font-size: 11px; font-weight: bold;
         text-transform: uppercase; letter-spacing: 1.2px; border-bottom: 1px solid #bbb;
         padding-bottom: 3px; margin-bottom: 8px; color: #333; }
  .resume-item { margin-bottom: 9px; }
  .ri-header { display: flex; justify-content: space-between; align-items: baseline;
         margin-bottom: 3px; gap: 8px; }
  .ri-header strong { font-family: Arial, sans-serif; font-size: 12px; font-weight: bold; }
  .ri-header span { font-family: Arial, sans-serif; color: #666; font-size: 10.5px;
         white-space: nowrap; }
  ul { padding-left: 16px; margin-top: 3px; }
  li { line-height: 1.75; margin-bottom: 2px; font-size: 11.5px; }
  .resume-skills { display: flex; flex-direction: column; gap: 4px; }
  .resume-skill-row { font-family: Arial, sans-serif; font-size: 11px; line-height: 1.6; }
  .resume-skill-row b { font-weight: bold; }
  .resume-ref-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 4px; }
  .resume-ref-card { border: 1px solid #ddd; padding: 8px 10px; background: #f9f9f9; }
  .ref-name { font-family: Arial, sans-serif; font-weight: bold; font-size: 11px; }
  .ref-role { font-family: Arial, sans-serif; font-style: italic; font-size: 10px;
         color: #666; margin-bottom: 3px; }
  .ref-contact { font-size: 10px; line-height: 1.5; }
  b { font-weight: bold; }
  @media print {
    body { padding: 20px 32px; }
    @page { margin: 1.5cm; }
  }
</style>
</head>
<body>${content}
<script>window.onload = function(){ window.print(); }<\/script>
</body></html>`);
  w.document.close();
}

function downloadResume() {
  // Build a Blob from the resume HTML and trigger a download
  const content = document.getElementById('resume-printable').innerHTML;
  const fullHTML = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"><title>Nandar Ko Ko Lynn — Resume</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Georgia, serif; font-size: 12px; color: #111;
         padding: 32px 48px; max-width: 750px; margin: 0 auto; background: #fff; }
  h1.resume-name { font-family: Arial, sans-serif; font-size: 22px; font-weight: bold;
         letter-spacing: 2px; text-align: center; margin-bottom: 4px; }
  .resume-header-sub { font-family: Arial, sans-serif; font-size: 11px; color: #444;
         text-align: center; line-height: 1.8; margin-bottom: 10px; }
  .resume-header-sep { border: none; border-top: 2px solid #222; margin: 10px 0 14px; }
  .resume-section { margin-bottom: 14px; }
  .resume-section h3 { font-family: Arial, sans-serif; font-size: 11px; font-weight: bold;
         text-transform: uppercase; letter-spacing: 1.2px; border-bottom: 1px solid #bbb;
         padding-bottom: 3px; margin-bottom: 8px; color: #333; }
  .resume-item { margin-bottom: 9px; }
  .ri-header { display: flex; justify-content: space-between; align-items: baseline;
         margin-bottom: 3px; gap: 8px; }
  .ri-header strong { font-family: Arial, sans-serif; font-size: 12px; font-weight: bold; }
  .ri-header span { font-family: Arial, sans-serif; color: #666; font-size: 10.5px; white-space: nowrap; }
  ul { padding-left: 16px; margin-top: 3px; }
  li { line-height: 1.75; margin-bottom: 2px; font-size: 11.5px; }
  .resume-skills { display: flex; flex-direction: column; gap: 4px; }
  .resume-skill-row { font-family: Arial, sans-serif; font-size: 11px; line-height: 1.6; }
  .resume-ref-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 4px; }
  .resume-ref-card { border: 1px solid #ddd; padding: 8px 10px; background: #f9f9f9; }
  .ref-name { font-family: Arial, sans-serif; font-weight: bold; font-size: 11px; }
  .ref-role { font-style: italic; font-size: 10px; color: #666; margin-bottom: 3px; }
  .ref-contact { font-size: 10px; line-height: 1.5; }
  b { font-weight: bold; }
</style></head><body>${content}</body></html>`;
  const blob = new Blob([fullHTML], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Nandar_Ko_Ko_Lynn_Resume.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}


// ══════════════════════════════════════════
// GAME LAUNCHERS
// ══════════════════════════════════════════
function openCalc()  { openWin('win-calc'); }
function openSnake() { openWin('win-snake'); snakeInit(); }
function openBomb()  { openWin('win-bomb'); bombInit(); }

// ══════════════════════════════════════════
// CALCULATOR
// ══════════════════════════════════════════
(function() {
  let calcBuf = '0', calcPrev = null, calcOper = null, calcReset = false;

  function updateDisplay(v) {
    const d = document.getElementById('calc-display');
    if (d) d.textContent = String(v).slice(0, 12);
  }

  window.calcNum = function(n) { SFX.calcKey();
    if (calcReset) { calcBuf = n === '.' ? '0.' : n; calcReset = false; }
    else if (n === '.' && calcBuf.includes('.')) return;
    else calcBuf = calcBuf === '0' && n !== '.' ? n : calcBuf + n;
    updateDisplay(calcBuf);
  };

  window.calcOp = function(op) { SFX.calcKey();
    if (calcPrev !== null && !calcReset) {
      const res = applyOp(calcPrev, parseFloat(calcBuf), calcOper);
      calcPrev = res; updateDisplay(res);
    } else {
      calcPrev = parseFloat(calcBuf);
    }
    calcOper = op; calcReset = true;
  };

  window.calcEquals = function() { SFX.calcKey();
    if (calcPrev === null || calcOper === null) return;
    const res = applyOp(calcPrev, parseFloat(calcBuf), calcOper);
    updateDisplay(parseFloat(res.toFixed(10)));
    calcPrev = null; calcOper = null; calcBuf = String(res); calcReset = true;
  };

  window.calcClear = function() { SFX.calcKey();
    calcBuf = '0'; calcPrev = null; calcOper = null; calcReset = false;
    updateDisplay('0');
  };

  function applyOp(a, b, op) {
    switch(op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : 'ERR';
      case '%': return a % b;
      default:  return b;
    }
  }
})();

// ══════════════════════════════════════════
// SNAKE
// ══════════════════════════════════════════
(function() {
  const CELL = 16, COLS = 20, ROWS = 20;
  let snake, dir, nextDir, food, score, hiScore = 0, loop, running = false;

  function draw() {
    const canvas = document.getElementById('snake-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // background grid
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? '#141414' : '#111';
      ctx.fillRect(x*CELL, y*CELL, CELL, CELL);
    }

    // food (blinking red pixel apple)
    ctx.fillStyle = '#ff2200';
    ctx.fillRect(food.x*CELL+2, food.y*CELL+2, CELL-4, CELL-4);
    ctx.fillStyle = '#ff6644';
    ctx.fillRect(food.x*CELL+4, food.y*CELL+4, 4, 4);

    // snake body
    snake.forEach((seg, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#00ff44' : (i % 2 === 0 ? '#00cc22' : '#009911');
      ctx.fillRect(seg.x*CELL+1, seg.y*CELL+1, CELL-2, CELL-2);
      if (isHead) {
        ctx.fillStyle = '#fff';
        const ex = dir.x === 1 ? CELL-5 : dir.x === -1 ? 2 : 4;
        const ey = dir.y === 1 ? CELL-5 : dir.y === -1 ? 2 : 3;
        ctx.fillRect(seg.x*CELL+ex, seg.y*CELL+ey, 3, 3);
        ctx.fillRect(seg.x*CELL+ex+(dir.y !== 0 ? 5 : 0), seg.y*CELL+ey+(dir.x !== 0 ? 4 : 0), 3, 3);
      }
    });
  }

  function placeFood() {
    let pos;
    do { pos = {x: Math.floor(Math.random()*COLS), y: Math.floor(Math.random()*ROWS)}; }
    while (snake.some(s => s.x === pos.x && s.y === pos.y));
    food = pos;
  }

  function step() {
    dir = nextDir;
    const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};
    if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS || snake.some(s => s.x === head.x && s.y === head.y)) {
      running = false; clearInterval(loop);
      if (score > hiScore) hiScore = score;
      document.getElementById('snake-hi').textContent = hiScore;
      document.getElementById('snake-status').textContent = 'GAME OVER';
      document.getElementById('snake-status').style.color = '#f00'; SFX.snakeDie();
      draw(); return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score++; document.getElementById('snake-score').textContent = score; placeFood(); SFX.snakeEat();
    } else { snake.pop(); }
    draw();
  }

  window.snakeInit = function() {
    snake = [{x:10,y:10},{x:9,y:10},{x:8,y:10}];
    dir = {x:1,y:0}; nextDir = {x:1,y:0};
    score = 0; running = false;
    document.getElementById('snake-score').textContent = 0;
    document.getElementById('snake-status').textContent = 'PRESS SPACE';
    document.getElementById('snake-status').style.color = '#ff0';
    clearInterval(loop); placeFood(); draw();
  };

  window.snakeStop = function() { running = false; clearInterval(loop); };

  window.snakeStart = function() {
    if (running) return;
    running = true;
    document.getElementById('snake-status').textContent = 'PLAYING';
    document.getElementById('snake-status').style.color = '#0f0';
    loop = setInterval(step, 130);
  };

  document.addEventListener('keydown', (e) => {
    const win = document.getElementById('win-snake');
    if (!win || win.style.display === 'none') return;
    if (e.code === 'Space') { e.preventDefault(); if (!running) { snakeInit(); snakeStart(); } }
    if (e.key === 'ArrowUp'    || e.key === 'w') { if (dir.y !== 1)  nextDir = {x:0,y:-1}; e.preventDefault(); }
    if (e.key === 'ArrowDown'  || e.key === 's') { if (dir.y !== -1) nextDir = {x:0,y:1};  e.preventDefault(); }
    if (e.key === 'ArrowLeft'  || e.key === 'a') { if (dir.x !== 1)  nextDir = {x:-1,y:0}; e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'd') { if (dir.x !== -1) nextDir = {x:1,y:0};  e.preventDefault(); }
  });
})();

// ══════════════════════════════════════════
// MINESWEEPER
// ══════════════════════════════════════════
(function() {
  const COLS = 9, ROWS = 9, MINES = 10;
  let board, revealed, flagged, gameOver, startTime, timerLoop, firstClick;

  const COLORS = ['','#0000ff','#007b00','#ff0000','#00007b','#7b0000','#007b7b','#000','#808080'];

  function bombCell(x, y) {
    const b = board[y][x], r = revealed[y][x], f = flagged[y][x];
    const btn = document.createElement('button');
    btn.style.cssText = `width:100%;aspect-ratio:1;font-size:11px;font-weight:bold;cursor:pointer;
      font-family:var(--chicago);border:2px solid;user-select:none;
      border-color:${r ? '#808080 #fff #fff #808080' : '#fff #808080 #808080 #fff'};
      background:${r ? '#c0c0c0' : '#c0c0c0'};color:${COLORS[b]||'#000'};`;

    if (f && !r)       { btn.textContent = '🚩'; }
    else if (!r)       { btn.textContent = ''; }
    else if (b === -1) { btn.textContent = '💣'; btn.style.background = '#f00'; }
    else if (b === 0)  { btn.textContent = ''; btn.style.borderColor = '#808080 #fff #fff #808080'; }
    else               { btn.textContent = b; }

    btn.onclick = (e) => { e.preventDefault(); if (!gameOver && !f) reveal(x, y); };
    btn.oncontextmenu = (e) => { e.preventDefault(); if (!gameOver && !r) toggleFlag(x, y); };
    return btn;
  }

  function render() {
    const grid = document.getElementById('bomb-grid');
    if (!grid) return;
    grid.innerHTML = '';
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) grid.appendChild(bombCell(x, y));
    document.getElementById('bomb-count').textContent = String(MINES - flagged.flat().filter(Boolean).length).padStart(3,'0');
  }

  function reveal(x, y) {
    if (x<0||x>=COLS||y<0||y>=ROWS||revealed[y][x]||flagged[y][x]) return;
    if (firstClick) {
      plantMines(x, y); firstClick = false;
      startTime = Date.now();
      clearInterval(timerLoop);
      timerLoop = setInterval(() => {
        const el = document.getElementById('bomb-timer');
        if (el) el.textContent = String(Math.min(999, Math.floor((Date.now()-startTime)/1000))).padStart(3,'0');
      }, 1000);
    }
    revealed[y][x] = true; SFX.mineReveal();
    if (board[y][x] === -1) {
      gameOver = true; clearInterval(timerLoop);
      document.getElementById('bomb-face').textContent = '😵'; SFX.mineExplode();
      for (let r=0;r<ROWS;r++) for (let c=0;c<COLS;c++) if (board[r][c]===-1) revealed[r][c]=true;
      render(); return;
    }
    if (board[y][x] === 0) {
      for (let dy=-1;dy<=1;dy++) for (let dx=-1;dx<=1;dx++) reveal(x+dx, y+dy);
    }
    // check win
    let unrevealed = 0;
    for (let r=0;r<ROWS;r++) for (let c=0;c<COLS;c++) if (!revealed[r][c]) unrevealed++;
    if (unrevealed === MINES) {
      gameOver = true; clearInterval(timerLoop);
      document.getElementById('bomb-face').textContent = '😎'; SFX.mineWin();
    }
    render();
  }

  function toggleFlag(x, y) {
    flagged[y][x] = !flagged[y][x]; render();
  }

  function plantMines(sx, sy) {
    let placed = 0;
    while (placed < MINES) {
      const x = Math.floor(Math.random()*COLS), y = Math.floor(Math.random()*ROWS);
      if (board[y][x] !== -1 && !(Math.abs(x-sx)<=1 && Math.abs(y-sy)<=1)) {
        board[y][x] = -1;
        for (let dy=-1;dy<=1;dy++) for (let dx=-1;dx<=1;dx++) {
          const nx=x+dx, ny=y+dy;
          if (nx>=0&&nx<COLS&&ny>=0&&ny<ROWS&&board[ny][nx]!==-1) board[ny][nx]++;
        }
        placed++;
      }
    }
  }

  window.bombInit = function() {
    board = Array.from({length:ROWS}, ()=>Array(COLS).fill(0));
    revealed = Array.from({length:ROWS}, ()=>Array(COLS).fill(false));
    flagged  = Array.from({length:ROWS}, ()=>Array(COLS).fill(false));
    gameOver = false; firstClick = true;
    clearInterval(timerLoop);
    const face = document.getElementById('bomb-face');
    const timer = document.getElementById('bomb-timer');
    if (face)  face.textContent = '🙂';
    if (timer) timer.textContent = '000';
    render();
  };
})();


// ══════════════════════════════════════════
// SYSTEM ALERT
// ══════════════════════════════════════════
function showSysAlert() {
  SFX.notify();
  const el = document.getElementById('sys-alert');
  el.style.display = 'block';
  // force reflow so transition fires
  void el.offsetHeight;
  el.style.transform = 'translateY(0)';
  el.style.opacity = '1';
}
function hideSysAlert() {
  const el = document.getElementById('sys-alert');
  el.style.transform = 'translateY(120px)';
  el.style.opacity = '0';
  setTimeout(() => { el.style.display = 'none'; }, 380);
}

// Show alert 4 seconds after login, once
let alertShown = false;
const _origLogin = doLogin;
// (fired via setTimeout after login in doLogin)

// ══════════════════════════════════════════
// TERMINAL
// ══════════════════════════════════════════
const TERMINAL_HISTORY = [];
let termHistIdx = -1;

const TERMINAL_RESPONSES = {
  help: () => [
    '<span style="color:#fff;font-weight:bold;">Available commands:</span>',
    '',
    '  <span style="color:#ffff44;">help</span>          — show this list',
    '  <span style="color:#ffff44;">about</span>         — about Nandar',
    '  <span style="color:#ffff44;">status</span>        — system diagnostics',
    '  <span style="color:#ffff44;">whyhireme</span>     — compelling arguments',
    '  <span style="color:#ffff44;">hirenandar</span>         — deploy decision',
    '  <span style="color:#ffff44;">clear</span>         — clear terminal',
    '',
  ],
  about: () => [
    '<span style="color:#33ffff;">Nandar Ko Ko Lynn</span>',
    'CS Graduate · Apple Retail Specialist · Perth, WA',
    '',
    'Full-stack thinker. Bottom-up builder.',
    'From cables → servers → APIs → UI.',
    '',
  ],
  status: () => [
    '<span style="color:#fff;font-weight:bold;">Running diagnostics...</span>',
    '',
    '  Mental Stability .......... <span style="color:#ffcc00;">⚠ WARNING</span>',
    '  Sleep Schedule ............ <span style="color:#ff4444;">✗ OFFLINE</span>',
    '  GitHub Contributions ...... <span style="color:#33ff33;">✓ ACTIVE</span>',
    '  Current Focus ............. <span style="color:#33ffff;">Building Cool Stuff</span>',
    '',
  ],
  whyhireme: () => [
    '<span style="color:#fff;font-weight:bold;">Compiling reasons...</span>',
    '',
    '  — I build systems because I genuinely enjoy solving problems.',
    '  — I care about both backend architecture and user experience.',
    '  — I learn fast because I build constantly.',
    '  — I can work with people, not just code.',
    '  — I turn ideas into working products instead of leaving them in Notion.',
    '  — I survived university group projects. Twice.',
    '  — I debug first, panic second.',
    '',
  ],
};

function terminalKey(e) {
  const input = document.getElementById('terminal-input');
  if (!input) return;
  if (e.key === 'Enter') {
    const cmd = input.value.trim().toLowerCase();
    termAppend('<span style="color:#888;">nandar@macOS9:~$</span> ' + escHtml(input.value.trim()));
    TERMINAL_HISTORY.unshift(input.value.trim());
    termHistIdx = -1;
    input.value = '';
    if (!cmd) { termScroll(); return; }
    if (cmd === 'clear') { document.getElementById('terminal-output').innerHTML = ''; return; }
    if (cmd === 'hirenandar') {
      termAppend('<span style="color:#ffcc00;">🔑 Permission granted.</span>');
      termAppend('<span style="color:#33ff33;">Opening employment contract...</span>');
      termScroll();
      setTimeout(() => {
        safariNavigate('rickroll');
        openWin('win-safari');
      }, 1200);
      return;
    }
    const handler = TERMINAL_RESPONSES[cmd];
    if (handler) {
      handler().forEach(line => termAppend(line));
    } else {
      termAppend('<span style="color:#ff4444;">bash: ' + escHtml(cmd) + ': command not found</span>');
      termAppend('<span style="color:#555;">Type <span style="color:#ffff44;">help</span> for available commands.</span>');
      termAppend('');
    }
    termScroll();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (termHistIdx < TERMINAL_HISTORY.length - 1) {
      termHistIdx++;
      input.value = TERMINAL_HISTORY[termHistIdx] || '';
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (termHistIdx > 0) { termHistIdx--; input.value = TERMINAL_HISTORY[termHistIdx]; }
    else { termHistIdx = -1; input.value = ''; }
  }
}

function termAppend(html) {
  const out = document.getElementById('terminal-output');
  if (!out) return;
  const line = document.createElement('div');
  line.innerHTML = html;
  out.appendChild(line);
}

function termScroll() {
  const out = document.getElementById('terminal-output');
  if (out) out.scrollTop = out.scrollHeight;
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function openTerminal() {
  openWin('win-terminal');
  const out = document.getElementById('terminal-output');
  if (out && out.children.length === 0) {
    // Boot message
    termAppend('<span style="color:#33ffff;">MacOS 9 Terminal — v1.0</span>');
    termAppend('<span style="color:#555;">Type <span style="color:#ffff44;">help</span> to begin.</span>');
    termAppend('');
  }
  setTimeout(() => {
    const inp = document.getElementById('terminal-input');
    if (inp) inp.focus();
  }, 50);
}


// ══════════════════════════════════════════
// AUDIO ENGINE (Web Audio API — no files needed)
// ══════════════════════════════════════════
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let _actx = null;
let _masterVol = 0.7;
let _muted = false;

function getACtx() {
  if (!_actx) _actx = new AudioCtx();
  if (_actx.state === 'suspended') _actx.resume();
  return _actx;
}

function playTone(freq, type, dur, vol, delay) {
  if (_muted) return;
  try {
    const ctx = getACtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + (delay||0));
    gain.gain.setValueAtTime((vol||0.15) * _masterVol, ctx.currentTime + (delay||0));
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (delay||0) + (dur||0.08));
    osc.start(ctx.currentTime + (delay||0));
    osc.stop(ctx.currentTime + (delay||0) + (dur||0.08) + 0.01);
  } catch(e) {}
}

function playNoise(dur, vol) {
  if (_muted) return;
  try {
    const ctx = getACtx();
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    src.buffer = buf;
    src.connect(gain); gain.connect(ctx.destination);
    gain.gain.setValueAtTime((vol||0.05) * _masterVol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    src.start(); src.stop(ctx.currentTime + dur + 0.01);
  } catch(e) {}
}

// Named sound effects
const SFX = {
  click() {
    playTone(1200, 'square', 0.04, 0.12);
  },
  open() {
    playTone(523, 'sine', 0.06, 0.1);
    playTone(659, 'sine', 0.06, 0.1, 0.07);
    playTone(784, 'sine', 0.1,  0.1, 0.14);
  },
  close() {
    playTone(784, 'sine', 0.06, 0.08);
    playTone(523, 'sine', 0.1,  0.08, 0.07);
  },
  login() {
    // Classic Mac startup chime-ish
    [523, 659, 784, 1046].forEach((f, i) => playTone(f, 'sine', 0.18, 0.15, i * 0.12));
  },
  error() {
    playTone(220, 'sawtooth', 0.15, 0.15);
    playTone(180, 'sawtooth', 0.15, 0.12, 0.12);
  },
  notify() {
    playTone(880, 'sine', 0.08, 0.1);
    playTone(1100, 'sine', 0.1, 0.1, 0.1);
  },
  snakeEat() {
    playTone(660, 'square', 0.06, 0.12);
    playTone(880, 'square', 0.06, 0.12, 0.06);
  },
  snakeDie() {
    playTone(440, 'sawtooth', 0.08, 0.15);
    playTone(330, 'sawtooth', 0.1, 0.15, 0.09);
    playTone(220, 'sawtooth', 0.2, 0.15, 0.2);
  },
  mineReveal() {
    playNoise(0.03, 0.08);
  },
  mineExplode() {
    playNoise(0.08, 0.2);
    playTone(80, 'sawtooth', 0.3, 0.2, 0.05);
  },
  mineWin() {
    [523, 659, 784, 1046, 1318].forEach((f, i) => playTone(f, 'sine', 0.12, 0.12, i * 0.1));
  },
  calcKey() {
    playTone(1000, 'square', 0.03, 0.08);
  },
  rickroll() {
    playTone(330, 'sine', 0.1, 0.15);
    playTone(415, 'sine', 0.1, 0.15, 0.12);
    playTone(494, 'sine', 0.15, 0.15, 0.24);
  }
};

// ══════════════════════════════════════════
// VOLUME TRAY CONTROLS
// ══════════════════════════════════════════
function setVolume(v) {
  _masterVol = v / 100;
  _muted = false;
  document.getElementById('mute-chk').checked = false;
  document.getElementById('vol-label').textContent = v + '%';
  updateVolIcon(v);
  SFX.click();
}

function toggleMute(m) {
  _muted = m;
  updateVolIcon(m ? 0 : document.getElementById('vol-slider').value);
}

function updateVolIcon(v) {
  const w1 = document.getElementById('vol-wave1');
  const w2 = document.getElementById('vol-wave2');
  if (!w1) return;
  if (+v === 0 || _muted) { w1.style.display = 'none'; w2.style.display = 'none'; }
  else if (+v < 50)       { w1.style.display = ''; w2.style.display = 'none'; }
  else                    { w1.style.display = ''; w2.style.display = ''; }
}

function toggleVolPanel() {
  SFX.click();
  const p = document.getElementById('vol-panel');
  p.style.display = p.style.display === 'none' ? 'block' : 'none';
}

// Close vol panel on outside click
document.addEventListener('click', (e) => {
  const panel = document.getElementById('vol-panel');
  const btn = document.getElementById('tray-vol-btn');
  if (panel && btn && !panel.contains(e.target) && !btn.contains(e.target)) {
    panel.style.display = 'none';
  }
});

// ══════════════════════════════════════════
// BATTERY SIMULATION
// ══════════════════════════════════════════
(function() {
  let pct = 78 + Math.floor(Math.random() * 20);
  let dir = -1;
  function updateBat() {
    pct = Math.max(15, Math.min(100, pct + dir * (Math.random() > 0.7 ? 1 : 0)));
    const fill = document.getElementById('bat-fill');
    const tray = document.getElementById('tray-battery');
    if (!fill) return;
    fill.setAttribute('width', (14 * pct / 100).toFixed(1));
    fill.setAttribute('fill', pct < 20 ? '#cc0000' : '#000');
    if (tray) tray.title = `Battery: ${pct}%`;
  }
  updateBat();
  setInterval(updateBat, 30000);
})();

// ══════════════════════════════════════════
// TASKBAR WINDOW INDICATOR
// ══════════════════════════════════════════
const TB_WINDOWS = [
  { id: 'win-about',           label: '🖥 About',    icon: '' },
  { id: 'win-projects',        label: '📁 Projects', icon: '' },
  { id: 'win-resume',          label: '📄 Résumé',   icon: '' },
  { id: 'win-safari',          label: '🧭 Safari',   icon: '' },
  { id: 'win-terminal',        label: '⬛ Terminal',  icon: '' },
  { id: 'win-calc',            label: '🖩 Calc',     icon: '' },
  { id: 'win-snake',           label: '🐍 Snake',    icon: '' },
  { id: 'win-bomb',            label: '💣 Mines',    icon: '' },
  { id: 'win-about-portfolio', label: '🖥 Portfolio', icon: '' },
];

function refreshTaskbarLeft() {
  const bar = document.getElementById('taskbar-left');
  if (!bar) return;
  bar.innerHTML = '';
  TB_WINDOWS.forEach(w => {
    const el = document.getElementById(w.id);
    if (!el || el.style.display === 'none') return;
    const btn = document.createElement('button');
    btn.className = 'taskbar-win-btn' + (el.classList.contains('active-window') ? ' tb-active' : '');
    btn.textContent = w.label;
    btn.title = w.label;
    btn.onclick = () => {
      SFX.click();
      if (el.style.display === 'none') { openWin(w.id); }
      else if (el.classList.contains('active-window')) { minimizeWin(w.id); }
      else { bringToFront(w.id); }
      refreshTaskbarLeft();
    };
    bar.appendChild(btn);
  });
}

// ══════════════════════════════════════════
// HOOK SOUNDS INTO EXISTING FUNCTIONS
// ══════════════════════════════════════════
const _origOpenWin = openWin;
openWin = function(id) {
  SFX.open();
  _origOpenWin(id);
  setTimeout(refreshTaskbarLeft, 50);
};

const _origCloseWin = closeWin;
closeWin = function(id) {
  SFX.close();
  _origCloseWin(id);
  setTimeout(refreshTaskbarLeft, 50);
};

const _origMinimizeWin = minimizeWin;
minimizeWin = function(id) {
  SFX.close();
  _origMinimizeWin(id);
  setTimeout(refreshTaskbarLeft, 50);
};

const _origBringToFront = bringToFront;
bringToFront = function(id) {
  _origBringToFront(id);
  setTimeout(refreshTaskbarLeft, 50);
};

// Add click sfx to all static buttons on desktop
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.matches('.task-btn, .toolbar-btn, .about-link, .dialog-btn, .calc-btn, .win-btn, .tray-btn, .taskbar-win-btn')) {
    SFX.click();
  }
});

// ══════════════════════════════════════════
// CLOSE RICKROLL
// ══════════════════════════════════════════
function closeRickroll() {
  SFX.close();
  // Stop video
  const player = document.getElementById('rr-player');
  if (player) {
    const vid = player.querySelector('video');
    if (vid) { vid.pause(); vid.src = ''; }
    player.style.display = 'none';
    player.innerHTML = '';
  }
  const loader = document.getElementById('rr-loader');
  if (loader) { loader.style.display = 'flex'; loader.style.opacity = '1'; }
  // Navigate back to home
  safariNavigate('home');
}


document.getElementById('desktop').addEventListener('click', (e) => {
  if (!e.target.closest('.desk-icon') && !e.target.closest('.window') && !e.target.closest('#sticky')) {
    document.querySelectorAll('.desk-icon').forEach(i => i.classList.remove('selected'));
  }
});
