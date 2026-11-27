// Authentic illustrations for Powerpuff Girls, Capybara, Demon Slayer, Anya, Gojo, and Ai Hoshino
import ppgBlossomSvg from '../assets/ppg_blossom.svg?raw';
import ppgTrioSvg from '../assets/ppg_trio.svg?raw';
import ppgBubblesClappingSvg from '../assets/ppg_bubbles_clapping.svg?raw';
import ppgButtercupCrossedSvg from '../assets/ppg_buttercup_crossed.svg?raw';
import ppgStackedTotemSvg from '../assets/ppg_stacked_totem.svg?raw';
import ppgGirlsPileSvg from '../assets/ppg_girls_pile.svg?raw';
import ppgFightLikeAGirlSvg from '../assets/ppg_fight_like_a_girl.svg?raw';
import ppgPuffPowerSvg from '../assets/ppg_puff_power.svg?raw';
import rippleHeartPinkSvg from '../assets/ripple_heart_pink.svg?raw';
import rippleHeartGreenSvg from '../assets/ripple_heart_green.svg?raw';
import rippleHeartBlueSvg from '../assets/ripple_heart_blue.svg?raw';
import comicBoomSvg from '../assets/comic_boom.svg?raw';
import comicZapSvg from '../assets/comic_zap.svg?raw';
import comicOmgSvg from '../assets/comic_omg.svg?raw';

export const ANIME_ART = {
  // ================= POWERPUFF GIRLS =================
  blossom: ppgBlossomSvg,
  bubbles: ppgBubblesClappingSvg,
  buttercup: ppgButtercupCrossedSvg,
  ppgTrio: ppgTrioSvg,
  ppgStackedTotem: ppgStackedTotemSvg,
  ppgGirlsPile: ppgGirlsPileSvg,
  ppgFightLikeAGirl: ppgFightLikeAGirlSvg,
  ppgPuffPower: ppgPuffPowerSvg,
  rippleHeartPink: rippleHeartPinkSvg,
  rippleHeartGreen: rippleHeartGreenSvg,
  rippleHeartBlue: rippleHeartBlueSvg,
  comicBoom: comicBoomSvg,
  comicZap: comicZapSvg,
  comicOmg: comicOmgSvg,

  // ================= CAPYBARA =================
  capybaraOnsen: `<svg viewBox="0 0 130 110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Wooden Onsen Tub -->
    <rect x="15" y="60" width="100" height="42" rx="10" fill="#DDB892" stroke="#7F5539" stroke-width="3"/>
    <line x1="15" y1="75" x2="115" y2="75" stroke="#7F5539" stroke-width="2"/>
    <line x1="15" y1="90" x2="115" y2="90" stroke="#7F5539" stroke-width="2"/>
    <!-- Hot water surface -->
    <path d="M20 62Q38 58 56 62Q74 66 92 62Q104 60 110 62V70H20Z" fill="#90E0EF" opacity="0.8"/>
    <!-- Capybara head & body in water -->
    <path d="M36 68C32 44 45 28 65 28C85 28 98 44 94 68Z" fill="#A47148" stroke="#6F4518" stroke-width="3"/>
    <!-- Snout -->
    <ellipse cx="65" cy="48" rx="22" ry="16" fill="#BC8A5F"/>
    <ellipse cx="65" cy="42" rx="6" ry="4" fill="#472D13"/>
    <!-- Slit eyes (super relaxed onsen chill) -->
    <path d="M48 38Q54 34 60 38" stroke="#38230F" stroke-width="3" stroke-linecap="round"/>
    <path d="M70 38Q76 34 82 38" stroke="#38230F" stroke-width="3" stroke-linecap="round"/>
    <!-- Cute capy ears -->
    <ellipse cx="40" cy="30" rx="5" ry="7" fill="#8B5E34" stroke="#6F4518" stroke-width="2"/>
    <ellipse cx="90" cy="30" rx="5" ry="7" fill="#8B5E34" stroke="#6F4518" stroke-width="2"/>
    <!-- Yuzu orange on head -->
    <circle cx="65" cy="18" r="12" fill="#F48C06" stroke="#D00000" stroke-width="2"/>
    <circle cx="61" cy="15" r="2.5" fill="#FAA307"/>
    <path d="M65 6C68 6 72 9 71 12C68 12 65 9 65 6Z" fill="#52B788"/>
    <!-- Floating steam clouds -->
    <path d="M30 35Q26 25 32 18Q38 12 34 4" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
    <path d="M100 35Q104 25 98 18Q92 12 96 4" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
    <!-- Cute pink blush -->
    <ellipse cx="46" cy="48" rx="4" ry="2.5" fill="#FF85A1" opacity="0.7"/>
    <ellipse cx="84" cy="48" rx="4" ry="2.5" fill="#FF85A1" opacity="0.7"/>
  </svg>`,

  // ================= DEMON SLAYER =================
  tanjiroWave: `<svg viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Tanjiro Hanafuda Earring & Water Breathing Wave -->
    <g transform="translate(10, 10)">
      <rect x="0" y="0" width="30" height="55" rx="3" fill="#FFFFFF" stroke="#111827" stroke-width="2.5"/>
      <circle cx="15" cy="20" r="10" fill="#E63946"/>
      <line x1="15" y1="5" x2="15" y2="10" stroke="#000000" stroke-width="1.5"/>
      <line x1="5" y1="15" x2="10" y2="17" stroke="#000000" stroke-width="1.5"/>
      <line x1="25" y1="15" x2="20" y2="17" stroke="#000000" stroke-width="1.5"/>
      <line x1="6" y1="28" x2="11" y2="24" stroke="#000000" stroke-width="1.5"/>
      <line x1="24" y1="28" x2="19" y2="24" stroke="#000000" stroke-width="1.5"/>
      <rect x="0" y="38" width="30" height="17" fill="#2B2D42"/>
    </g>
    <!-- Water Breathing Dragon Wave swirls -->
    <path d="M50 75C65 50 85 45 100 60C115 75 130 55 138 30C130 38 120 40 110 32C95 20 80 40 68 52C58 60 52 68 50 75Z" fill="#0096C7" stroke="#CAF0F8" stroke-width="3"/>
    <path d="M60 82C75 60 92 58 108 70C122 80 134 68 138 48C132 55 125 58 116 52C102 42 90 56 80 66Z" fill="#48CAE4"/>
    <circle cx="100" cy="30" r="4" fill="#CAF0F8"/>
    <circle cx="120" cy="25" r="3" fill="#FFFFFF"/>
    <circle cx="132" cy="40" r="2.5" fill="#FFFFFF"/>
    <!-- Kanji "滅" (Metsu - Slay) badge -->
    <rect x="10" y="70" width="30" height="22" rx="4" fill="#132A13" stroke="#2EC4B6" stroke-width="1.5"/>
    <text x="25" y="86" font-family="serif" font-weight="900" font-size="14" fill="#FFFFFF" text-anchor="middle">滅</text>
  </svg>`,

  nezukoBamboo: `<svg viewBox="0 0 130 90" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Bamboo Muzzle -->
    <g transform="translate(15, 30)">
      <rect x="18" y="0" width="64" height="26" rx="8" fill="#55A630" stroke="#2B9348" stroke-width="3"/>
      <line x1="38" y1="0" x2="38" y2="26" stroke="#007200" stroke-width="3"/>
      <line x1="62" y1="0" x2="62" y2="26" stroke="#007200" stroke-width="3"/>
      <!-- Red ribbon ties & bows -->
      <path d="M18 13C10 13 0 8 0 8M82 13C90 13 100 8 100 8" stroke="#D90429" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="18" cy="13" rx="4" ry="7" fill="#D90429"/>
      <ellipse cx="82" cy="13" rx="4" ry="7" fill="#D90429"/>
    </g>
    <!-- Sakura blossom swirl -->
    <g transform="translate(90, 8)">
      <ellipse cx="15" cy="5" rx="5" ry="8" fill="#FFCAD4" stroke="#FF758F" stroke-width="1"/>
      <ellipse cx="15" cy="25" rx="5" ry="8" fill="#FFCAD4" stroke="#FF758F" stroke-width="1"/>
      <ellipse cx="5" cy="15" rx="8" ry="5" fill="#FFCAD4" stroke="#FF758F" stroke-width="1"/>
      <ellipse cx="25" cy="15" rx="8" ry="5" fill="#FFCAD4" stroke="#FF758F" stroke-width="1"/>
      <circle cx="15" cy="15" r="4" fill="#FF4D6D"/>
    </g>
    <!-- Cute pink demon horn ribbon -->
    <path d="M30 18C28 8 36 2 44 8C38 12 34 16 30 18Z" fill="#E63946"/>
  </svg>`,

  // ================= SPY X FAMILY (ANYA FORGER) =================
  anyaForger: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Anya's signature pink hair & conical hair ornaments (chimera horns) -->
    <!-- Black horns with gold tips -->
    <path d="M22 36L12 18L32 28Z" fill="#111827" stroke="#D4AF37" stroke-width="2"/>
    <path d="M98 36L108 18L88 28Z" fill="#111827" stroke="#D4AF37" stroke-width="2"/>
    <polygon points="12,18 16,22 18,19" fill="#FFD166"/>
    <polygon points="108,18 104,22 102,19" fill="#FFD166"/>
    <!-- Pink Hair Back -->
    <ellipse cx="60" cy="56" rx="40" ry="34" fill="#FFCAD4" stroke="#E63946" stroke-width="2.5"/>
    <path d="M20 60C14 75 16 92 24 104C28 92 28 75 28 65Z" fill="#FFCAD4" stroke="#E63946" stroke-width="2"/>
    <path d="M100 60C106 75 104 92 96 104C92 92 92 75 92 65Z" fill="#FFCAD4" stroke="#E63946" stroke-width="2"/>
    <!-- Head -->
    <ellipse cx="60" cy="58" rx="32" ry="26" fill="#FFF0ED" stroke="#000000" stroke-width="2.5"/>
    <!-- Bangs -->
    <path d="M28 50C38 40 48 40 54 48C58 40 66 40 72 46C78 40 86 40 92 50C86 36 68 34 60 34C48 34 34 38 28 50Z" fill="#FFCAD4" stroke="#E63946" stroke-width="2"/>
    <!-- Anya's iconic "HEH" Smug Eyes / Waku Waku Green Eyes -->
    <ellipse cx="44" cy="58" rx="10" ry="8" fill="#52B788" stroke="#1B4332" stroke-width="2"/>
    <ellipse cx="76" cy="58" rx="10" ry="8" fill="#52B788" stroke="#1B4332" stroke-width="2"/>
    <circle cx="44" cy="58" r="5" fill="#1B4332"/>
    <circle cx="76" cy="58" r="5" fill="#1B4332"/>
    <circle cx="46" cy="56" r="2.5" fill="#FFFFFF"/>
    <circle cx="78" cy="56" r="2.5" fill="#FFFFFF"/>
    <!-- Smug curved mouth (iconic "Heh") -->
    <path d="M52 70Q60 76 68 68" stroke="#000000" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Blush -->
    <ellipse cx="36" cy="64" rx="4" ry="2.5" fill="#FF758F" opacity="0.6"/>
    <ellipse cx="84" cy="64" rx="4" ry="2.5" fill="#FF758F" opacity="0.6"/>
    <!-- Eden Academy uniform collar & gold ribbon -->
    <path d="M40 84L36 108H84L80 84Z" fill="#111827" stroke="#000000" stroke-width="2"/>
    <polygon points="56,84 64,84 60,94" fill="#D4AF37"/>
    <ellipse cx="60" cy="85" rx="3" ry="3" fill="#E63946"/>
  </svg>`,

  // ================= JUJUTSU KAISEN (GOJO SATORU) =================
  gojoSatoru: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Spiky White Hair -->
    <path d="M24 50C16 35 24 16 36 14C44 2 56 6 64 2C74 8 84 10 90 18C104 22 108 38 98 52C106 44 98 30 88 32C84 20 72 20 62 24C52 18 42 22 36 28C26 32 20 42 24 50Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
    <!-- Head -->
    <ellipse cx="60" cy="60" rx="30" ry="28" fill="#FFF5EE" stroke="#000000" stroke-width="2.5"/>
    <!-- Hair fringe overlapping face -->
    <path d="M34 46L40 34L48 44L56 32L64 42L74 34L82 46" stroke="#94A3B8" stroke-width="2" fill="none"/>
    <!-- Gojo's Signature Black Blindfold -->
    <rect x="30" y="48" width="60" height="22" rx="6" fill="#0B090A" stroke="#00B4D8" stroke-width="2"/>
    <!-- Glowing Six Eyes Infinity Blue Glint peering through -->
    <ellipse cx="44" cy="59" rx="7" ry="5" fill="#00B4D8"/>
    <ellipse cx="76" cy="59" rx="7" ry="5" fill="#00B4D8"/>
    <circle cx="44" cy="59" r="2.5" fill="#FFFFFF"/>
    <circle cx="76" cy="59" r="2.5" fill="#FFFFFF"/>
    <path d="M40 55L48 51" stroke="#90E0EF" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M72 55L80 51" stroke="#90E0EF" stroke-width="1.5" stroke-linecap="round"/>
    <!-- Confident Gojo smirk -->
    <path d="M54 78Q62 82 70 76" stroke="#000000" stroke-width="2.5" stroke-linecap="round"/>
    <!-- High dark collar jujutsu uniform -->
    <path d="M36 86L30 110H90L84 86Z" fill="#0F172A" stroke="#1E293B" stroke-width="2.5"/>
    <path d="M46 86V96H74V86" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
  </svg>`,

  // ================= OSHI NO KO (AI HOSHINO) =================
  aiHoshino: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Purple-Magenta Idol Hair -->
    <path d="M22 60C14 36 28 18 60 18C92 18 106 36 98 60C108 72 108 94 98 108C94 95 94 76 92 68C84 40 36 40 28 68C26 76 26 95 22 108C12 94 12 72 22 60Z" fill="#7209B7" stroke="#480CA8" stroke-width="2"/>
    <!-- Head -->
    <ellipse cx="60" cy="58" rx="32" ry="26" fill="#FFF0F5" stroke="#000000" stroke-width="2.5"/>
    <!-- Side hair & bangs -->
    <path d="M30 48C42 36 78 36 90 48C80 38 68 34 60 34C52 34 40 38 30 48Z" fill="#B5179E"/>
    <!-- Rabbit Hairpin on left -->
    <g transform="translate(24, 28)">
      <ellipse cx="8" cy="8" rx="6" ry="6" fill="#FFFFFF" stroke="#F72585" stroke-width="1.5"/>
      <ellipse cx="5" cy="0" rx="2" ry="5" fill="#FFFFFF" stroke="#F72585" stroke-width="1.5"/>
      <ellipse cx="11" cy="0" rx="2" ry="5" fill="#FFFFFF" stroke="#F72585" stroke-width="1.5"/>
      <circle cx="6" cy="8" r="1" fill="#F72585"/>
      <circle cx="10" cy="8" r="1" fill="#F72585"/>
    </g>
    <!-- AI HOSHINO SIGNATURE SIX-POINTED STARBURST EYES -->
    <g transform="translate(44, 58)">
      <circle cx="0" cy="0" r="11" fill="#7209B7" stroke="#F72585" stroke-width="1.5"/>
      <!-- Star inside eye -->
      <polygon points="0,-9 2,-2 8,0 2,2 0,9 -2,2 -8,0 -2,-2" fill="#FFFFFF"/>
      <polygon points="0,-6 1,-1 5,0 1,1 0,6 -1,1 -5,0 -1,-1" fill="#F72585"/>
    </g>
    <g transform="translate(76, 58)">
      <circle cx="0" cy="0" r="11" fill="#7209B7" stroke="#F72585" stroke-width="1.5"/>
      <!-- Star inside eye -->
      <polygon points="0,-9 2,-2 8,0 2,2 0,9 -2,2 -8,0 -2,-2" fill="#FFFFFF"/>
      <polygon points="0,-6 1,-1 5,0 1,1 0,6 -1,1 -5,0 -1,-1" fill="#F72585"/>
    </g>
    <!-- Radiant Idol Smile -->
    <path d="M52 70Q60 78 68 70" stroke="#000000" stroke-width="2.5" fill="#F72585"/>
    <!-- Idol Stage Costume with Ribbons -->
    <path d="M38 84L34 108H86L82 84Z" fill="#F72585" stroke="#7209B7" stroke-width="2"/>
    <ellipse cx="60" cy="88" rx="8" ry="5" fill="#4CC9F0"/>
  </svg>`
};
