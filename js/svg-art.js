/**
 * Cute Kawaii Storybook SVG Art Library for "My Fun English Adventure" (Fase B - Kelas 4 SD)
 */
const CuteSVG = (() => {
  const kawaiiFace = (cx = 50, cy = 54, scale = 1, mood = 'happy') => {
    const s = scale;
    const eyeY = cy - 4 * s;
    const eyeDX = 10 * s;
    const cheekY = cy + 2 * s;
    const cheekDX = 15 * s;
    let mouth = `<path d="M ${cx - 6 * s} ${cy + 2 * s} Q ${cx} ${cy + 9 * s} ${cx + 6 * s} ${cy + 2 * s}" fill="none" stroke="#3b2820" stroke-width="${2.4 * s}" stroke-linecap="round"/>`;
    if (mood === 'sad') {
      mouth = `<path d="M ${cx - 6 * s} ${cy + 7 * s} Q ${cx} ${cy + 1 * s} ${cx + 6 * s} ${cy + 7 * s}" fill="none" stroke="#3b2820" stroke-width="${2.4 * s}" stroke-linecap="round"/>`;
    }
    return `
      <circle cx="${cx - eyeDX}" cy="${eyeY}" r="${3.4 * s}" fill="#3b2820"/>
      <circle cx="${cx - eyeDX - 1 * s}" cy="${eyeY - 1.2 * s}" r="${1.2 * s}" fill="#fff"/>
      <circle cx="${cx + eyeDX}" cy="${eyeY}" r="${3.4 * s}" fill="#3b2820"/>
      <circle cx="${cx + eyeDX - 1 * s}" cy="${eyeY - 1.2 * s}" r="${1.2 * s}" fill="#fff"/>
      <ellipse cx="${cx - cheekDX}" cy="${cheekY}" rx="${4 * s}" ry="${2.4 * s}" fill="#ff8fab" opacity="0.65"/>
      <ellipse cx="${cx + cheekDX}" cy="${cheekY}" rx="${4 * s}" ry="${2.4 * s}" fill="#ff8fab" opacity="0.65"/>
      ${mouth}
    `;
  };

  const wrap = (bg, inner, vb = '0 0 100 100') =>
    `<svg viewBox="${vb}" class="cute-svg"><rect width="100" height="100" rx="22" fill="${bg}"/>${inner}</svg>`;

  const personSvg = (shirt, hair, style = 'short', bg = '#eef2ff', skin = '#ffe0bd') => {
    let hairEl = `<path d="M26 44 Q34 20 50 20 Q66 20 74 44 Q62 34 50 36 Q38 34 26 44 Z" fill="${hair}"/>`;
    if (style === 'pigtails') {
      hairEl += `<circle cx="22" cy="44" r="9" fill="${hair}"/><circle cx="78" cy="44" r="9" fill="${hair}"/>`;
    } else if (style === 'hijab') {
      hairEl = `<path d="M24 52 C22 24 78 24 76 52 L78 86 L22 86 Z" fill="#339af0" stroke="#1864ab" stroke-width="2.2"/>`;
    } else if (style === 'glasses') {
      hairEl += `<circle cx="41" cy="49" r="7" fill="none" stroke="#3b2820" stroke-width="2"/><circle cx="59" cy="49" r="7" fill="none" stroke="#3b2820" stroke-width="2"/><line x1="48" y1="49" x2="52" y2="49" stroke="#3b2820" stroke-width="2"/>`;
    } else if (style === 'gray') {
      hairEl = `<path d="M26 44 Q34 20 50 20 Q66 20 74 44 Q62 34 50 36 Q38 34 26 44 Z" fill="#adb5bd"/>`;
    }
    return wrap(
      bg,
      `<path d="M20 96 C20 70, 80 70, 80 96 Z" fill="${shirt}" stroke="#3b2820" stroke-width="2.4"/>
       ${hairEl}
       <circle cx="50" cy="50" r="22" fill="${skin}" stroke="#3b2820" stroke-width="2.4"/>
       ${style === 'glasses' ? `<circle cx="41" cy="49" r="6.5" fill="none" stroke="#3b2820" stroke-width="1.8"/><circle cx="59" cy="49" r="6.5" fill="none" stroke="#3b2820" stroke-width="1.8"/><line x1="47.5" y1="49" x2="52.5" y2="49" stroke="#3b2820" stroke-width="1.8"/>` : ''}
       ${kawaiiFace(50, 52, 0.78)}`
    );
  };

  const clockSvg = (hour = 8, minute = 30, bg = '#e7f5ff') => {
    const minAngle = minute * 6;
    const hrAngle = ((hour % 12) + minute / 60) * 30;
    const minX = 50 + 22 * Math.sin((minAngle * Math.PI) / 180);
    const minY = 50 - 22 * Math.cos((minAngle * Math.PI) / 180);
    const hrX = 50 + 15 * Math.sin((hrAngle * Math.PI) / 180);
    const hrY = 50 - 15 * Math.cos((hrAngle * Math.PI) / 180);
    return wrap(bg, `
      <circle cx="50" cy="50" r="34" fill="#fa5252" stroke="#c92a2a" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="27" fill="#fff"/>
      <circle cx="50" cy="27" r="1.8" fill="#495057"/>
      <circle cx="73" cy="50" r="1.8" fill="#495057"/>
      <circle cx="50" cy="73" r="1.8" fill="#495057"/>
      <circle cx="27" cy="50" r="1.8" fill="#495057"/>
      <line x1="50" y1="50" x2="${hrX.toFixed(1)}" y2="${hrY.toFixed(1)}" stroke="#2b2d42" stroke-width="4" stroke-linecap="round"/>
      <line x1="50" y1="50" x2="${minX.toFixed(1)}" y2="${minY.toFixed(1)}" stroke="#339af0" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="3.2" fill="#fa5252"/>
    `);
  };

  const icons = {
    happy_yes: () => wrap('#ebfbee', `<circle cx="50" cy="50" r="34" fill="#ffd43b" stroke="#f59f00" stroke-width="3"/>${kawaiiFace(50, 50, 1.05, 'happy')}`),
    sad_no: () => wrap('#fff5f5', `<circle cx="50" cy="50" r="34" fill="#ffa8a8" stroke="#e03131" stroke-width="3"/>${kawaiiFace(50, 50, 1.05, 'sad')}`),

    // Characters
    kid_made: () => personSvg('#ff6b6b', '#3b2820', 'short', '#fff5f5'),
    kid_cici: () => personSvg('#ffd43b', '#3b2820', 'pigtails', '#fff9db'),
    kid_aisyah: () => personSvg('#40c057', '#3b2820', 'hijab', '#ebfbee'),
    kid_joshua: () => personSvg('#339af0', '#3b2820', 'short', '#e7f5ff', '#f3c69f'),
    kid_fahri: () => personSvg('#7950f2', '#3b2820', 'glasses', '#f3f0ff'),
    mom_neneng: () => personSvg('#51cf66', '#2b2d42', 'short', '#ebfbee'),
    dad_ilham: () => personSvg('#4dabf7', '#2b2d42', 'short', '#e7f5ff'),
    grandpa: () => personSvg('#ffa94d', '#adb5bd', 'gray', '#fff4e6'),
    kimi_cat: () => wrap('#fff4e6', `
      <polygon points="24,42 28,16 46,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <polygon points="76,42 72,16 54,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <ellipse cx="50" cy="56" rx="29" ry="26" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
      ${kawaiiFace(50, 54, 0.78)}`),

    // Unit 1: Activities (Present Continuous)
    act_reading: () => wrap('#f3f0ff', `
      <path d="M16 34 Q34 26 50 38 Q66 26 84 34 L84 78 Q66 70 50 80 Q34 70 16 78 Z" fill="#fff" stroke="#5f3dc4" stroke-width="2.5"/>
      <line x1="50" y1="38" x2="50" y2="80" stroke="#5f3dc4" stroke-width="2.5"/>
      ${kawaiiFace(34, 54, 0.45)}`),
    act_writing: () => wrap('#fff9db', `
      <rect x="24" y="20" width="50" height="62" rx="6" fill="#fff" stroke="#adb5bd" stroke-width="2.5"/>
      <line x1="32" y1="36" x2="62" y2="36" stroke="#339af0" stroke-width="3"/>
      <line x1="32" y1="50" x2="58" y2="50" stroke="#339af0" stroke-width="3"/>
      <rect x="52" y="42" width="10" height="34" rx="3" transform="rotate(30 57 59)" fill="#ffd43b" stroke="#3b2820" stroke-width="2"/>`),
    act_discussing: () => wrap('#e7f5ff', `
      <rect x="14" y="22" width="44" height="30" rx="12" fill="#4dabf7" stroke="#1864ab" stroke-width="2.2"/>
      <rect x="42" y="46" width="44" height="30" rx="12" fill="#ffd43b" stroke="#e67700" stroke-width="2.2"/>
      <circle cx="28" cy="37" r="3" fill="#fff"/><circle cx="36" cy="37" r="3" fill="#fff"/><circle cx="44" cy="37" r="3" fill="#fff"/>
      <circle cx="56" cy="61" r="3" fill="#3b2820"/><circle cx="64" cy="61" r="3" fill="#3b2820"/><circle cx="72" cy="61" r="3" fill="#3b2820"/>`),
    act_cleaning: () => wrap('#ebfbee', `
      <rect x="46" y="16" width="8" height="44" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <polygon points="30,58 70,58 76,84 24,84" fill="#ffd43b" stroke="#e67700" stroke-width="2.4"/>
      <text x="20" y="34" font-size="16">✨</text><text x="70" y="38" font-size="16">✨</text>`),
    act_borrowing: () => wrap('#fff0f6', `
      <rect x="20" y="36" width="46" height="38" rx="6" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.4"/>
      <rect x="28" y="24" width="46" height="38" rx="6" fill="#339af0" stroke="#1864ab" stroke-width="2.4"/>
      ${kawaiiFace(51, 44, 0.6)}`),
    act_buying: () => wrap('#fff4e6', `
      <rect x="22" y="34" width="56" height="48" rx="10" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <path d="M36 34 C36 18 64 18 64 34" fill="none" stroke="#d9480f" stroke-width="4" stroke-linecap="round"/>
      ${kawaiiFace(50, 58, 0.72)}`),
    act_drawing: () => wrap('#fff0f6', `
      <ellipse cx="50" cy="54" rx="34" ry="26" fill="#ffe8cc" stroke="#d97706" stroke-width="2.5"/>
      <circle cx="34" cy="46" r="6" fill="#ff6b6b"/><circle cx="50" cy="38" r="6" fill="#ffd43b"/>
      <circle cx="66" cy="46" r="6" fill="#339af0"/><circle cx="62" cy="64" r="6" fill="#40c057"/>`),
    act_dancing: () => wrap('#f3f0ff', `
      <circle cx="50" cy="50" r="32" fill="#fcc2d7" stroke="#e64980" stroke-width="2.5"/>
      <text x="50" y="64" text-anchor="middle" font-size="38">💃</text>`),
    act_swimming: () => wrap('#e3fafc', `
      <path d="M8 62 Q25 52 42 62 T76 62 T96 62 L96 96 L8 96 Z" fill="#339af0"/>
      <circle cx="50" cy="44" r="16" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.2"/>
      <rect x="38" y="38" width="10" height="7" rx="2" fill="#74c0fc" stroke="#1864ab" stroke-width="1.8"/>
      <rect x="52" y="38" width="10" height="7" rx="2" fill="#74c0fc" stroke="#1864ab" stroke-width="1.8"/>`),
    act_eating: () => wrap('#fff9db', `
      <circle cx="50" cy="54" r="30" fill="#fff" stroke="#ff922b" stroke-width="3"/>
      <circle cx="44" cy="54" r="10" fill="#ffd43b"/><circle cx="58" cy="50" r="8" fill="#ff6b6b"/>`),
    act_drinking: () => wrap('#e7f5ff', `
      <polygon points="30,30 70,30 64,84 36,84" fill="#4dabf7" stroke="#1864ab" stroke-width="2.5"/>
      <line x1="58" y1="30" x2="68" y2="12" stroke="#ff6b6b" stroke-width="4" stroke-linecap="round"/>
      ${kawaiiFace(50, 58, 0.65)}`),
    act_playing: () => wrap('#ebfbee', `
      <circle cx="50" cy="50" r="28" fill="#fff" stroke="#2b2d42" stroke-width="2.8"/>
      <polygon points="50,36 62,46 57,60 43,60 38,46" fill="#2b2d42"/>`),

    // Unit 2: Numbers 50-100 & Math
    thing_book: () => wrap('#e7f5ff', `
      <rect x="24" y="20" width="52" height="62" rx="8" fill="#4dabf7" stroke="#1864ab" stroke-width="2.5"/>
      <rect x="34" y="30" width="32" height="16" rx="4" fill="#fff"/>
      ${kawaiiFace(50, 60, 0.7)}`),
    math_plus: () => wrap('#ebfbee', `<rect x="43" y="22" width="14" height="56" rx="6" fill="#40c057"/><rect x="22" y="43" width="56" height="14" rx="6" fill="#40c057"/>`),
    math_minus: () => wrap('#fff4e6', `<rect x="20" y="43" width="60" height="14" rx="6" fill="#ff922b"/>`),
    math_equal: () => wrap('#e7f5ff', `<rect x="22" y="34" width="56" height="12" rx="5" fill="#339af0"/><rect x="22" y="54" width="56" height="12" rx="5" fill="#339af0"/>`),
    math_divide: () => wrap('#f3f0ff', `<rect x="22" y="44" width="56" height="12" rx="5" fill="#7950f2"/><circle cx="50" cy="28" r="7" fill="#7950f2"/><circle cx="50" cy="72" r="7" fill="#7950f2"/>`),

    // Unit 3: Rooms & Conditions
    room_living: () => wrap('#fff4e6', `<rect x="16" y="44" width="68" height="28" rx="8" fill="#40c057" stroke="#2b8a3e" stroke-width="2.4"/><rect x="22" y="32" width="56" height="18" rx="6" fill="#51cf66" stroke="#2b8a3e" stroke-width="2.2"/><rect x="34" y="76" width="32" height="10" rx="3" fill="#7950f2"/>`),
    room_bedroom: () => wrap('#fff0f6', `<rect x="16" y="44" width="68" height="28" rx="6" fill="#f06595" stroke="#a61e4d" stroke-width="2.4"/><rect x="20" y="32" width="22" height="14" rx="5" fill="#fff" stroke="#a61e4d" stroke-width="2"/><rect x="16" y="72" width="8" height="12" fill="#78350f"/><rect x="76" y="72" width="8" height="12" fill="#78350f"/>`),
    room_bathroom: () => wrap('#e3fafc', `<path d="M18 50 L82 50 C80 76 66 84 50 84 C34 84 20 76 18 50 Z" fill="#fff" stroke="#0284c7" stroke-width="2.8"/><path d="M24 38 C24 24 34 24 34 38" fill="none" stroke="#94a3b8" stroke-width="3.5"/><circle cx="62" cy="40" r="6" fill="#bae6fd"/><circle cx="72" cy="32" r="4" fill="#bae6fd"/>`),
    room_dining: () => wrap('#ebfbee', `<rect x="20" y="44" width="60" height="10" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/><rect x="28" y="54" width="8" height="28" fill="#b45309"/><rect x="64" y="54" width="8" height="28" fill="#b45309"/><circle cx="50" cy="36" r="8" fill="#ffd43b"/>`),
    room_kitchen: () => wrap('#fff9db', `<rect x="20" y="42" width="60" height="40" rx="6" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.4"/><circle cx="38" cy="56" r="8" fill="#334155"/><circle cx="62" cy="56" r="8" fill="#334155"/><rect x="26" y="24" width="48" height="18" rx="4" fill="#fcc419" stroke="#e67700" stroke-width="2"/>`),
    room_garage: () => wrap('#e7f5ff', `<polygon points="14,42 50,18 86,42" fill="#339af0" stroke="#1864ab" stroke-width="2.4"/><rect x="20" y="42" width="60" height="42" fill="#dee2e6" stroke="#495057" stroke-width="2.4"/><rect x="30" y="54" width="40" height="30" fill="#74c0fc"/>`),
    cond_clean: () => wrap('#ebfbee', `<rect x="20" y="26" width="60" height="52" rx="10" fill="#fff" stroke="#40c057" stroke-width="3"/><text x="50" y="58" text-anchor="middle" font-size="28">✨</text>`),
    cond_dirty: () => wrap('#fff5f5', `<rect x="20" y="26" width="60" height="52" rx="10" fill="#e9ecef" stroke="#868e96" stroke-width="3"/><circle cx="38" cy="48" r="7" fill="#8d5524"/><circle cx="62" cy="58" r="9" fill="#8d5524"/><circle cx="52" cy="38" r="5" fill="#8d5524"/>`),
    cond_tidy: () => wrap('#e7f5ff', `<rect x="20" y="24" width="60" height="54" rx="10" fill="#fff" stroke="#339af0" stroke-width="3"/><path d="M32 52 L45 64 L68 38" fill="none" stroke="#40c057" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`),
    cond_big: () => wrap('#e7f5ff', `<rect x="12" y="18" width="76" height="64" rx="12" fill="#74c0fc" stroke="#1864ab" stroke-width="3"/>${kawaiiFace(50, 50, 0.9)}`),
    cond_empty: () => wrap('#f8f9fa', `<rect x="20" y="26" width="60" height="52" rx="10" fill="none" stroke="#adb5bd" stroke-width="3" stroke-dasharray="6 4"/>`),
    prep_beside: () => wrap('#ebfbee', `<rect x="16" y="34" width="36" height="48" rx="6" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/><circle cx="72" cy="64" r="15" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>`),
    prep_behind: () => wrap('#fff4e6', `<circle cx="62" cy="46" r="14" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.5"/><rect x="24" y="38" width="42" height="46" rx="8" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/>`),

    // Unit 4: Home Routine Verbs
    home_cook: () => wrap('#fff4e6', `<ellipse cx="50" cy="56" rx="28" ry="18" fill="#495057" stroke="#212529" stroke-width="2.5"/><circle cx="46" cy="54" r="9" fill="#fff"/><circle cx="46" cy="54" r="4" fill="#fcc419"/><rect x="74" y="52" width="16" height="8" rx="4" fill="#d97706"/>`),
    home_sleep: () => wrap('#2b2d5c', `<path d="M58 20 A20 20 0 1 0 74 56 A16 16 0 1 1 58 20 Z" fill="#ffe066"/><text x="26" y="66" font-size="22" font-weight="800" fill="#a5d8ff">Zzz</text>`),
    home_watch_tv: () => wrap('#edf2ff', `<rect x="16" y="28" width="68" height="48" rx="10" fill="#334155" stroke="#1e293b" stroke-width="2.5"/><rect x="22" y="34" width="56" height="36" rx="6" fill="#74c0fc"/>${kawaiiFace(50, 52, 0.7)}`),
    home_take_bath: () => icons.room_bathroom(),
    home_study: () => icons.thing_book(),
    home_dinner: () => icons.room_dining(),

    // Unit 5: Things in Living Room & Bedroom
    item_table: () => wrap('#fff4e6', `<rect x="16" y="42" width="68" height="12" rx="4" fill="#9775fa" stroke="#5f3dc4" stroke-width="2.4"/><rect x="22" y="54" width="8" height="28" fill="#7950f2"/><rect x="70" y="54" width="8" height="28" fill="#7950f2"/>`),
    item_lamp: () => wrap('#fff0f6', `<polygon points="32,46 68,46 58,20 42,20" fill="#e64980" stroke="#a61e4d" stroke-width="2.2"/><rect x="47" y="46" width="6" height="30" fill="#adb5bd"/><ellipse cx="50" cy="78" rx="16" ry="5" fill="#868e96"/>`),
    item_cupboard: () => wrap('#ebfbee', `<rect x="22" y="20" width="56" height="62" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2.4"/><line x1="50" y1="20" x2="50" y2="82" stroke="#78350f" stroke-width="2.4"/><circle cx="43" cy="50" r="3" fill="#fff"/><circle cx="57" cy="50" r="3" fill="#fff"/>`),
    item_picture: () => wrap('#e7f5ff', `<rect x="18" y="26" width="64" height="48" rx="6" fill="#74c0fc" stroke="#d97706" stroke-width="4"/><polygon points="24,68 44,44 64,68" fill="#40c057"/><circle cx="64" cy="38" r="6" fill="#ffd43b"/>`),
    item_shelf: () => wrap('#fff9db', `<rect x="22" y="18" width="56" height="66" rx="6" fill="#b45309" stroke="#78350f" stroke-width="2.4"/><rect x="28" y="26" width="12" height="20" fill="#ff6b6b"/><rect x="42" y="26" width="12" height="20" fill="#4dabf7"/><rect x="56" y="26" width="12" height="20" fill="#ffd43b"/><rect x="28" y="54" width="14" height="22" fill="#40c057"/>`),
    item_vase: () => wrap('#fff5f5', `<ellipse cx="50" cy="64" rx="18" ry="22" fill="#fa5252" stroke="#c92a2a" stroke-width="2.4"/><rect x="42" y="34" width="16" height="14" fill="#fa5252" stroke="#c92a2a" stroke-width="2.2"/><circle cx="42" cy="24" r="6" fill="#ae3ec9"/><circle cx="58" cy="24" r="6" fill="#ffd43b"/>`),
    item_tv: () => icons.home_watch_tv(),
    item_sofa: () => icons.room_living(),
    item_clock: () => clockSvg(12, 0, '#fff5f5'),
    item_bed: () => icons.room_bedroom(),
    item_pillow: () => wrap('#e7f5ff', `<rect x="20" y="32" width="60" height="36" rx="14" fill="#4dabf7" stroke="#1864ab" stroke-width="2.5"/>${kawaiiFace(50, 50, 0.7)}`),
    item_bolster: () => wrap('#f3f0ff', `<rect x="16" y="38" width="68" height="24" rx="12" fill="#9775fa" stroke="#5f3dc4" stroke-width="2.5"/>${kawaiiFace(50, 50, 0.6)}`),
    item_wardrobe: () => wrap('#fff0f6', `<rect x="22" y="16" width="56" height="68" rx="6" fill="#ffa8a8" stroke="#c92a2a" stroke-width="2.4"/><line x1="50" y1="16" x2="50" y2="84" stroke="#c92a2a" stroke-width="2.4"/>`),
    item_blanket: () => wrap('#e3fafc', `<rect x="20" y="28" width="60" height="46" rx="8" fill="#3bc9db" stroke="#0b7285" stroke-width="2.5"/><text x="50" y="58" text-anchor="middle" font-size="22" fill="#fff">❄️</text>`),
    item_chair: () => wrap('#fff4e6', `<rect x="30" y="20" width="40" height="30" rx="5" fill="#d97706"/><rect x="28" y="50" width="44" height="10" rx="4" fill="#b45309"/><rect x="32" y="60" width="8" height="24" fill="#78350f"/><rect x="60" y="60" width="8" height="24" fill="#78350f"/>`),
    item_mirror: () => wrap('#edf2ff', `<ellipse cx="50" cy="50" rx="24" ry="32" fill="#bae6fd" stroke="#78350f" stroke-width="4"/><line x1="38" y1="36" x2="48" y2="26" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
    thing_pencil: () => wrap('#fff9db', `<rect x="39" y="18" width="22" height="52" rx="4" fill="#ffd43b" stroke="#3b2820" stroke-width="2"/><polygon points="39,70 61,70 50,86" fill="#ffe8cc" stroke="#3b2820" stroke-width="2"/>`),
    prep_in: () => wrap('#fff0f6', `<rect x="24" y="32" width="52" height="54" rx="12" fill="#f06595" stroke="#a61e4d" stroke-width="2.5"/><rect x="34" y="16" width="32" height="24" rx="4" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/>`),
    prep_on: () => wrap('#fff9db', `<rect x="14" y="54" width="72" height="10" rx="3" fill="#d97706"/><rect x="20" y="64" width="8" height="24" fill="#b45309"/><rect x="72" y="64" width="8" height="24" fill="#b45309"/><circle cx="50" cy="42" r="12" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2"/>`),
    prep_between: () => wrap('#f3f0ff', `<rect x="10" y="34" width="24" height="48" rx="5" fill="#40c057"/><circle cx="50" cy="64" r="13" fill="#ffd43b" stroke="#e67700" stroke-width="2.5"/><rect x="66" y="34" width="24" height="48" rx="5" fill="#40c057"/>`),

    // Unit 6: Kitchen & Bathroom
    kit_plate: () => wrap('#fff5f5', `<circle cx="50" cy="50" r="32" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.5"/><circle cx="50" cy="50" r="20" fill="#ffa8a8"/>`),
    kit_spoon: () => wrap('#f8f9fa', `<ellipse cx="50" cy="30" rx="12" ry="16" fill="#ced4da" stroke="#495057" stroke-width="2.2"/><rect x="46" y="44" width="8" height="40" rx="4" fill="#adb5bd" stroke="#495057" stroke-width="2"/>`),
    kit_fork: () => wrap('#f8f9fa', `<rect x="38" y="16" width="4" height="22" fill="#adb5bd"/><rect x="48" y="16" width="4" height="22" fill="#adb5bd"/><rect x="58" y="16" width="4" height="22" fill="#adb5bd"/><rect x="38" y="34" width="24" height="10" rx="3" fill="#adb5bd"/><rect x="46" y="44" width="8" height="40" rx="4" fill="#adb5bd"/>`),
    kit_glass: () => wrap('#e7f5ff', `<polygon points="30,22 70,22 64,82 36,82" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>${kawaiiFace(50, 52, 0.65)}`),
    kit_bowl: () => wrap('#ebfbee', `<path d="M18 46 L82 46 C78 74 64 82 50 82 C36 82 22 74 18 46 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2.5"/>${kawaiiFace(50, 62, 0.7)}`),
    kit_pan: () => wrap('#fff9db', `<rect x="24" y="38" width="52" height="40" rx="6" fill="#fa5252" stroke="#c92a2a" stroke-width="2.4"/><rect x="20" y="32" width="60" height="8" rx="4" fill="#ffd43b" stroke="#e67700" stroke-width="2"/>`),
    kit_stove: () => wrap('#fff4e6', `<rect x="20" y="40" width="60" height="38" rx="6" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.4"/><circle cx="50" cy="40" r="14" fill="#334155"/><path d="M42 40 Q50 24 58 40 Z" fill="#ffd43b"/><circle cx="50" cy="64" r="6" fill="#fff"/>`),
    kit_frying_pan: () => icons.home_cook(),
    kit_cup: () => wrap('#fff9db', `<path d="M26 36 L68 36 L62 76 L32 76 Z" fill="#ffd43b" stroke="#e67700" stroke-width="2.4"/><path d="M66 42 C78 42 78 62 64 62" fill="none" stroke="#e67700" stroke-width="4"/>`),
    bath_water: () => wrap('#e3fafc', `<path d="M50 18 C32 46 28 58 28 66 A22 22 0 0 0 72 66 C72 58 68 46 50 18 Z" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/>${kawaiiFace(50, 64, 0.7)}`),
    bath_bathtub: () => icons.room_bathroom(),
    bath_soap: () => wrap('#fff0f6', `<ellipse cx="50" cy="54" rx="28" ry="18" fill="#f783ac" stroke="#c2255c" stroke-width="2.5"/>${kawaiiFace(50, 54, 0.7)}`),
    bath_toothpaste: () => wrap('#e7f5ff', `<polygon points="22,68 62,28 74,40 34,80" fill="#fff" stroke="#1864ab" stroke-width="2.4"/><rect x="64" y="22" width="12" height="12" transform="rotate(45 70 28)" fill="#339af0"/>`),
    bath_toothbrush: () => wrap('#fff5f5', `<rect x="20" y="54" width="60" height="8" rx="4" fill="#ff6b6b"/><rect x="60" y="42" width="18" height="12" rx="2" fill="#fff" stroke="#adb5bd" stroke-width="2"/>`),
    bath_shampoo: () => wrap('#e7f5ff', `<rect x="34" y="30" width="32" height="52" rx="8" fill="#4dabf7" stroke="#1864ab" stroke-width="2.4"/><rect x="42" y="18" width="16" height="12" rx="3" fill="#1864ab"/><rect x="40" y="46" width="20" height="18" rx="3" fill="#fff"/>`),
    bath_towel: () => wrap('#e3fafc', `<line x1="16" y1="24" x2="84" y2="24" stroke="#868e96" stroke-width="4" stroke-linecap="round"/><rect x="28" y="24" width="44" height="54" rx="6" fill="#339af0" stroke="#1864ab" stroke-width="2.4"/>`),
    bath_dipper: () => wrap('#fff0f6', `<rect x="52" y="44" width="32" height="10" rx="5" fill="#ff8787"/><path d="M22 36 L60 36 L56 72 L26 72 Z" fill="#ff8787" stroke="#e03131" stroke-width="2.4"/>`),

    // Unit 7: Can / Cannot
    food_fried_egg: () => wrap('#fff9db', `<path d="M26 52 C20 34 42 22 58 28 C76 26 84 52 72 68 C58 82 30 74 26 52 Z" fill="#fff" stroke="#adb5bd" stroke-width="2.4"/><circle cx="52" cy="50" r="14" fill="#fcc419" stroke="#e67700" stroke-width="2"/>`),
    food_noodle: () => wrap('#fff4e6', `<path d="M20 52 L80 52 C76 78 64 86 50 86 C36 86 24 78 20 52 Z" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/><path d="M26 50 Q38 32 50 48 Q62 32 74 50" fill="none" stroke="#fcc419" stroke-width="6" stroke-linecap="round"/>`),
    can_yes: () => icons.happy_yes(),
    can_no: () => icons.sad_no(),

    // Unit 8: Telling Time
    clockFace: (h, m, bg) => clockSvg(h, m, bg),
    time_oclock: () => clockSvg(1, 0, '#e7f5ff'),
    time_half_past: () => clockSvg(8, 30, '#fff4e6'),
    time_quarter_past: () => clockSvg(8, 15, '#ebfbee'),
    time_quarter_to: () => clockSvg(11, 45, '#f3f0ff'),

    // Unit 9: Daily Routines
    rt_get_up: () => wrap('#fff9db', `<circle cx="50" cy="40" r="20" fill="#ffd43b" stroke="#f59f00" stroke-width="2.5"/><rect x="18" y="64" width="64" height="20" rx="6" fill="#4dabf7"/>${kawaiiFace(50, 40, 0.6)}`),
    rt_brush_teeth: () => icons.bath_toothbrush(),
    rt_water_flowers: () => wrap('#ebfbee', `<rect x="26" y="42" width="38" height="32" rx="8" fill="#40c057" stroke="#2b8a3e" stroke-width="2.4"/><path d="M64 46 L82 32" stroke="#40c057" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="24" r="8" fill="#ff6b6b"/>`),
    rt_breakfast: () => icons.food_fried_egg(),
    rt_go_school: () => icons.place_school(),
    rt_pray: () => wrap('#ebfbee', `<path d="M24 50 C24 24 76 24 76 50 Z" fill="#20c997" stroke="#087f5b" stroke-width="2.5"/><rect x="22" y="50" width="56" height="36" fill="#fff" stroke="#087f5b" stroke-width="2.5"/>`),
    rt_go_sleep: () => icons.home_sleep(),
    rt_work: () => wrap('#edf2ff', `<rect x="20" y="34" width="60" height="44" rx="8" fill="#78350f" stroke="#451a03" stroke-width="2.4"/><path d="M38 34 L38 24 L62 24 L62 34" fill="none" stroke="#451a03" stroke-width="4"/>`),

    // Unit 10: Frequency Adverbs
    freq_always: () => wrap('#ebfbee', `<rect x="16" y="34" width="68" height="32" rx="16" fill="#40c057"/><text x="50" y="56" text-anchor="middle" font-family="Fredoka" font-size="18" font-weight="700" fill="#fff">100%</text>`),
    freq_usually: () => wrap('#e7f5ff', `<rect x="16" y="34" width="68" height="32" rx="16" fill="#339af0"/><text x="50" y="56" text-anchor="middle" font-family="Fredoka" font-size="18" font-weight="700" fill="#fff">80%</text>`),
    freq_sometimes: () => wrap('#fff9db', `<rect x="16" y="34" width="68" height="32" rx="16" fill="#fab005"/><text x="50" y="56" text-anchor="middle" font-family="Fredoka" font-size="18" font-weight="700" fill="#fff">50%</text>`),
    freq_never: () => wrap('#fff5f5', `<rect x="16" y="34" width="68" height="32" rx="16" fill="#fa5252"/><text x="50" y="56" text-anchor="middle" font-family="Fredoka" font-size="18" font-weight="700" fill="#fff">0%</text>`),
    act_fishing: () => wrap('#e3fafc', `<path d="M10 68 Q30 58 50 68 T90 68 L90 94 L10 94 Z" fill="#339af0"/><path d="M26 76 L58 24" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/><line x1="58" y1="24" x2="64" y2="62" stroke="#495057" stroke-width="1.5"/><ellipse cx="64" cy="74" rx="10" ry="6" fill="#ff922b"/>`),

    // Unit 11 & 12: Transportation & Places
    trans_bike: () => wrap('#fff0f6', `<circle cx="28" cy="64" r="14" fill="none" stroke="#334155" stroke-width="3.8"/><circle cx="72" cy="64" r="14" fill="none" stroke="#334155" stroke-width="3.8"/><path d="M28 64 L46 42 L66 42 L72 64 M46 42 L52 64 L28 64" fill="none" stroke="#e64980" stroke-width="4" stroke-linejoin="round"/>`),
    trans_pedicab: () => wrap('#fff5f5', `<circle cx="26" cy="68" r="12" fill="none" stroke="#334155" stroke-width="3.5"/><circle cx="66" cy="68" r="12" fill="none" stroke="#334155" stroke-width="3.5"/><path d="M22 36 L54 36 L58 62 L24 62 Z" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.2"/>`),
    trans_motorcycle: () => wrap('#f8f9fa', `<circle cx="26" cy="66" r="12" fill="#334155"/><circle cx="74" cy="66" r="12" fill="#334155"/><path d="M26 66 L44 44 L66 44 L74 66 Z" fill="#495057"/>`),
    trans_car: () => wrap('#fff9db', `<path d="M18 54 L28 36 L68 36 L82 54 Z" fill="#ffd43b" stroke="#e67700" stroke-width="2.2"/><rect x="14" y="52" width="72" height="18" rx="6" fill="#fab005" stroke="#e67700" stroke-width="2.2"/><circle cx="30" cy="72" r="9" fill="#334155"/><circle cx="70" cy="72" r="9" fill="#334155"/>`),
    trans_boat: () => wrap('#e3fafc', `<polygon points="16,58 84,58 72,76 28,76" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.2"/><rect x="34" y="42" width="32" height="16" fill="#fff" stroke="#1864ab" stroke-width="2"/><path d="M8 78 Q30 70 50 78 T92 78" fill="none" stroke="#339af0" stroke-width="4"/>`),
    trans_ship: () => wrap('#e7f5ff', `<polygon points="12,56 88,56 76,78 24,78" fill="#334155"/><rect x="28" y="34" width="44" height="22" fill="#fff" stroke="#334155" stroke-width="2"/><rect x="40" y="22" width="12" height="12" fill="#ff6b6b"/>`),
    trans_plane: () => wrap('#e7f5ff', `<ellipse cx="50" cy="52" rx="34" ry="12" fill="#fff" stroke="#339af0" stroke-width="2.5"/><polygon points="44,44 64,20 58,44" fill="#ffd43b" stroke="#e67700" stroke-width="2"/><polygon points="44,58 64,80 58,58" fill="#ffd43b" stroke="#e67700" stroke-width="2"/>`),
    trans_helicopter: () => wrap('#e3fafc', `<line x1="18" y1="26" x2="82" y2="26" stroke="#334155" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="26" x2="50" y2="38" stroke="#334155" stroke-width="3"/><ellipse cx="48" cy="54" rx="24" ry="16" fill="#4dabf7" stroke="#1864ab" stroke-width="2.4"/><line x1="72" y1="54" x2="88" y2="48" stroke="#1864ab" stroke-width="4"/>`),
    trans_truck: () => wrap('#fff4e6', `<rect x="14" y="34" width="46" height="34" rx="4" fill="#adb5bd" stroke="#495057" stroke-width="2.2"/><rect x="60" y="42" width="24" height="26" rx="4" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.2"/><circle cx="28" cy="72" r="8" fill="#334155"/><circle cx="72" cy="72" r="8" fill="#334155"/>`),
    trans_bus: () => wrap('#fff5f5', `<rect x="14" y="30" width="72" height="38" rx="8" fill="#fa5252" stroke="#c92a2a" stroke-width="2.4"/><rect x="20" y="38" width="14" height="14" fill="#bae6fd"/><rect x="38" y="38" width="14" height="14" fill="#bae6fd"/><rect x="56" y="38" width="14" height="14" fill="#bae6fd"/><circle cx="28" cy="72" r="8" fill="#334155"/><circle cx="72" cy="72" r="8" fill="#334155"/>`),
    trans_train: () => wrap('#ebfbee', `<rect x="14" y="34" width="72" height="34" rx="8" fill="#20c997" stroke="#087f5b" stroke-width="2.4"/><rect x="22" y="42" width="16" height="12" fill="#e3fafc"/><rect x="44" y="42" width="16" height="12" fill="#e3fafc"/><line x1="10" y1="74" x2="90" y2="74" stroke="#495057" stroke-width="4"/>`),
    trans_on_foot: () => wrap('#ebfbee', `<text x="50" y="64" text-anchor="middle" font-size="44">🚶</text>`),
    place_school: () => wrap('#fff9db', `<polygon points="14,42 50,18 86,42" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.4"/><rect x="20" y="42" width="60" height="40" fill="#fff3bf" stroke="#d97706" stroke-width="2.4"/><rect x="42" y="56" width="16" height="26" fill="#d97706"/>`),
    place_office: () => wrap('#edf2ff', `<rect x="24" y="18" width="52" height="66" rx="4" fill="#74c0fc" stroke="#1864ab" stroke-width="2.4"/><rect x="32" y="28" width="12" height="10" fill="#fff"/><rect x="54" y="28" width="12" height="10" fill="#fff"/><rect x="32" y="46" width="12" height="10" fill="#fff"/><rect x="54" y="46" width="12" height="10" fill="#fff"/>`),
    place_market: () => wrap('#fff4e6', `<rect x="18" y="34" width="64" height="48" rx="6" fill="#ffd8a8" stroke="#d9480f" stroke-width="2.4"/><path d="M14 36 L86 36 L78 20 L22 20 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2.4"/>`),
    place_bali: () => wrap('#e3fafc', `<circle cx="72" cy="28" r="10" fill="#ffd43b"/><path d="M10 68 Q30 58 50 68 T90 68 L90 94 L10 94 Z" fill="#339af0"/><polygon points="22,68 38,32 54,68" fill="#51cf66"/>`),

    numberBadge: (num, bg = '#339af0') => wrap(bg, `
      <circle cx="50" cy="50" r="34" fill="#fff" opacity="0.25"/>
      <text x="50" y="64" text-anchor="middle" font-family="Fredoka, Comic Sans MS, sans-serif" font-size="36" font-weight="700" fill="#fff">${num}</text>
    `)
  };

  function get(name, ...args) {
    if (icons[name]) return icons[name](...args);
    return icons.kimi_cat();
  }

  function getCover() {
    return `
      <svg viewBox="0 0 800 450" class="cover-img" style="background:linear-gradient(135deg,#74c0fc 0%,#fff3bf 55%,#ffd8a8 100%);">
        <circle cx="95" cy="82" r="46" fill="#ffd43b" opacity="0.95"/>
        <ellipse cx="220" cy="75" rx="52" ry="22" fill="#fff" opacity="0.85"/>
        <ellipse cx="640" cy="88" rx="64" ry="26" fill="#fff" opacity="0.85"/>
        <rect x="0" y="330" width="800" height="120" fill="#51cf66"/>
        <!-- School Building -->
        <polygon points="440,180 600,110 760,180" fill="#ff6b6b" stroke="#c92a2a" stroke-width="4"/>
        <rect x="465" y="180" width="270" height="150" fill="#fff9db" stroke="#e67700" stroke-width="4"/>
        <rect x="572" y="245" width="56" height="85" fill="#d97706"/>
        <rect x="492" y="205" width="52" height="44" rx="6" fill="#74c0fc" stroke="#1864ab" stroke-width="3"/>
        <rect x="656" y="205" width="52" height="44" rx="6" fill="#74c0fc" stroke="#1864ab" stroke-width="3"/>
        <!-- Bus & Bike -->
        <rect x="75" y="255" width="165" height="82" rx="18" fill="#fa5252" stroke="#c92a2a" stroke-width="4"/>
        <rect x="92" y="272" width="32" height="28" rx="4" fill="#e7f5ff"/>
        <rect x="132" y="272" width="32" height="28" rx="4" fill="#e7f5ff"/>
        <rect x="172" y="272" width="46" height="28" rx="4" fill="#e7f5ff"/>
        <circle cx="110" cy="342" r="18" fill="#334155"/><circle cx="205" cy="342" r="18" fill="#334155"/>
        <!-- Friendly Mascot Badges -->
        <g transform="translate(275,235) scale(1.1)">
          <circle cx="50" cy="50" r="44" fill="#fff" stroke="#339af0" stroke-width="4"/>
          <circle cx="50" cy="50" r="30" fill="#ffe0bd" stroke="#3b2820" stroke-width="3"/>
          <path d="M22 44 Q32 16 50 16 Q68 16 78 44 Q64 32 50 34 Q36 32 22 44 Z" fill="#3b2820"/>
          <circle cx="39" cy="48" r="3.5" fill="#3b2820"/><circle cx="61" cy="48" r="3.5" fill="#3b2820"/>
          <path d="M42 58 Q50 66 58 58" fill="none" stroke="#3b2820" stroke-width="3" stroke-linecap="round"/>
        </g>
        <g transform="translate(360,248) scale(0.95)">
          <circle cx="50" cy="50" r="44" fill="#fff" stroke="#ff922b" stroke-width="4"/>
          <polygon points="24,42 28,16 46,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
          <polygon points="76,42 72,16 54,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
          <ellipse cx="50" cy="56" rx="28" ry="24" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
          <circle cx="40" cy="52" r="3.5" fill="#3b2820"/><circle cx="60" cy="52" r="3.5" fill="#3b2820"/>
          <path d="M44 60 Q50 66 56 60" fill="none" stroke="#3b2820" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <!-- Title Ribbon -->
        <rect x="145" y="110" width="510" height="86" rx="24" fill="#ffffff" stroke="#fab005" stroke-width="5"/>
        <text x="400" y="148" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#e8590c">My Next Words • Grade 4</text>
        <text x="400" y="178" text-anchor="middle" font-family="Nunito, sans-serif" font-size="17" font-weight="800" fill="#1864ab">Kurikulum Merdeka • Fase B (12 Unit Semester 1 &amp; 2)</text>
      </svg>
    `;
  }

  return { get, getCover };
})();
