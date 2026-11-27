// Curated cute SVG stickers for Powerpuff Girls, Capybara, Demon Slayer, and Trending Anime
import { ANIME_ART } from './animeArt';

export const STICKER_CATEGORIES = [
  { id: 'all', label: 'All Stickers' },
  { id: 'ppg', label: 'Powerpuff Girls' },
  { id: 'capybara', label: 'Capybara' },
  { id: 'demonslayer', label: 'Demon Slayer' },
  { id: 'anime', label: 'Anime & Anya' },
  { id: 'kawaii', label: 'Cute & Sparkles' }
];

export const STICKERS = [
  // --- POWERPUFF GIRLS ---
  {
    id: 'ppg-trio-stk',
    category: 'ppg',
    name: 'PPG All Girls Trio',
    svg: ANIME_ART.ppgTrio
  },
  {
    id: 'ppg-stacked-totem-stk',
    category: 'ppg',
    name: 'PPG Stacked Totem',
    svg: ANIME_ART.ppgStackedTotem
  },
  {
    id: 'ppg-girls-pile-stk',
    category: 'ppg',
    name: 'PPG Hugging Pile',
    svg: ANIME_ART.ppgGirlsPile
  },
  {
    id: 'ppg-fight-like-a-girl-stk',
    category: 'ppg',
    name: 'Fight Like A Girl',
    svg: ANIME_ART.ppgFightLikeAGirl
  },
  {
    id: 'ppg-puff-power-stk',
    category: 'ppg',
    name: 'Puff Power Heart',
    svg: ANIME_ART.ppgPuffPower
  },
  {
    id: 'bubbles-clapping-stk',
    category: 'ppg',
    name: 'Bubbles Clapping',
    svg: ANIME_ART.bubbles
  },
  {
    id: 'buttercup-crossed-stk',
    category: 'ppg',
    name: 'Buttercup Sassy',
    svg: ANIME_ART.buttercup
  },
  {
    id: 'blossom-flying-stk',
    category: 'ppg',
    name: 'Blossom Bow',
    svg: ANIME_ART.blossom
  },
  {
    id: 'ripple-heart-pink-stk',
    category: 'ppg',
    name: 'Ripple Heart Pink',
    svg: ANIME_ART.rippleHeartPink
  },
  {
    id: 'ripple-heart-blue-stk',
    category: 'ppg',
    name: 'Ripple Heart Blue',
    svg: ANIME_ART.rippleHeartBlue
  },
  {
    id: 'ripple-heart-green-stk',
    category: 'ppg',
    name: 'Ripple Heart Green',
    svg: ANIME_ART.rippleHeartGreen
  },
  {
    id: 'comic-boom-stk',
    category: 'ppg',
    name: 'Comic BOOM!!',
    svg: ANIME_ART.comicBoom
  },
  {
    id: 'comic-zap-stk',
    category: 'ppg',
    name: 'Comic ZAP!',
    svg: ANIME_ART.comicZap
  },
  {
    id: 'comic-omg-stk',
    category: 'ppg',
    name: 'Comic OMG!!',
    svg: ANIME_ART.comicOmg
  },
  {
    id: 'ppg-heart-tunnel',
    category: 'ppg',
    name: 'PPG Heart Tunnel',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 88C50 88 12 62 12 36C12 20 25 12 37 12C44 12 48 16 50 20C52 16 56 12 63 12C75 12 88 20 88 36C88 62 50 88 50 88Z" fill="#FF4D6D" stroke="#FFFFFF" stroke-width="4"/>
      <path d="M50 76C50 76 22 55 22 36C22 25 30 19 38 19C43 19 47 22 50 25C53 22 57 19 62 19C70 19 78 25 78 36C78 55 50 76 50 76Z" fill="#FFA5AB"/>
      <path d="M50 64C50 64 30 48 30 36C30 28 35 24 40 24C44 24 47 27 50 30C53 27 56 24 60 24C65 24 70 28 70 36C70 48 50 64 50 64Z" fill="#FFFFFF"/>
      <circle cx="50" cy="40" r="4" fill="#FF4D6D"/>
    </svg>`
  },
  {
    id: 'blossom-bow',
    category: 'ppg',
    name: 'Blossom Big Bow',
    svg: `<svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="28" cy="40" rx="22" ry="26" fill="#E63946" stroke="#9B2226" stroke-width="3"/>
      <ellipse cx="72" cy="40" rx="22" ry="26" fill="#E63946" stroke="#9B2226" stroke-width="3"/>
      <ellipse cx="28" cy="40" rx="10" ry="12" fill="#FF758F"/>
      <ellipse cx="72" cy="40" rx="10" ry="12" fill="#FF758F"/>
      <circle cx="50" cy="40" r="14" fill="#D90429" stroke="#9B2226" stroke-width="3"/>
      <circle cx="47" cy="37" r="4" fill="#FFA5AB"/>
    </svg>`
  },
  {
    id: 'bubbles-octi',
    category: 'ppg',
    name: 'Bubbles Octi Plush',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="42" rx="34" ry="30" fill="#9D4EDD" stroke="#5A189A" stroke-width="3"/>
      <circle cx="38" cy="38" r="6" fill="#10002B"/>
      <circle cx="62" cy="38" r="6" fill="#10002B"/>
      <circle cx="40" cy="36" r="2" fill="#FFFFFF"/>
      <circle cx="64" cy="36" r="2" fill="#FFFFFF"/>
      <ellipse cx="50" cy="48" rx="4" ry="2" fill="#E0AAFF"/>
      <!-- tentacles -->
      <path d="M22 66C20 78 28 85 34 78C38 74 38 68 38 68" fill="#9D4EDD" stroke="#5A189A" stroke-width="3"/>
      <path d="M38 68C38 82 46 88 52 80C56 75 54 68 54 68" fill="#9D4EDD" stroke="#5A189A" stroke-width="3"/>
      <path d="M54 68C56 82 66 86 70 78C74 72 70 66 70 66" fill="#9D4EDD" stroke="#5A189A" stroke-width="3"/>
      <path d="M70 66C76 76 84 76 82 68C80 62 76 60 76 60" fill="#9D4EDD" stroke="#5A189A" stroke-width="3"/>
    </svg>`
  },
  {
    id: 'buttercup-star',
    category: 'ppg',
    name: 'Buttercup Power Star',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,5 64,36 98,38 72,61 80,95 50,76 20,95 28,61 2,38 36,36" fill="#52B788" stroke="#1B4332" stroke-width="4"/>
      <polygon points="50,22 59,42 81,43 64,57 69,79 50,67 31,79 36,57 19,43 41,42" fill="#B7E4C7"/>
      <circle cx="44" cy="48" r="3" fill="#1B4332"/>
      <circle cx="56" cy="48" r="3" fill="#1B4332"/>
    </svg>`
  },

  // --- CAPYBARA ---
  {
    id: 'capy-orange',
    category: 'capybara',
    name: 'Capybara with Yuzu Orange',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Capybara head -->
      <path d="M22 60C20 45 32 30 52 30C72 30 84 45 84 62C84 78 72 88 52 88C32 88 24 75 22 60Z" fill="#A47148" stroke="#6F4518" stroke-width="3"/>
      <!-- Snout -->
      <path d="M30 65C30 54 40 48 52 48C64 48 74 54 74 65C74 76 64 82 52 82C40 82 30 76 30 65Z" fill="#B78659"/>
      <!-- Nose & mouth -->
      <ellipse cx="52" cy="62" rx="7" ry="5" fill="#472D13"/>
      <path d="M52 67V72M48 72H56" stroke="#472D13" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Eyes (chill closed slits) -->
      <path d="M36 50Q41 46 46 50" stroke="#38230F" stroke-width="3" stroke-linecap="round"/>
      <path d="M58 50Q63 46 68 50" stroke="#38230F" stroke-width="3" stroke-linecap="round"/>
      <!-- Cute ears -->
      <ellipse cx="25" cy="38" rx="6" ry="8" fill="#8B5E34" stroke="#6F4518" stroke-width="2.5"/>
      <ellipse cx="79" cy="38" rx="6" ry="8" fill="#8B5E34" stroke="#6F4518" stroke-width="2.5"/>
      <!-- Yuzu orange on head -->
      <circle cx="52" cy="18" r="14" fill="#F48C06" stroke="#D00000" stroke-width="2.5"/>
      <circle cx="48" cy="14" r="3" fill="#FAA307"/>
      <!-- Tiny green leaf -->
      <path d="M52 4C56 4 60 7 60 10C56 12 52 8 52 4Z" fill="#52B788"/>
      <!-- Blush -->
      <ellipse cx="33" cy="62" rx="4" ry="2.5" fill="#F4A261" opacity="0.6"/>
      <ellipse cx="71" cy="62" rx="4" ry="2.5" fill="#F4A261" opacity="0.6"/>
    </svg>`
  },
  {
    id: 'capy-pull-up',
    category: 'capybara',
    name: 'Capybara "OK I PULL UP"',
    svg: `<svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="10" width="92" height="60" rx="16" fill="#FAF0CA" stroke="#BC6C25" stroke-width="3"/>
      <ellipse cx="50" cy="36" rx="28" ry="18" fill="#A47148"/>
      <ellipse cx="38" cy="34" rx="3" ry="2" fill="#281B10"/>
      <ellipse cx="62" cy="34" rx="3" ry="2" fill="#281B10"/>
      <ellipse cx="50" cy="42" rx="8" ry="5" fill="#5E3023"/>
      <text x="50" y="62" font-family="sans-serif" font-weight="900" font-size="10" fill="#7F4F24" text-anchor="middle">OK I PULL UP 😎</text>
    </svg>`
  },
  {
    id: 'capy-duckling',
    category: 'capybara',
    name: 'Capy Baby Duckling',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="48" rx="22" ry="18" fill="#FFD166" stroke="#F48C06" stroke-width="3"/>
      <circle cx="48" cy="30" r="16" fill="#FFD166" stroke="#F48C06" stroke-width="3"/>
      <!-- Beak -->
      <path d="M60 30L72 32L60 36Z" fill="#F77F00"/>
      <!-- Eye -->
      <circle cx="52" cy="28" r="3.5" fill="#1D3557"/>
      <circle cx="53" cy="27" r="1" fill="#FFFFFF"/>
      <ellipse cx="32" cy="48" rx="10" ry="7" fill="#F4A261" opacity="0.7"/>
    </svg>`
  },

  // --- DEMON SLAYER ---
  {
    id: 'nezuko-bamboo',
    category: 'demonslayer',
    name: 'Nezuko Bamboo Muzzle',
    svg: `<svg viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="14" width="64" height="22" rx="6" fill="#70E000" stroke="#38B000" stroke-width="3"/>
      <line x1="38" y1="14" x2="38" y2="36" stroke="#007200" stroke-width="3"/>
      <line x1="62" y1="14" x2="62" y2="36" stroke="#007200" stroke-width="3"/>
      <!-- Red ribbon ties -->
      <path d="M18 25C10 25 2 20 2 20M82 25C90 25 98 20 98 20" stroke="#D90429" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="18" cy="25" rx="3" ry="5" fill="#D90429"/>
      <ellipse cx="82" cy="25" rx="3" ry="5" fill="#D90429"/>
    </svg>`
  },
  {
    id: 'tanjiro-earring',
    category: 'demonslayer',
    name: 'Tanjiro Hanafuda Earring',
    svg: `<svg viewBox="0 0 60 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="10" width="44" height="80" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="3"/>
      <circle cx="30" cy="40" r="16" fill="#E63946"/>
      <circle cx="30" cy="40" r="10" fill="#FFA5AB"/>
      <!-- Sun rays -->
      <line x1="30" y1="15" x2="30" y2="24" stroke="#000000" stroke-width="2"/>
      <line x1="12" y1="30" x2="20" y2="34" stroke="#000000" stroke-width="2"/>
      <line x1="48" y1="30" x2="40" y2="34" stroke="#000000" stroke-width="2"/>
      <line x1="16" y1="52" x2="22" y2="46" stroke="#000000" stroke-width="2"/>
      <line x1="44" y1="52" x2="38" y2="46" stroke="#000000" stroke-width="2"/>
      <rect x="8" y="70" width="44" height="20" fill="#2B2D42"/>
    </svg>`
  },
  {
    id: 'sakura-blossom',
    category: 'demonslayer',
    name: 'Cherry Blossom Sakura',
    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="24" rx="14" ry="20" fill="#FFCAD4" stroke="#FF758F" stroke-width="2"/>
      <ellipse cx="50" cy="76" rx="14" ry="20" fill="#FFCAD4" stroke="#FF758F" stroke-width="2"/>
      <ellipse cx="24" cy="50" rx="20" ry="14" fill="#FFCAD4" stroke="#FF758F" stroke-width="2"/>
      <ellipse cx="76" cy="50" rx="20" ry="14" fill="#FFCAD4" stroke="#FF758F" stroke-width="2"/>
      <circle cx="50" cy="50" r="12" fill="#FF4D6D"/>
      <circle cx="50" cy="50" r="5" fill="#FFE5EC"/>
    </svg>`
  },

  // --- TRENDING ANIME ---
  {
    id: 'anya-peanut',
    category: 'anime',
    name: 'Anya Peanut Bag',
    svg: `<svg viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="16" width="56" height="72" rx="10" fill="#FFB703" stroke="#FB8500" stroke-width="3"/>
      <!-- Peanut shape in middle -->
      <path d="M40 32C34 32 30 38 34 44C30 50 34 56 40 56C46 56 50 50 46 44C50 38 46 32 40 32Z" fill="#FFE8D6" stroke="#BC6C25" stroke-width="2"/>
      <text x="40" y="72" font-family="sans-serif" font-weight="900" font-size="9" fill="#9D0208" text-anchor="middle">PEANUT</text>
      <circle cx="24" cy="26" r="4" fill="#FB5607"/>
      <circle cx="56" cy="26" r="4" fill="#FB5607"/>
    </svg>`
  },
  {
    id: 'stella-star',
    category: 'anime',
    name: 'Stella Star Award',
    svg: `<svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="45,4 58,32 88,34 64,54 71,84 45,67 19,84 26,54 2,34 32,32" fill="#FFD166" stroke="#E09F3E" stroke-width="3.5"/>
      <circle cx="45" cy="45" r="12" fill="#FFE3A8" stroke="#D4A373" stroke-width="1.5"/>
      <text x="45" y="49" font-family="serif" font-weight="bold" font-size="11" fill="#7F4F24" text-anchor="middle">★</text>
    </svg>`
  },
  {
    id: 'gojo-glasses',
    category: 'anime',
    name: 'Gojo Dark Sunglasses',
    svg: `<svg viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="28" cy="25" r="18" fill="#0B090A" stroke="#00B4D8" stroke-width="3"/>
      <circle cx="72" cy="25" r="18" fill="#0B090A" stroke="#00B4D8" stroke-width="3"/>
      <line x1="46" y1="24" x2="54" y2="24" stroke="#00B4D8" stroke-width="4"/>
      <!-- Glare -->
      <path d="M20 18L32 14" stroke="#90E0EF" stroke-width="2" stroke-linecap="round"/>
      <path d="M64 18L76 14" stroke="#90E0EF" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'ai-star-eyes',
    category: 'anime',
    name: 'Ai Idol Star Eye',
    svg: `<svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="45" cy="45" r="40" fill="#7209B7" stroke="#F72585" stroke-width="3"/>
      <!-- Star in eye -->
      <polygon points="45,14 53,36 76,45 53,54 45,76 37,54 14,45 37,36" fill="#F72585"/>
      <polygon points="45,26 50,40 64,45 50,50 45,64 40,50 26,45 40,40" fill="#FFFFFF"/>
      <!-- Sparkle highlights -->
      <circle cx="32" cy="28" r="4" fill="#FFFFFF"/>
      <circle cx="58" cy="62" r="3" fill="#FFFFFF"/>
    </svg>`
  },

  // --- KAWAII ACCESSORIES ---
  {
    id: 'cute-cat-ears',
    category: 'kawaii',
    name: 'Pink Cat Ears',
    svg: `<svg viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="12,46 26,8 44,42" fill="#FFA5AB" stroke="#E63946" stroke-width="3"/>
      <polygon points="20,42 28,18 38,40" fill="#FFCCD5"/>
      <polygon points="56,42 74,8 88,46" fill="#FFA5AB" stroke="#E63946" stroke-width="3"/>
      <polygon points="62,40 72,18 80,42" fill="#FFCCD5"/>
    </svg>`
  },
  {
    id: 'cute-blush',
    category: 'kawaii',
    name: 'Kawaii Cheeks Blush',
    svg: `<svg viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="20" rx="14" ry="9" fill="#FF4D6D" opacity="0.6"/>
      <ellipse cx="80" cy="20" rx="14" ry="9" fill="#FF4D6D" opacity="0.6"/>
      <line x1="16" y1="16" x2="14" y2="24" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="22" y1="15" x2="20" y2="23" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="76" y1="16" x2="74" y2="24" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="82" y1="15" x2="80" y2="23" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'speech-waku-waku',
    category: 'kawaii',
    name: 'Waku Waku Bubble',
    svg: `<svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 10C10 5 15 2 24 2H76C85 2 90 5 90 10V40C90 45 85 48 76 48H45L35 58V48H24C15 48 10 45 10 40V10Z" fill="#FFF0F3" stroke="#FF4D6D" stroke-width="2.5"/>
      <text x="50" y="28" font-family="'Fredoka', cursive, sans-serif" font-weight="700" font-size="11" fill="#FF006E" text-anchor="middle">WAKU WAKU! ✨</text>
    </svg>`
  },
  {
    id: 'sparkle-stars',
    category: 'kawaii',
    name: 'Glitter Sparkles',
    svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,4 47,28 71,35 47,42 40,66 33,42 9,35 33,28" fill="#FFD166" stroke="#F48C06" stroke-width="1.5"/>
      <polygon points="62,48 65,58 75,61 65,64 62,74 59,64 49,61 59,58" fill="#FFB703"/>
      <circle cx="20" cy="18" r="3" fill="#FFD166"/>
      <circle cx="68" cy="20" r="2.5" fill="#FFE3A8"/>
    </svg>`
  }
];
