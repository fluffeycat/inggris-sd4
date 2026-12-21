/**
 * 12 Interactive Kid-Friendly Object Mini-Games for Grade 4 SD (Fase B - Units 1-12)
 */
const ChapterGames = (() => {
  function renderGame(container, chapter, onEarnStar) {
    container.innerHTML = '';
    switch (chapter.game.type) {
      case 'action_radar': return renderActionRadar(container, onEarnStar);
      case 'number_50_100_builder': return renderNumber50100(container, onEarnStar);
      case 'house_room_explorer': return renderHouseExplorer(container, onEarnStar);
      case 'family_home_actions': return renderFamilyActions(container, onEarnStar);
      case 'room_object_finder': return renderRoomObjects(container, onEarnStar);
      case 'kitchen_bath_sorter': return renderKitchenBathSorter(container, onEarnStar);
      case 'can_cannot_studio': return renderCanCannot(container, onEarnStar);
      case 'clock_time_lab': return renderClockLab(container, onEarnStar);
      case 'daily_routine_sequencer': return renderDailyRoutine(container, onEarnStar);
      case 'frequency_meter': return renderFrequencyMeter(container, onEarnStar);
      case 'transport_garage': return renderTransportGarage(container, onEarnStar);
      case 'trip_sentence_builder': return renderTripBuilder(container, onEarnStar);
      default: container.innerHTML = '<p>Ayo bermain!</p>';
    }
  }

  // UNIT 1: Present Continuous Action Radar
  function renderActionRadar(container, onEarnStar) {
    const kids = [
      { id: 'aisyah', name: 'Aisyah', verbBe: 'is' },
      { id: 'cici', name: 'Cici', verbBe: 'is' },
      { id: 'made', name: 'Made', verbBe: 'is' },
      { id: 'joshua', name: 'Joshua', verbBe: 'is' }
    ];
    const acts = [
      { label: 'reading a book', icon: 'act_reading' },
      { label: 'writing in the classroom', icon: 'act_writing' },
      { label: 'cleaning the table', icon: 'act_cleaning' },
      { label: 'drawing a picture', icon: 'act_drawing' },
      { label: 'borrowing a book', icon: 'act_borrowing' }
    ];
    let curKid = kids[0];
    let tries = 0;

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        ${kids.map(k => `<button class="play-pill-btn ${k.id === curKid.id ? 'active' : ''}" data-kid="${k.id}">${k.name}</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${acts.map(a => `<button class="play-obj-card" data-act="${a.label}">${CuteSVG.get(a.icon)}<span>${a.label}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g1-st">Pilih teman lalu ketuk kegiatan yang sedang dilakukan! (0/4)</div>
    `;
    container.querySelectorAll('[data-kid]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-kid]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curKid = kids.find(x => x.id === b.dataset.kid);
      BookAudio.playPop();
    }));
    container.querySelectorAll('.play-obj-card').forEach(c => c.addEventListener('click', () => {
      tries++;
      const sent = `${curKid.name} ${curKid.verbBe} ${c.dataset.act}!`;
      c.classList.remove('bounce-pop'); void c.offsetWidth; c.classList.add('bounce-pop');
      BookAudio.playCorrect();
      BookAudio.speak(sent);
      const st = container.querySelector('#g1-st');
      if (tries >= 4) { st.textContent = `🎉 "${sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${sent}" (${tries}/4)`;
    }));
  }

  // UNIT 2: Numbers 50-100 Bookshelf
  function renderNumber50100(container, onEarnStar) {
    let num = 67;
    const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const tens = { 50: 'Fifty', 60: 'Sixty', 70: 'Seventy', 80: 'Eighty', 90: 'Ninety', 100: 'One hundred' };

    function toWord(n) {
      if (tens[n]) return tens[n];
      const t = Math.floor(n / 10) * 10;
      const o = n % 10;
      return `${tens[t]}-${ones[o]}`;
    }

    function render() {
      const word = toWord(num);
      const sent = `There are ${word.toLowerCase()} English books!`;
      let books = '';
      const displayCount = Math.min(24, Math.max(8, Math.floor(num / 4)));
      for (let i = 0; i < displayCount; i++) {
        books += `<div style="width:34px;height:34px;">${CuteSVG.get('thing_book')}</div>`;
      }
      container.innerHTML = `
        <div class="count-controls" style="flex-wrap:wrap;">
          <button class="big-action-btn secondary" id="n-m10">➖ 10</button>
          <button class="big-action-btn secondary" id="n-m1">➖ 1</button>
          <button class="big-action-btn" id="n-p1">➕ 1</button>
          <button class="big-action-btn warn" id="n-p10">➕ 10</button>
        </div>
        <div class="count-stage">${books}<span style="font-weight:800;color:#d97706;">Total: ${num} buku</span></div>
        <div class="count-readout">
          <span class="count-big-num">${num}</span>
          <span class="count-big-word" style="font-size:1.35rem;">${sent}</span>
        </div>
        <div class="game-status">Coba ubah jumlah buku ke angka 80, 90, atau 100 untuk mendapat bintang!</div>
      `;
      const update = (delta) => {
        num = Math.max(50, Math.min(100, num + delta));
        BookAudio.playPop();
        render();
        BookAudio.speak(`There are ${toWord(num)} English books!`);
        if (num >= 80 || num === 50) onEarnStar();
      };
      container.querySelector('#n-m10').addEventListener('click', () => update(-10));
      container.querySelector('#n-m1').addEventListener('click', () => update(-1));
      container.querySelector('#n-p1').addEventListener('click', () => update(1));
      container.querySelector('#n-p10').addEventListener('click', () => update(10));
    }
    render();
  }

  // UNIT 3: House Room Explorer & Conditions
  function renderHouseExplorer(container, onEarnStar) {
    const rooms = [
      { id: 'living room', icon: 'room_living', sent: 'The living room is beside the kitchen and it is tidy!' },
      { id: 'bedroom', icon: 'room_bedroom', sent: 'The bedroom is clean and comfortable.' },
      { id: 'bathroom', icon: 'room_bathroom', sent: 'The bathroom is beside the living room.' },
      { id: 'dining room', icon: 'room_dining', sent: 'The dining room is large and clean.' },
      { id: 'kitchen', icon: 'room_kitchen', sent: 'The kitchen is behind the living room.' },
      { id: 'garage', icon: 'room_garage', sent: 'The garage is clean and empty.' }
    ];
    const seen = new Set();
    container.innerHTML = `
      <div class="school-map-grid">
        ${rooms.map(r => `<button class="play-obj-card" data-r="${r.id}">${CuteSVG.get(r.icon)}<span>${r.id}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g3-st">Ketuk minimal 5 ruangan di rumah Joshua! (0/5)</div>
    `;
    container.querySelectorAll('.play-obj-card').forEach(b => b.addEventListener('click', () => {
      const r = rooms.find(x => x.id === b.dataset.r);
      seen.add(r.id);
      b.classList.remove('bounce-pop'); void b.offsetWidth; b.classList.add('bounce-pop');
      BookAudio.playCorrect();
      BookAudio.speak(r.sent);
      const st = container.querySelector('#g3-st');
      if (seen.size >= 5) { st.textContent = `🎉 "${r.sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${r.sent}" (${seen.size}/5)`;
    }));
  }

  // UNIT 4: Family Home Actions (Simple Present)
  function renderFamilyActions(container, onEarnStar) {
    const people = [
      { id: 'mrs', name: 'Mrs. Neneng', icon: 'mom_neneng' },
      { id: 'mr', name: 'Mr. Ilham', icon: 'dad_ilham' },
      { id: 'cici', name: 'Cici', icon: 'kid_cici' },
      { id: 'joshua', name: 'Joshua', icon: 'kid_joshua' }
    ];
    const acts = [
      { text: 'cooks in the kitchen', icon: 'home_cook' },
      { text: 'reads a book in the living room', icon: 'act_reading' },
      { text: 'watches TV in the living room', icon: 'home_watch_tv' },
      { text: 'sleeps in the bedroom', icon: 'home_sleep' }
    ];
    let curP = people[0];
    let tries = 0;

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        ${people.map(p => `<button class="play-pill-btn ${p.id === curP.id ? 'active' : ''}" data-p="${p.id}">${p.name}</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${acts.map(a => `<button class="play-obj-card" data-a="${a.text}">${CuteSVG.get(a.icon)}<span>${a.text}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g4-st">Pilih tokoh lalu ketuk aktivitasnya di rumah! (0/3)</div>
    `;
    container.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-p]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curP = people.find(x => x.id === b.dataset.p);
      BookAudio.playPop();
    }));
    container.querySelectorAll('.play-obj-card').forEach(c => c.addEventListener('click', () => {
      tries++;
      const sent = `${curP.name} ${c.dataset.a}.`;
      c.classList.remove('bounce-pop'); void c.offsetWidth; c.classList.add('bounce-pop');
      BookAudio.playCorrect();
      BookAudio.speak(sent);
      const st = container.querySelector('#g4-st');
      if (tries >= 3) { st.textContent = `🎉 "${sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${sent}" (${tries}/3)`;
    }));
  }

  // UNIT 5: Room Object Finder
  function renderRoomObjects(container, onEarnStar) {
    const objs = [
      { name: 'vase', icon: 'item_vase', sent: 'There is a vase on the table.' },
      { name: 'pillow', icon: 'item_pillow', sent: 'There are two pillows on the bed.' },
      { name: 'bolster', icon: 'item_bolster', sent: 'There is a bolster between two pillows.' },
      { name: 'wardrobe', icon: 'item_wardrobe', sent: 'The shirt and trousers are in the wardrobe.' },
      { name: 'clock', icon: 'item_clock', sent: 'There is a clock on the wall.' },
      { name: 'lamp', icon: 'item_lamp', sent: 'There is a lamp beside the sofa.' }
    ];
    const seen = new Set();
    container.innerHTML = `
      <div class="object-play-grid">
        ${objs.map(o => `<button class="play-obj-card" data-o="${o.name}">${CuteSVG.get(o.icon)}<span>${o.name}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g5-st">Temukan minimal 5 benda di kamar dan ruang tamu! (0/5)</div>
    `;
    container.querySelectorAll('.play-obj-card').forEach(b => b.addEventListener('click', () => {
      const o = objs.find(x => x.name === b.dataset.o);
      seen.add(o.name);
      b.classList.remove('bounce-pop'); void b.offsetWidth; b.classList.add('bounce-pop');
      BookAudio.playCorrect();
      BookAudio.speak(o.sent);
      const st = container.querySelector('#g5-st');
      if (seen.size >= 5) { st.textContent = `🎉 "${o.sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${o.sent}" (${seen.size}/5)`;
    }));
  }

  // UNIT 6: Kitchen vs Bathroom Sorter
  function renderKitchenBathSorter(container, onEarnStar) {
    const items = [
      { name: 'stove', room: 'kitchen', icon: 'kit_stove' },
      { name: 'frying pan', room: 'kitchen', icon: 'kit_frying_pan' },
      { name: 'plate', room: 'kitchen', icon: 'kit_plate' },
      { name: 'soap', room: 'bathroom', icon: 'bath_soap' },
      { name: 'towel', room: 'bathroom', icon: 'bath_towel' },
      { name: 'dipper', room: 'bathroom', icon: 'bath_dipper' }
    ];
    let curRoom = 'kitchen';
    let score = 0;

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        <button class="play-pill-btn active" data-rm="kitchen">🍳 Kitchen (Dapur)</button>
        <button class="play-pill-btn" data-rm="bathroom">🛁 Bathroom (Kamar Mandi)</button>
      </div>
      <div class="object-play-grid">
        ${items.map(it => `<button class="play-obj-card" data-n="${it.name}" data-r="${it.room}">${CuteSVG.get(it.icon)}<span>${it.name}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g6-st">Pilih ruangan, lalu ketuk benda yang tepat berada di dalamnya! (0/4)</div>
    `;
    container.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-rm]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curRoom = b.dataset.rm;
      BookAudio.playPop();
    }));
    container.querySelectorAll('.play-obj-card').forEach(c => c.addEventListener('click', () => {
      const ok = c.dataset.r === curRoom;
      const st = container.querySelector('#g6-st');
      if (ok) {
        score++;
        const sent = `Yes! The ${c.dataset.n} is in the ${curRoom}.`;
        c.classList.add('packed-done');
        BookAudio.playCorrect();
        BookAudio.speak(sent);
        if (score >= 4) { st.textContent = `🎉 "${sent}" (+1 Bintang!)`; onEarnStar(); }
        else st.textContent = `🔊 "${sent}" (${score}/4)`;
      } else {
        BookAudio.playWrong();
        st.textContent = `💡 Ups! Biasanya ${c.dataset.n} bukan di ${curRoom}. Coba ganti ruangan!`;
      }
    }));
  }

  // UNIT 7: Can / Cannot Studio
  function renderCanCannot(container, onEarnStar) {
    let mode = 'can';
    const items = [
      { name: 'make fried egg in the kitchen', icon: 'food_fried_egg' },
      { name: 'cook noodle in the kitchen', icon: 'food_noodle' },
      { name: 'watch television in the living room', icon: 'home_watch_tv' },
      { name: 'read a book in the bedroom', icon: 'act_reading' }
    ];
    let tries = 0;

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        <button class="play-pill-btn active" id="btn-can">✅ I can (Bisa)</button>
        <button class="play-pill-btn" id="btn-cannot">🚫 I cannot (Tidak bisa)</button>
      </div>
      <div class="object-play-grid">
        ${items.map(it => `<button class="play-obj-card" data-it="${it.name}">${CuteSVG.get(it.icon)}<span>${it.name}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g7-st">Pilih Can atau Cannot, lalu ketuk aktivitas! (0/3)</div>
    `;
    const bc = container.querySelector('#btn-can');
    const bnc = container.querySelector('#btn-cannot');
    bc.addEventListener('click', () => { mode = 'can'; bc.classList.add('active'); bnc.classList.remove('active'); BookAudio.playPop(); });
    bnc.addEventListener('click', () => { mode = 'cannot'; bnc.classList.add('active'); bc.classList.remove('active'); BookAudio.playPop(); });

    container.querySelectorAll('.play-obj-card').forEach(c => c.addEventListener('click', () => {
      tries++;
      const sent = `I ${mode} ${c.dataset.it}.`;
      BookAudio.playCorrect();
      BookAudio.speak(sent);
      const st = container.querySelector('#g7-st');
      if (tries >= 3) { st.textContent = `🎉 "${sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${sent}" (${tries}/3)`;
    }));
  }

  // UNIT 8: Clock Time Lab
  function renderClockLab(container, onEarnStar) {
    const times = [
      { h: 1, m: 0, label: '01.00', en: "It is one o'clock." },
      { h: 8, m: 30, label: '08.30', en: 'It is half past eight.' },
      { h: 8, m: 15, label: '08.15', en: 'It is quarter past eight.' },
      { h: 11, m: 45, label: '11.45', en: 'It is quarter to twelve.' },
      { h: 10, m: 30, label: '10.30', en: 'It is half past ten.' }
    ];
    let cur = times[1];
    const seen = new Set(['08.30']);

    function render() {
      container.innerHTML = `
        <div class="cond-stage">
          <div style="width:130px;height:130px;margin:0 auto 8px;" class="bounce-pop">${CuteSVG.get('clockFace', cur.h, cur.m, '#f3f0ff')}</div>
          <div class="sky-en" style="font-size:1.35rem;color:#5f3dc4;">${cur.label} — "${cur.en}"</div>
        </div>
        <div class="game-btn-row">
          ${times.map(t => `<button class="play-pill-btn ${t.label === cur.label ? 'active' : ''}" data-t="${t.label}">🕒 ${t.label}</button>`).join('')}
        </div>
        <div class="game-status">${seen.size >= 4 ? '🎉 Hebat! Kamu jago membaca jam! (+1 Bintang!)' : `Ketuk minimal 4 jam yang berbeda! (${seen.size}/4)`}</div>
      `;
      container.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => {
        cur = times.find(x => x.label === b.dataset.t);
        seen.add(cur.label);
        BookAudio.playPop();
        BookAudio.speak(`What time is it? ${cur.en}`);
        render();
        if (seen.size >= 4) onEarnStar();
      }));
    }
    render();
  }

  // UNIT 9: Daily Routine Sequencer
  function renderDailyRoutine(container, onEarnStar) {
    const steps = [
      { label: '04.30 • Get up', icon: 'rt_get_up', sent: 'I wake up at half past four in the morning.' },
      { label: '05.00 • Take a bath', icon: 'home_take_bath', sent: 'I take a bath and brush my teeth.' },
      { label: '06.00 • Breakfast', icon: 'rt_breakfast', sent: 'I have breakfast with my family.' },
      { label: '06.30 • Go to school', icon: 'rt_go_school', sent: 'I go to school after having breakfast.' },
      { label: '21.30 • Go to sleep', icon: 'rt_go_sleep', sent: 'I go to sleep at half past nine.' }
    ];
    const seen = new Set();
    container.innerHTML = `
      <div class="object-play-grid">
        ${steps.map(s => `<button class="play-obj-card" data-s="${s.label}">${CuteSVG.get(s.icon)}<span>${s.label}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g9-st">Ketuk urutan aktivitas harian dari pagi hingga malam! (0/4)</div>
    `;
    container.querySelectorAll('.play-obj-card').forEach(b => b.addEventListener('click', () => {
      const s = steps.find(x => x.label === b.dataset.s);
      seen.add(s.label);
      b.classList.remove('bounce-pop'); void b.offsetWidth; b.classList.add('bounce-pop');
      BookAudio.playCorrect();
      BookAudio.speak(s.sent);
      const st = container.querySelector('#g9-st');
      if (seen.size >= 4) { st.textContent = `🎉 "${s.sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${s.sent}" (${seen.size}/4)`;
    }));
  }

  // UNIT 10: Frequency Meter
  function renderFrequencyMeter(container, onEarnStar) {
    const freqs = ['always', 'usually', 'sometimes', 'never'];
    const acts = [
      { label: 'gets up at five o clock', icon: 'rt_get_up' },
      { label: 'takes a bath at half past four', icon: 'home_take_bath' },
      { label: 'has breakfast at six o clock', icon: 'rt_breakfast' },
      { label: 'fishes at the river on Sunday', icon: 'act_fishing' }
    ];
    let curF = 'always';
    let tries = 0;

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
        ${freqs.map(f => `<button class="play-pill-btn ${f === curF ? 'active' : ''}" data-f="${f}">${f.toUpperCase()}</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${acts.map(a => `<button class="play-obj-card" data-a="${a.label}">${CuteSVG.get(a.icon)}<span>${a.label}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g10-st">Pilih kata frekuensi (Always–Never) lalu ketuk kegiatan Fahri! (0/3)</div>
    `;
    container.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-f]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      curF = b.dataset.f;
      BookAudio.playPop();
    }));
    container.querySelectorAll('.play-obj-card').forEach(c => c.addEventListener('click', () => {
      tries++;
      const sent = `Fahri ${curF} ${c.dataset.a}.`;
      BookAudio.playCorrect();
      BookAudio.speak(sent);
      const st = container.querySelector('#g10-st');
      if (tries >= 3) { st.textContent = `🎉 "${sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${sent}" (${tries}/3)`;
    }));
  }

  // UNIT 11: Transport Garage
  function renderTransportGarage(container, onEarnStar) {
    const vehicles = [
      { name: 'bike', icon: 'trans_bike', sent: 'It is a bike!' },
      { name: 'pedicab', icon: 'trans_pedicab', sent: 'It is a pedicab!' },
      { name: 'bus', icon: 'trans_bus', sent: 'The wheels on the bus go round and round!' },
      { name: 'train', icon: 'trans_train', sent: 'That is a train!' },
      { name: 'plane', icon: 'trans_plane', sent: 'That is a plane!' },
      { name: 'ship', icon: 'trans_ship', sent: 'That is a ship!' }
    ];
    const seen = new Set();
    container.innerHTML = `
      <div class="object-play-grid">
        ${vehicles.map(v => `<button class="play-obj-card" data-v="${v.name}">${CuteSVG.get(v.icon)}<span>${v.name}</span></button>`).join('')}
      </div>
      <div class="game-status" id="g11-st">Ketuk minimal 5 kendaraan untuk mendengar kalimatnya! (0/5)</div>
    `;
    container.querySelectorAll('.play-obj-card').forEach(b => b.addEventListener('click', () => {
      const v = vehicles.find(x => x.name === b.dataset.v);
      seen.add(v.name);
      b.classList.remove('bounce-pop'); void b.offsetWidth; b.classList.add('bounce-pop');
      BookAudio.playCorrect();
      BookAudio.speak(v.sent);
      const st = container.querySelector('#g11-st');
      if (seen.size >= 5) { st.textContent = `🎉 "${v.sent}" (+1 Bintang!)`; onEarnStar(); }
      else st.textContent = `🔊 "${v.sent}" (${seen.size}/5)`;
    }));
  }

  // UNIT 12: Trip Sentence Builder (go to ... by ... at ...)
  function renderTripBuilder(container, onEarnStar) {
    const places = ['school', 'the office', 'the market', 'Bali'];
    const modes = ['by bike', 'by bus', 'by car', 'by plane', 'on foot'];
    const times = ["at six thirty", "at seven o'clock", "at quarter to seven"];
    let p = places[0], m = modes[0], t = times[0];
    let tries = 0;

    function updateSentence(speakIt = true) {
      const sent = `I go to ${p} ${m} ${t}.`;
      container.querySelector('#trip-out').textContent = `"${sent}"`;
      if (speakIt) {
        tries++;
        BookAudio.playCorrect();
        BookAudio.speak(sent);
        if (tries >= 3) onEarnStar();
      }
    }

    container.innerHTML = `
      <div class="day-schedule-card">
        <div class="sky-en" id="trip-out" style="font-size:1.25rem;color:#0b7285;">"I go to school by bike at six thirty."</div>
      </div>
      <div class="game-btn-row">
        ${places.map(pl => `<button class="play-pill-btn ${pl === p ? 'active' : ''}" data-pl="${pl}">📍 ${pl}</button>`).join('')}
      </div>
      <div class="game-btn-row">
        ${modes.map(md => `<button class="play-pill-btn ${md === m ? 'active' : ''}" data-md="${md}">🚲 ${md}</button>`).join('')}
      </div>
      <div class="game-btn-row">
        ${times.map(tm => `<button class="play-pill-btn ${tm === t ? 'active' : ''}" data-tm="${tm}">⏰ ${tm}</button>`).join('')}
      </div>
      <div class="game-status" id="g12-st">Rangkai 3 kombinasi perjalanan berbeda untuk mendapat bintang!</div>
    `;
    container.querySelectorAll('[data-pl]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-pl]').forEach(x => x.classList.remove('active'));
      b.classList.add('active'); p = b.dataset.pl; updateSentence();
    }));
    container.querySelectorAll('[data-md]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-md]').forEach(x => x.classList.remove('active'));
      b.classList.add('active'); m = b.dataset.md; updateSentence();
    }));
    container.querySelectorAll('[data-tm]').forEach(b => b.addEventListener('click', () => {
      container.querySelectorAll('[data-tm]').forEach(x => x.classList.remove('active'));
      b.classList.add('active'); t = b.dataset.tm; updateSentence();
    }));
  }

  return { renderGame };
})();
