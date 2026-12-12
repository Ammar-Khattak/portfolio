import { Component } from '@angular/core';

/**
 * Decorative animated cartoon of the site owner (pure inline SVG + CSS, no assets or libraries).
 * Waves, blinks, bobs, taps on a laptop and floats code symbols.
 * Respects prefers-reduced-motion. Hidden from assistive tech.
 */
@Component({
  selector: 'app-dev-mascot',
  standalone: true,
  template: `
    <div class="mascot" aria-hidden="true">
      <div class="bubble">
        <span class="msg msg-1">Hello!</span>
        <span class="msg msg-2">Open to remote roles</span>
      </div>

      <svg viewBox="0 0 220 210" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <defs>
          <linearGradient id="mascotBlazer" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#7a726b"/>
            <stop offset="1" stop-color="#554e49"/>
          </linearGradient>
          <linearGradient id="mascotLaptop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#475569"/>
            <stop offset="1" stop-color="#1e293b"/>
          </linearGradient>
        </defs>

        <!-- floating code symbols -->
        <g class="sym sym-a"><text x="168" y="44" font-size="15" font-family="monospace" font-weight="700" fill="#38bdf8">&lt;/&gt;</text></g>
        <g class="sym sym-b"><text x="22" y="62" font-size="16" font-family="monospace" font-weight="700" fill="#6366f1">{{ '{' }} {{ '}' }}</text></g>
        <g class="sym sym-c"><text x="14" y="128" font-size="13" font-family="monospace" font-weight="700" fill="#22c55e">C#</text></g>

        <ellipse cx="110" cy="198" rx="62" ry="7" fill="#0f172a" opacity="0.18"/>

        <g class="bob">
          <!-- body: grey blazer over blue shirt -->
          <path d="M56 150 Q56 112 110 108 Q164 112 164 150 L164 186 L56 186 Z" fill="url(#mascotBlazer)"/>
          <path d="M94 110 L110 146 L126 110 Z" fill="#4f6fa3"/>
          <path d="M94 110 L106 150 M126 110 L114 150" fill="none" stroke="#3f3a36" stroke-width="3" stroke-linecap="round"/>

          <!-- waving arm (viewer's right) -->
          <g class="wave">
            <line x1="156" y1="128" x2="184" y2="92" stroke="url(#mascotBlazer)" stroke-width="16" stroke-linecap="round"/>
            <circle cx="186" cy="88" r="10" fill="#e6b88e"/>
          </g>

          <!-- head -->
          <g class="head">
            <rect x="100" y="94" width="20" height="20" rx="8" fill="#d9a97e"/>
            <ellipse cx="78" cy="74" rx="5" ry="8" fill="#dcae84"/>
            <ellipse cx="142" cy="74" rx="5" ry="8" fill="#dcae84"/>
            <ellipse cx="110" cy="72" rx="31" ry="35" fill="#e9bf96"/>

            <!-- hair: short sides, swept-back top, visible forehead -->
            <path d="M80 68 Q75 48 85 38 Q93 27 108 25 Q124 21 137 30 Q148 38 145 54 Q145 62 142 68 L140 60 Q137 51 129 47 Q119 43 108 45 Q97 47 91 55 Q87 60 85 68 Z" fill="#1d2127"/>
            <path d="M93 49 Q100 37 113 31" fill="none" stroke="#3b4452" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M104 46 Q113 36 127 32" fill="none" stroke="#3b4452" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M118 46 Q128 38 139 38" fill="none" stroke="#3b4452" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M86 44 Q88 38 94 33" fill="none" stroke="#8b93a1" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
            <path d="M138 34 Q143 40 143 48" fill="none" stroke="#8b93a1" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>

            <!-- eyebrows -->
            <path d="M88 60 Q97 55 106 59" fill="none" stroke="#1d2127" stroke-width="4" stroke-linecap="round"/>
            <path d="M114 59 Q123 55 132 60" fill="none" stroke="#1d2127" stroke-width="4" stroke-linecap="round"/>

            <!-- eyes -->
            <ellipse class="eye eye-l" cx="98" cy="70" rx="3.4" ry="4.4" fill="#1d2127"/>
            <ellipse class="eye eye-r" cx="122" cy="70" rx="3.4" ry="4.4" fill="#1d2127"/>
            <circle cx="99.2" cy="68.6" r="1.1" fill="#ffffff"/>
            <circle cx="123.2" cy="68.6" r="1.1" fill="#ffffff"/>

            <!-- nose + cheeks -->
            <path d="M110 74 Q114 82 108 84" fill="none" stroke="#c4906a" stroke-width="2" stroke-linecap="round"/>
            <circle cx="90" cy="82" r="4.5" fill="#f0a39a" opacity="0.4"/>
            <circle cx="130" cy="82" r="4.5" fill="#f0a39a" opacity="0.4"/>

            <!-- full trimmed beard -->
            <path d="M79 76 Q79 113 110 118 Q141 113 141 76 Q136 92 123 93 Q110 88 97 93 Q84 92 79 76 Z" fill="#1d2127"/>
            <path d="M88 104 Q94 110 100 111" fill="none" stroke="#6b7280" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
            <!-- moustache -->
            <path d="M94 92 Q110 84 126 92 Q118 96 110 94 Q102 96 94 92 Z" fill="#1d2127"/>
            <!-- smile -->
            <path d="M101 99 Q110 108 119 99 Q110 102 101 99 Z" fill="#ffffff"/>
            <path d="M100 98 Q110 107 120 98" fill="none" stroke="#e89a8f" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- laptop (back view) -->
          <rect x="54" y="144" width="112" height="42" rx="7" fill="url(#mascotLaptop)"/>
          <text class="logo" x="110" y="171" text-anchor="middle" font-size="16" font-family="monospace" font-weight="700" fill="#38bdf8">&lt;/&gt;</text>
          <rect x="46" y="186" width="128" height="6" rx="3" fill="#64748b"/>

          <!-- left hand tapping -->
          <g class="tap">
            <line x1="64" y1="128" x2="80" y2="150" stroke="url(#mascotBlazer)" stroke-width="16" stroke-linecap="round"/>
            <circle cx="82" cy="148" r="9" fill="#e6b88e"/>
          </g>
        </g>
      </svg>
    </div>
  `,
  styles: [`
    :host {
      position: absolute;
      left: -96px;
      top: -40px;
      width: 160px;
      z-index: 3;
      pointer-events: none;
      display: block;
    }
    .mascot { position: relative; }
    svg { width: 100%; height: auto; display: block; overflow: visible; }

    .bubble {
      position: absolute;
      left: 100%;
      top: -6px;
      margin-left: -26px;
      padding: 7px 14px;
      display: grid;
      place-items: center;
      white-space: nowrap;
      font-size: 0.74rem;
      font-weight: 600;
      color: var(--text-primary);
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: 14px 14px 14px 4px;
      box-shadow: 0 6px 18px rgba(15, 23, 42, 0.12);
      transform: translateY(-14px);
    }
    .msg { grid-area: 1 / 1; opacity: 0; text-align: center; }
    .msg-1 { animation: msgA 9s infinite; }
    .msg-2 { animation: msgB 9s infinite; }
    @keyframes msgA { 0%, 4% { opacity: 0; } 10%, 40% { opacity: 1; } 46%, 100% { opacity: 0; } }
    @keyframes msgB { 0%, 50% { opacity: 0; } 56%, 92% { opacity: 1; } 98%, 100% { opacity: 0; } }

    .bob { animation: bob 3.2s ease-in-out infinite alternate; }
    @keyframes bob { from { transform: translateY(0); } to { transform: translateY(-4px); } }

    .wave { transform-box: view-box; transform-origin: 156px 128px; animation: wave 1.6s ease-in-out infinite; }
    @keyframes wave { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-16deg); } 50% { transform: rotate(6deg); } 75% { transform: rotate(-14deg); } }

    .head { transform-box: view-box; transform-origin: 110px 108px; animation: tilt 4s ease-in-out infinite alternate; }
    @keyframes tilt { from { transform: rotate(-2deg); } to { transform: rotate(2deg); } }

    .eye { transform-box: view-box; animation: blink 4.5s infinite; }
    .eye-l { transform-origin: 98px 70px; }
    .eye-r { transform-origin: 122px 70px; }
    @keyframes blink { 0%, 93%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }

    .tap { animation: tap 0.5s ease-in-out infinite alternate; }
    @keyframes tap { from { transform: translateY(0); } to { transform: translateY(3px); } }

    .logo { animation: glow 2.4s ease-in-out infinite alternate; }
    @keyframes glow { from { opacity: 0.55; } to { opacity: 1; } }

    .sym { opacity: 0; animation: floatSym 5s ease-in-out infinite; }
    .sym-b { animation-delay: 1.6s; }
    .sym-c { animation-delay: 3.2s; }
    @keyframes floatSym { 0% { opacity: 0; transform: translateY(8px); } 25%, 65% { opacity: 0.9; } 100% { opacity: 0; transform: translateY(-10px); } }

    @media (max-width: 1100px) {
      :host { left: -60px; }
    }
    @media (max-width: 640px) {
      :host { left: -14px; top: -58px; width: 100px; }
      .bubble { display: none; }
    }
    @media (prefers-reduced-motion: reduce) {
      * { animation: none !important; }
      .sym { opacity: 0.8; }
      .msg-1 { opacity: 1; }
    }
  `]
})
export class DevMascotComponent {}
