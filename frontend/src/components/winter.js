import { festivities } from './festive.js';
import { sleigh, grazingDeer } from './caravan.js';
import { villageLayout, driveways } from './village.js';
import { MAP_ITEMS } from './winterMap.js';
import { LICENSED_HOLIDAY_TRACKS } from './winterLicensedTracks.js';
const resourceGroups = [
    {
        id: 'math',
        en: 'Mathematics',
        vi: 'Toán học',
        links: [
            {
                title: '3Blue1Brown · Essence of Linear Algebra',
                url: 'https://youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab&si=nZjRYadU1Un8tJwQ',
                en: 'Visual intuition for vectors, matrices and transformations.',
                vi: 'Trực quan hóa vector, ma trận và phép biến đổi.'
            },
            {
                title: 'Multivariable Calculus · YouTube',
                url: 'https://youtube.com/playlist?list=PLHXZ9OQGMqxc_CvEy7xBKRQr6I214QJcd&si=iAkyDYLzKEHJvnCv',
                en: 'A multivariable calculus video playlist selected for the event.',
                vi: 'Danh sách video giải tích nhiều biến được chọn cho sự kiện.'
            },
            {
                title: 'MIT OpenCourseWare · 18.02SC',
                url: 'https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/',
                en: 'University calculus lectures, exercises and exams with solutions.',
                vi: 'Bài giảng giải tích đại học, bài tập và đề thi kèm lời giải.'
            },
            {
                title: 'OpenStax · Calculus Volume 1',
                url: 'https://openstax.org/books/calculus-volume-1/pages/preface',
                en: 'A college-level calculus textbook.',
                vi: 'Sách giải tích bậc đại học.'
            },
            {
                title: 'MIT OpenCourseWare · 18.03SC',
                url: 'https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/',
                en: 'Differential equations for science and engineering.',
                vi: 'Phương trình vi phân cho khoa học và kỹ thuật.'
            },
            {
                title: 'OpenStax · Calculus Volume 2',
                url: 'https://openstax.org/books/calculus-volume-2/pages/preface',
                en: 'Integration techniques, sequences and series, parametric and polar curves.',
                vi: 'Kỹ thuật tích phân, dãy và chuỗi, đường cong tham số và tọa độ cực.'
            },
            {
                title: 'OpenStax · Calculus Volume 3',
                url: 'https://openstax.org/books/calculus-volume-3/pages/preface',
                en: 'Vectors and multivariable calculus.',
                vi: 'Vector và giải tích nhiều biến.'
            },
            {
                title: 'Gilbert Strang · Calculus',
                url: 'https://ocw.mit.edu/courses/res-18-001-calculus-fall-2023/resources/mitres_18_001_f17_full_book_pdf/',
                en: 'The full textbook from MIT OpenCourseWare.',
                vi: 'Giáo trình giải tích tại nguồn MIT OpenCourseWare.'
            },
            {
                title: 'Eric A. Carlen · Multivariable Calculus, Linear Algebra and Differential Equations',
                url: 'https://sites.math.rutgers.edu/~carlen/291F17/MVCalc2017.pdf',
                en: 'Combined university textbook from Rutgers (original PDF).',
                vi: 'Giáo trình kết hợp giải tích nhiều biến, đại số tuyến tính và phương trình vi phân (PDF của Rutgers).'
            },
            {
                title: 'MIT OpenCourseWare · 18.06 Linear Algebra',
                url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
                en: 'Lectures, problem sets and exams in linear algebra.',
                vi: 'Bài giảng, bài tập và đề thi đại số tuyến tính.'
            }
        ]
    },
    {
        id: 'physics',
        en: 'Physics & engineering',
        vi: 'Vật lý và kỹ thuật',
        links: [
            {
                title: 'OpenStax · University Physics Volume 1',
                url: 'https://openstax.org/books/university-physics-volume-1/pages/preface',
                en: 'College physics, including mechanics.',
                vi: 'Vật lý đại học, bao gồm cơ học.'
            },
            {
                title: 'MIT OpenCourseWare · Classical Mechanics',
                url: 'https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/',
                en: 'Mechanics, from vectors and motion to energy and rotation.',
                vi: 'Cơ học, từ vector và chuyển động đến năng lượng và chuyển động quay.'
            }
        ]
    },
    {
        id: 'cs',
        en: 'Computer science',
        vi: 'Khoa học máy tính',
        links: [
            {
                title: 'Harvard · CS50x',
                url: 'https://cs50.harvard.edu/x/',
                en: 'Introductory CS, algorithms, programming and more.',
                vi: 'Nhập môn khoa học máy tính, thuật toán và lập trình.'
            },
            {
                title: 'Harvard · CS50P',
                url: 'https://cs50.harvard.edu/python/',
                en: 'Learn programming and testing with Python.',
                vi: 'Học lập trình và kiểm thử bằng Python.'
            }
        ]
    },
    {
        id: 'english',
        en: 'English & IELTS',
        vi: 'Tiếng Anh và IELTS',
        links: [
            {
                title: 'British Council · LearnEnglish',
                url: 'https://learnenglish.britishcouncil.org/free-resources',
                en: 'Free reading, listening, grammar and language materials.',
                vi: 'Tài nguyên luyện đọc, nghe, ngữ pháp và tiếng Anh miễn phí.'
            },
            {
                title: 'IELTS · Official sample questions',
                url: 'https://www.ielts.org/take-a-test/preparation-resources/sample-test-questions',
                en: 'Official Academic and General Training sample tests.',
                vi: 'Đề mẫu Academic và General Training từ IELTS.'
            }
        ]
    },
    {
        id: 'highschool',
        en: 'Vietnam high school exam preparation',
        vi: 'Ôn thi tốt nghiệp THPT',
        links: [
            {
                title: 'Bộ GD&ĐT · Đề tham khảo từ năm 2025',
                url: 'https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/de-thi-tham-khao-ky-thi-tot-nghiep-thpt-tu-nam-2025-159.html',
                en: 'Official reference exams from Vietnam’s Ministry of Education and Training (Vietnamese).',
                vi: '18 đề tham khảo chính thức từ Bộ Giáo dục và Đào tạo.'
            }
        ]
    }
];
export const FORM_URL = 'https://forms.gle/nRPPpPzqq5R1gd8h7';
export const GITHUB_URL = 'https://github.com/MrSunnyNguyen/linear-algebra-studio';
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const colors = ['#ffcf62', '#ff5260', '#67efdb', '#ffedaa'];

const art = (name) => '/winter/art/' + name;
function artLayer(name, cls) {
    return `<img class="${cls}" src="${art(name)}" alt="" draggable="false" aria-hidden="true">`;
}
function village() {
    return artLayer('village.png', 'wx-art wx-village');
}

// Two separate Web Audio buses. Nothing plays before a user gesture.
function soundDesk(read, save) {
    let ac,
        bg,
        fx,
        playing = false;
    const clamp = (value, fallback) =>
        Number.isFinite(Number(value)) && value !== null
            ? Math.max(0, Math.min(100, Number(value)))
            : fallback;
    let music = clamp(read('music'), 28),
        effects = clamp(read('effects'), 48);
    const entries = [
        [3, 'Christmas Magic Bells - mickeyscat'],
        [4, 'We Wish You A Merry Christmas - viacheslavstarostin'],
        [5, 'Christmas Background - atlasaudio'],
        [6, 'Christmas Music - atlasaudio'],
        [7, 'Christmas Piano - the_mountain'],
        [8, 'Christmas Song - the_mountain'],
        [9, 'Merry Christmas - atlasaudio'],
        [10, 'Christmas Jazzy Bells - bfcmusic'],
        [11, 'Christmas Them Background Music - mickeyscat'],
        [12, 'Cozy Christmas Melody - bfcmusic'],
        [13, 'We Wish You A Merry Christmas - sigmamusicart'],
        [14, 'Feel The Warmth Of Christmas - bfcmusic'],
        [15, 'Smooth Jazz Christmas - pulsebox'],
        [16, "'No Copy Right' Christmas Music"]
    ]
        .map(([id, title]) => ({ title, src: '/winter/BG_music/' + id + '.mp3' }))
        .concat(LICENSED_HOLIDAY_TRACKS);
    function shuffle(items) {
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [items[i], items[j]] = [items[j], items[i]];
        }
    }
    shuffle(entries);
    let song = 0;
    const titles = entries.map((e) => e.title);
    const player = new Audio();
    player.preload = 'metadata';
    const source = (i) => entries[i].src;
    let update = () => {},
        generation = 0;
    player.volume = music / 100;
    function start(replace = false) {
        const id = ++generation;
        if (replace || !player.src) {
            player.pause();
            player.src = source(song);
        }
        playing = true;
        update();
        player.play().catch(() => {
            if (generation === id) {
                playing = false;
                update();
            }
        });
    }
    function change(i) {
        const index = Number(i);
        if (!Number.isInteger(index)) return;
        song = ((index % titles.length) + titles.length) % titles.length;
        save('track', song);
        start(true);
    }
    player.onended = () => change(song + 1);
    let failures = 0;
    player.onplaying = () => {
        failures = 0;
    };
    player.onerror = () => {
        if (playing && ++failures < entries.length) change(song + 1);
        else {
            playing = false;
            update();
        }
    };
    // A context can be armed during the countdown. Browsers may still require
    // a real click/key press before any sound is allowed.
    function unlock() {
        try {
            if (!ac) {
                const Audio = window.AudioContext || window.webkitAudioContext;
                if (!Audio) return Promise.resolve(false);
                ac = new Audio();
                bg = ac.createGain();
                fx = ac.createGain();
                bg.connect(ac.destination);
                fx.connect(ac.destination);
                bg.gain.value = music / 100;
                fx.gain.value = effects / 100;
            }
            if (ac.state === 'running') return Promise.resolve(true);
            if (ac.state === 'closed') return Promise.resolve(false);
            return ac
                .resume()
                .then(() => ac.state === 'running')
                .catch(() => false);
        } catch {
            return Promise.resolve(false);
        }
    }
    function audible() {
        return ac?.state === 'running';
    }
    function volume(id, val) {
        if (id === 'music') music = +val;
        else effects = +val;
        save(id, val);
        if (id === 'music') player.volume = music / 100;
        if (ac)
            (id === 'music' ? bg : fx).gain.setTargetAtTime(
                id === 'music' && !playing ? 0 : val / 100,
                ac.currentTime,
                0.025
            );
    }
    function note(bus, hz, t, d, v, attack = 0.012) {
        const o = ac.createOscillator(),
            g = ac.createGain();
        o.frequency.value = hz;
        g.gain.setValueAtTime(0.00001, t);
        g.gain.exponentialRampToValueAtTime(v, t + attack);
        g.gain.exponentialRampToValueAtTime(0.00001, t + d);
        o.connect(g).connect(bus);
        o.start(t);
        o.stop(t + d + 0.02);
    }
    function noise(hz, d, v) {
        if (!ac) return;
        const b = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate),
            samples = b.getChannelData(0);
        for (let i = 0; i < samples.length; i++)
            samples[i] = (Math.random() * 2 - 1) * Math.exp((-5 * i) / samples.length);
        const src = ac.createBufferSource(),
            f = ac.createBiquadFilter(),
            g = ac.createGain();
        src.buffer = b;
        f.type = 'lowpass';
        f.frequency.value = hz;
        g.gain.value = v;
        src.connect(f).connect(g).connect(fx);
        src.start();
    }
    function cue(name) {
        if (!ac || !effects) return;
        if (ac.state === 'suspended') {
            const requested = performance.now();
            unlock().then((ok) => {
                if (ok && performance.now() - requested < 300) cue(name);
            });
            return;
        }
        if (ac.state !== 'running') return;
        const t = ac.currentTime;
        if (name === 'starshine') {
            [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((hz, i) => {
                note(fx, hz, t + i * 0.075, 0.62, 0.075);
                note(fx, hz * 2, t + i * 0.075, 0.38, 0.018);
            });
            return;
        }
        if (name === 'boom') {
            noise(1550, 0.75, 0.29);
            note(fx, 73, t, 0.7, 0.22);
            note(fx, 110, t, 0.43, 0.12);
            for (let i = 0; i < 3; i++) note(fx, 430 + i * 131, t + 0.08 + i * 0.06, 0.28, 0.025);
            return;
        }
        if (name === 'snow') noise(4200, 0.85, 0.085);
        if (name === 'tree') noise(1800, 0.9, 0.18);
        const tones = {
            starshine: [523, 784, 1046, 1319],
            bell: [784, 587.33],
            snow: [1568, 2093],
            tree: [523, 659, 784, 1046],
            gift: [523, 659, 784, 988, 1046],
            deer: [1319, 1760, 1319, 1760],
            santa: [784, 784, 784, 988, 1175]
        };
        tones[name].forEach((hz, i) =>
            [1, 2.01, 3.06].forEach((ratio, j) =>
                note(
                    fx,
                    hz * ratio,
                    t + i * (name === 'bell' ? 0.51 : 0.125),
                    2.7 / (1 + j),
                    0.12 / (1 + j * 2)
                )
            )
        );
    }
    return {
        unlock,
        audible,
        volume,
        cue,
        titles,
        change,
        get song() {
            return song;
        },
        get playing() {
            return playing;
        },
        get music() {
            return music;
        },
        get effects() {
            return effects;
        },
        subscribe(fn) {
            update = fn;
        },

        play() {
            if (!playing) start();
        },

        toggle() {
            if (playing) {
                generation++;
                player.pause();
                playing = false;
                save('musicOn', 'off');
                update();
            } else {
                save('musicOn', 'on');
                start();
            }
        },
        close() {
            generation++;
            player.pause();
            player.onended = null;
            player.onerror = null;
            player.onplaying = null;
            if (ac) ac.close().catch(() => {});
        }
    };
}
const winterStorageKey = 'LAS-winter-2026';
function readWinter(k) {
    try {
        return localStorage.getItem(winterStorageKey + k);
    } catch {
        return null;
    }
}
function saveWinter(k, v) {
    try {
        localStorage.setItem(winterStorageKey + k, v);
    } catch {}
}
let shared,
    dispose,
    welcomed = false;
function winterDesk() {
    clearTimeout(dispose);
    return (shared ??= soundDesk(readWinter, saveWinter));
}
export function prepareWinterAudio() {
    return winterDesk().unlock();
}
export function getMusic() {
    return shared;
}
export function mountWinter(host, lang) {
    const vi = lang === 'vi',
        tr = (en, vn) => (vi ? vn : en);
    const studio = host.closest('.studio');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const key = winterStorageKey,
        read = readWinter,
        save = saveWinter;
    let snow = !reduce && read('snow') !== 'off';
    host.innerHTML = `<div class="wx-banner"><div class="wx-stage wx-world" aria-label="${tr('Interactive Christmas village', 'Làng Giáng sinh tương tác')}">${artLayer('panorama/panorama.png', 'wx-world-art')}</div>
    <div class="wx-copy"><div class="wx-kicker">LINEAR ALGEBRA STUDIO · CHRISTMAS 2026</div>
    <div class="wx-title">${tr('Merry Christmas!', 'Merry Christmas!')}</div>
    <div class="wx-buttons"><button type="button">${tr('Replay with sound', 'Phát lại có âm thanh')}</button><button type="button"></button></div><div class="wx-welcome-choice" hidden><p>${tr('Start the Christmas celebration with sound?', 'Bắt đầu màn chào Giáng sinh có âm thanh?')}</p><button type="button" class="wx-welcome-sound">${tr('Start with sound', 'Bắt đầu có âm thanh')}</button><button type="button" class="wx-welcome-silent">${tr('Without sound', 'Không âm thanh')}</button></div></div>
    </div>
    <canvas aria-hidden="true"></canvas><div class="wx-show" hidden>${sleigh()}<button type="button">${tr('Skip', 'Bỏ qua')} ×</button></div>`;
    const replay = host.querySelector('.wx-buttons button:first-child'),
        toggle = host.querySelector('.wx-buttons button:nth-child(2)'),
        skip = host.querySelector('.wx-show button');
    replay.title = tr(
        'If your browser blocks automatic sound, replay the celebration here.',
        'Nếu trình duyệt chặn âm thanh tự phát, hãy phát lại tại đây.'
    );
    const desk = winterDesk();
    const find = (q) => host.querySelector(q);
    const action = (kind, label, icon) =>
        `<button type="button" class="wx-object wx-${kind}" data-kind="${kind}" title="${label}" aria-label="${label}">${icon}</button>`;
    const settings = tr('Sound settings', 'Cài đặt âm thanh');
    const giftLabel = tr('Unwrap your gift', 'Mở quà của bạn');
    const dialog = document.createElement('dialog');
    dialog.className = 'wx-dialog';
    host.append(dialog);
    const banner = find('.wx-banner');
    const fx = festivities(desk, reduce, tr, () => startShow(!desk.audible(), true));
    const sky = studio.querySelector('.sky-lights');
    if (sky) fx.rack(sky, 'strand', 20);
    const stage = find('.wx-world');
    // Cover the fixed old footpaths in the base PNG, behind all live hit targets.
    stage.insertAdjacentHTML(
        'beforeend',
        `<svg class="wx-world-art" aria-hidden="true" viewBox="0 0 1600 365">
      <path fill="#cadcde" d="M0 286 Q106 275 243 281T495 280T770 279T1040 281T1330 280T1600 276V365H0Z"/>
      <path fill="#e5efed" d="M0 303Q94 284 256 298T540 299T816 303T1050 311T1350 296T1600 303V365H0Z"/>
      <path fill="#f7faf4" d="M0 329Q121 302 261 325T558 333T930 332T1284 329T1600 322V365H0Z"/>
      <path d="M94 318l28 0 M455 298h17 M689 360h40 M1279 306h23 M1390 357h33 M1468 352h58" stroke="#bbd0d5" opacity=".68" stroke-width="4" stroke-linecap="round"/>
    </svg>`
    );
    stage.insertAdjacentHTML('beforeend', driveways());
    const labels = {
        house: ['Light the fireplace', 'Nhóm lửa trong nhà'],
        tree: ['Shake the Christmas tree', 'Lắc cây thông'],
        pine: ['Shake the snowy tree', 'Lắc cây tuyết'],
        bell: ['Ring the bell', 'Rung chuông'],
        man: ['Say hello to the snowman', 'Chào người tuyết'],
        santa: ['Open gift', 'Mở hộp quà'],
        deer: ['Reindeer', 'Tuần lộc'],
        lamp: ['Street lantern', 'Đèn đường'],
        road: ['Trace the plowed road', 'Đường đã cào tuyết']
    };
    // The array is the artist's back-to-front paint order. Every wrapper
    // establishes its own stacking context, even before hover/animation.
    for (const [index, item] of villageLayout(MAP_ITEMS).entries()) {
        const wrapper = document.createElement('span');
        wrapper.className = 'wx-map-item';
        wrapper.style.cssText = `left:${item.x}%;top:${item.y}%;width:${item.w}%;height:${item.h}%;z-index:${index + 1}`;

        if (item.id === 'celebration-tree') {
            wrapper.style.left = '70.0938%';
            wrapper.style.top = '36.0685%';
            wrapper.style.width = '8.71875%';
            wrapper.style.height = '67.6712%';
        }

        wrapper.innerHTML = action(
            item.kind,
            tr(...labels[item.kind]),
            item.kind === 'santa'
                ? '<i class="parcel"><b></b></i>'
                : item.kind === 'deer'
                  ? grazingDeer()
                  : artLayer(
                        item.art
                            ? 'village/' + item.art + '.svg'
                            : 'panorama/' +
                                  (item.kind === 'tree' ? 'pine-near-0' : item.id) +
                                  '.png',
                        'wx-map-image'
                    )
        );

        const button = wrapper.firstElementChild;
        button.style.clipPath = item.kind === 'deer' ? 'none' : item.clip;
        if (item.kind === 'deer') button.style.pointerEvents = 'none';
        button.dataset.item = item.id;
        if (item.kind === 'santa') {
            button.style.clipPath = 'none';
            button.style.setProperty(
                '--tone',
                ['#ab4947', '#326c63', '#bf8748', '#783945'][index % 4]
            );
        }
        if (item.kind === 'lamp') {
            wrapper.classList.add('wx-lamp-lit');
            button.setAttribute('aria-pressed', 'true');
        }
        if (item.chimney) {
            button.dataset.smokeX = item.chimney[0];
            button.dataset.smokeY = item.chimney[1];
        }
        const decoratedTrees = [
            'celebration-tree',

            // back pine
            'pine-back-0',
            'pine-back-1',
            'pine-back-2',
            'pine-back-3',
            'pine-back-4',
            'pine-back-5',
            'pine-back-6',

            // front pine
            'pine-near-0',
            'pine-near-1',
            'pine-near-2',
            'pine-near-3',
            'pine-near-4',
            'pine-near-5'
        ];

        if (item.kind === 'tree' || item.kind === 'pine') {
            wrapper.classList.add('wx-decorated-pine');

            if (decoratedTrees.includes(item.id)) {
                villageJewels(wrapper, item.id);
            }
        }
        stage.append(wrapper);
    }
    // Add ornaments independent of the PNG and preserve its alpha hit area.
    // Align the common star with the original tip on the tall tree.
    function treeJewels(wrapper, main) {
        const trim = document.createElement('span');
        trim.className = 'wx-tree-jewels';
        const star = document.createElement('span');
        star.className = 'wx-pine-star' + (main ? ' wx-pine-star-main' : '');
        trim.append(star);
        const positions = main
            ? [
                  [49, 25],
                  [43, 34],
                  [57, 39],
                  [35, 47],
                  [51, 51],
                  [65, 55],
                  [29, 63],
                  [45, 67],
                  [72, 70],
                  [25, 78],
                  [41, 82],
                  [58, 78],
                  [75, 84],
                  [48, 90]
              ]
            : [
                  [49, 28],
                  [43, 39],
                  [57, 47],
                  [36, 58],
                  [63, 64],
                  [28, 75],
                  [48, 72],
                  [69, 79],
                  [40, 86],
                  [58, 88]
              ];
        positions.forEach(([x, y], i) => {
            const bauble = document.createElement('span');
            bauble.className = 'wx-crystal';
            bauble.style.cssText = `left:${x}%;top:${y}%;--crystal-tone:${['#eacb75', '#b9e4e8', '#e48c8b'][i % 3]};--crystal-delay:${i * 70}ms`;
            if (wrapper.classList.contains('wx-map-item')) fx.jewel(bauble);
            trim.append(bauble);
        });
        wrapper.append(trim);
    }

    function villageJewels(wrapper, id) {
        const main = id === 'celebration-tree';

        const palettes = [
            ['#b95150', '#e6c175', '#c9dbce'],
            ['#91bcca', '#d5e2e6', '#688fae'],
            ['#c99682', '#daba80', '#eee0bd'],
            ['#73998c', '#e6c175', '#a14c4b'],
            ['#9381aa', '#c8c6d4', '#d9b567']
        ];

        const layouts = [
            [
                [49, 30],
                [41, 45],
                [59, 51],
                [35, 65],
                [63, 76],
                [48, 90]
            ],

            [
                [47, 35],
                [61, 48],
                [38, 60],
                [53, 68],
                [29, 80],
                [69, 91]
            ],

            [
                [53, 29],
                [45, 48],
                [62, 60],
                [32, 72],
                [55, 80],
                [72, 90]
            ]
        ];

        const index = main ? 0 : Number(id.split('-').pop()) + (id.includes('near') ? 2 : 0);

        const colors = palettes[index % palettes.length];

        const customLayouts = {
            'pine-back-0': [
                [49, 30],
                [43, 48],
                [60, 65],
                [35, 80],
                [65, 90]
            ],
            'pine-back-1': [
                [50, 35],
                [58, 60],
                [40, 78],
                [62, 91]
            ],
            'pine-back-2': [
                [48, 32],
                [40, 48],
                [59, 60],
                [35, 76],
                [66, 89]
            ],
            'pine-back-3': [
                [50, 30],
                [44, 45],
                [57, 60],
                [36, 75],
                [63, 90]
            ],
            'pine-back-4': [
                [49, 30],
                [41, 45],
                [59, 51],
                [35, 65],
                [63, 76],
                [48, 90]
            ],
            'pine-back-5': [
                [50, 35],
                [42, 55],
                [61, 70],
                [38, 90]
            ],
            'pine-back-6': [
                [48, 30],
                [58, 45],
                [42, 60],
                [66, 80],
                [48, 92]
            ],

            'pine-near-0': [
                [49, 28],
                [40, 44],
                [59, 50],
                [34, 65],
                [64, 76],
                [48, 90]
            ],
            'pine-near-1': [
                [47, 35],
                [61, 48],
                [38, 60],
                [53, 68],
                [29, 80],
                [69, 91]
            ],
            'pine-near-2': [
                [53, 29],
                [45, 48],
                [62, 60],
                [32, 72],
                [55, 80],
                [72, 90]
            ],
            'pine-near-3': [
                [49, 35],
                [42, 52],
                [59, 65],
                [35, 80],
                [65, 91]
            ],
            'pine-near-4': [
                [48, 30],
                [40, 46],
                [58, 56],
                [34, 69],
                [65, 76],
                [49, 88]
            ],
            'pine-near-5': [
                [51, 35],
                [43, 50],
                [60, 65],
                [37, 80],
                [67, 90]
            ],

            'celebration-tree': [
                [49, 33], // 1
                [41, 49], // 2
                [57, 49], // 3
                [35, 60], // 4
                [51, 60], // 5
                [65, 60], // 6
                [30, 73], // 7
                [45, 73], // 8
                [59, 73], // 9
                [70, 73], // 10
                [50, 85] // 11
            ]
        };

        const positions = customLayouts[id] ?? layouts[index % layouts.length];

        const trim = document.createElement('span');
        trim.className = 'wx-tree-jewels';

        const star = document.createElement('span');
        star.className = main ? 'wx-pine-star wx-pine-star-main' : 'wx-pine-star';
        trim.append(star);

        positions.forEach(([x, y], i) => {
            const bauble = document.createElement('span');
            bauble.className = 'wx-crystal';

            bauble.style.cssText = `
                left: ${x}%;
                top: ${y}%;
                --crystal-tone: ${colors[i % colors.length]};
                --crystal-delay: ${i * 70}ms;
            `;

            fx.jewel(bauble);
            trim.append(bauble);
        });

        wrapper.append(trim);
    }

    function addTrimArt(trim, kind) {
        if (trim.classList.contains('wx-snowman-pair')) {
            trim.removeAttribute('aria-hidden');
            trim.setAttribute('role', 'group');
            trim.setAttribute('aria-label', tr('Snowmen', 'Hai người tuyết'));
            for (let i = 0; i < 2; i++) {
                const snowman = document.createElement('button');
                snowman.type = 'button';
                snowman.className = 'wx-snowman-control';
                snowman.setAttribute('aria-label', tr('Snowman ', 'Người tuyết ') + (i + 1));
                snowman.innerHTML = artLayer('panorama/trim-snowman.png', 'wx-trim-image');
                snowman.addEventListener('click', (e) => {
                    e.stopPropagation();
                    touchTrim(snowman, 'snowman');
                });
                trim.append(snowman);
            }
            return;
        }
        if (['gifts', 'baubles', 'lanterns', 'candles', 'stars'].includes(kind))
            return fx.rack(trim, kind);
        trim.innerHTML = artLayer('panorama/trim-' + kind + '.png', 'wx-trim-image');
        if (kind === 'tree') {
            const tree = document.createElement('span');
            tree.className = 'wx-tree-trim-image';
            tree.append(trim.firstElementChild);
            treeJewels(tree, true);
            trim.append(tree);
        }
    }
    function chimney(btn) {
        if (reduce || btn.dataset.smoking === 'yes') return;
        btn.dataset.smoking = 'yes';
        const h = stage.clientHeight,
            w = stage.clientWidth;
        // Smoke starts precisely at the chimney cap in world coordinates.
        for (let i = 0; i < 13; i++) {
            const puff = document.createElement('span');
            puff.className = 'wx-smoke';
            puff.style.left = btn.dataset.smokeX + '%';
            puff.style.top = btn.dataset.smokeY + '%';
            puff.style.width = Math.max(4, w * 0.009) + 'px';
            puff.style.height = puff.style.width;
            stage.append(puff);
            const rise = Math.min(h * 0.73, (h * Number(btn.dataset.smokeY)) / 100 - 3),
                dx = w * (0.012 + Math.random() * 0.018);
            const anim = puff.animate(
                [
                    { transform: 'translate(-50%,-50%) scale(.30)', opacity: 0.72 },
                    {
                        transform: `translate(${dx * 0.3}px,-${rise * 0.3}px) scale(1.5)`,
                        opacity: 0.65,
                        offset: 0.32
                    },
                    {
                        transform: `translate(${dx * 0.8}px,-${rise * 0.74}px) scale(3.0)`,
                        opacity: 0.24,
                        offset: 0.72
                    },
                    { transform: `translate(${dx}px,-${rise}px) scale(4.6)`, opacity: 0 }
                ],
                { duration: 6100 + Math.random() * 1000, delay: i * 320, easing: 'ease-out' }
            );
            anim.onfinish = () => {
                puff.remove();
                if (i === 12) delete btn.dataset.smoking;
            };
        }
    }
    // A real DOM ornament occupies a reserved, internal corner slot. The
    // MutationObserver handles results and navigation without modifying React.
    const palettes = {
        home: [
            'wreath',
            'candles',
            'stars',
            'garland',
            'gifts',
            'lanterns',
            'tree',
            'baubles',
            'stockings',
            'snowman'
        ],
        reduction: ['lanterns', 'stockings', 'candles', 'bell', 'holly'],
        matrices: ['gifts', 'baubles', 'ginger', 'garland', 'candy'],
        vectors: ['candy', 'stars', 'snowman', 'baubles', 'wreath'],
        systems: ['candles', 'wreath', 'lanterns', 'stockings'],
        spaces: ['holly', 'lanterns', 'tree', 'gifts', 'snowman'],
        transforms: ['stars', 'baubles', 'candy', 'reindeer'],
        eigen: ['stars', 'bell', 'garland', 'candles'],
        abstract: ['snowman', 'ginger', 'wreath', 'baubles'],
        lessons: ['candles', 'stockings', 'garland', 'tree'],
        changelog: ['gifts', 'wreath', 'lanterns', 'holly'],
        about: ['holly', 'ginger', 'candles', 'bell']
    };
    let decorationFrame = 0;
    const decorations = new Set();
    const cueFor = { bell: 'bell', snowman: 'snow', tree: 'tree', reindeer: 'deer', gifts: 'gift' };
    function touchTrim(el, kind) {
        if (el.matches('.rack, .wx-snowman-pair')) return;
        if (['bell', 'stockings', 'garland', 'wreath', 'tree'].includes(kind))
            fx.swing(el, kind === 'tree');
        else if (kind === 'snowman') fx.spray(el);
        else if (!reduce)
            el.animate(
                [
                    { filter: 'brightness(1)' },
                    { filter: 'brightness(1.7)' },
                    { filter: 'brightness(1)' }
                ],
                { duration: 750, iterations: 4 }
            );
        desk.unlock().then((ok) => {
            if (ok) desk.cue(cueFor[kind] || 'gift');
        });
    }
    let rowSizeBadge;
    function syncRowSize(workspace) {
        const title =
            studio.dataset.page === 'reduction'
                ? workspace.querySelector('.page-heading > h1')
                : null;
        const original = title ? workspace.querySelector('.panel.editor .dimension-label') : null;
        if (!title || !original) {
            rowSizeBadge?.remove();
            rowSizeBadge = null;
            return;
        }
        if (!rowSizeBadge || rowSizeBadge.parentElement !== title || !rowSizeBadge.isConnected) {
            rowSizeBadge = document.createElement('span');
            rowSizeBadge.className = 'wx-row-size';
            title.append(rowSizeBadge);
        }
        const value = original.textContent.trim().replace(/\s+/g, ' ');
        if (rowSizeBadge.textContent !== value) rowSizeBadge.textContent = value;
    }
    function decorate() {
        decorationFrame = 0;
        const workspace = studio.querySelector('.workspace');
        if (!workspace) return;
        syncRowSize(workspace);
        const palette = palettes[studio.dataset.page] || palettes.home;
        const sidebar = studio.querySelector('.sidebar');
        if (sidebar && !sidebar.querySelector(':scope > .wx-sidebar-trim')) {
            const trim = document.createElement('span');
            trim.className = 'wx-sidebar-trim';
            fx.rack(trim, 'strand', 8);
            sidebar.prepend(trim);
        }
        const panels = Array.from(workspace.querySelectorAll('.panel,.hero')).filter(
            (p) => !p.closest('.wx-dialog') && !p.classList.contains('matrix-comparison-card')
        );
        const wanted = new Set(panels);
        for (const panel of decorations) {
            if (!panel.isConnected || !wanted.has(panel)) {
                panel.querySelectorAll(':scope > .wx-trim').forEach((x) => x.remove());
                panel.classList.remove('wx-decorated', 'wx-decorated-result', 'wx-header-trim');
                delete panel.dataset.wxDecor;
                decorations.delete(panel);
            }
        }
        panels.forEach((panel, i) => {
            const kind = palette[i % palette.length];
            const signature = studio.dataset.page + '-' + kind;
            if (
                panel.dataset.wxDecor !== signature ||
                !panel.querySelector(':scope > .wx-trim:not(.wx-result-trim)')
            ) {
                panel.querySelectorAll(':scope > .wx-trim').forEach((x) => x.remove());
                // Topic cards already ARE buttons. Their ornament is an image,
                // not a nested button; hover/click on the card still navigates.
                const pair = kind === 'snowman' && studio.dataset.page === 'vectors' &&
                    panel.matches('.worked-paper') && !panel.matches('button,a');
                const trim = document.createElement(
                    pair || panel.matches('button,a') ||
                        ['gifts', 'baubles', 'lanterns', 'candles', 'stars'].includes(kind)
                        ? 'span'
                        : 'button'
                );
                if (trim.tagName === 'BUTTON') trim.type = 'button';
                trim.className = 'wx-trim' + (pair ? ' wx-snowman-pair' : '');
                trim.dataset.kind = kind;
                trim.setAttribute(
                    'aria-label',
                    tr('Christmas decoration: ', 'Trang trí Giáng sinh: ') + kind
                );
                if (trim.tagName !== 'BUTTON') trim.setAttribute('aria-hidden', 'true');
                addTrimArt(trim, kind);
                trim.addEventListener('click', (e) => {
                    if (trim.tagName === 'BUTTON' || kind === 'gifts') e.stopPropagation();
                    touchTrim(trim, kind);
                });
                panel.prepend(trim);
                panel.classList.add('wx-decorated');
                panel.classList.toggle(
                    'wx-header-trim',
                    !!panel.querySelector(
                        ':scope > .panel-heading,:scope > .hero-heading,:scope > .section-kicker + h2'
                    )
                );
                panel.dataset.wxDecor = signature;
                decorations.add(panel);
            }
            const calculated =
                panel.closest('[data-calculated="true"]') ||
                panel.matches('.worked-paper,.matrix-comparison') ||
                panel.querySelector('.result-matrix');
            const existing = panel.querySelector(':scope > .wx-result-trim');
            if (calculated && !existing && !panel.matches('button,a')) {
                const bonus = palette[(i + 2) % palette.length];
                const pair = bonus === 'snowman' && studio.dataset.page === 'vectors' && panel.matches('.worked-paper');
                const trim = document.createElement(
                    pair || ['gifts', 'baubles', 'lanterns', 'candles', 'stars'].includes(bonus)
                        ? 'span'
                        : 'button'
                );
                if (trim.tagName === 'BUTTON') trim.type = 'button';
                trim.className = 'wx-trim wx-result-trim' + (pair ? ' wx-snowman-pair' : '');
                trim.dataset.kind = bonus;
                trim.setAttribute('aria-label', tr('Celebrate the result', 'Ăn mừng kết quả'));
                addTrimArt(trim, bonus);
                trim.onclick = (e) => {
                    e.stopPropagation();
                    touchTrim(trim, bonus);
                };
                panel.append(trim);
                panel.classList.add('wx-decorated-result');
            } else if (!calculated && existing) {
                existing.remove();
                panel.classList.remove('wx-decorated-result');
            }
        });
    }
    function refreshDecorations() {
        if (!decorationFrame) decorationFrame = requestAnimationFrame(decorate);
    }
    const decorationObserver = new MutationObserver(refreshDecorations);
    decorationObserver.observe(studio, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['data-page', 'data-calculated']
    });
    refreshDecorations();
    const flightLayer = document.createElement('div');
    flightLayer.className = 'wx-flight-layer';
    flightLayer.setAttribute('aria-hidden', 'true');
    banner.append(flightLayer);
    let flightTimer, flight, trailTimer, flightAnimation;
    function stopFlight() {
        clearInterval(trailTimer);
        flightAnimation?.cancel();
        flightAnimation = null;
        flight?.remove();
        flight = null;
        banner.querySelectorAll('.wx-trail-star').forEach((el) => el.remove());
    }
    function trail() {
        if (!flight?.isConnected || document.hidden) return;
        const r = flight.getBoundingClientRect(),
            base = flightLayer.getBoundingClientRect();
        const x = r.left - base.left + r.width * 0.18,
            y = r.top - base.top + r.height * 0.55;
        if (x < 0 || x > base.width) return;
        const star = document.createElement('span');
        star.className = 'wx-trail-star';
        const size = 5 + Math.random() * 9;
        star.style.cssText =
            'left:' + x + 'px;top:' + y + 'px;width:' + size + 'px;height:' + size + 'px';
        flightLayer.append(star);
        const dx = -22 - Math.random() * 38,
            dy = 55 + Math.random() * 65;
        star.animate(
            [
                { transform: 'translate(-50%,-50%) rotate(0deg) scale(.55)', opacity: 0.95 },
                {
                    transform:
                        'translate(' +
                        dx * 0.45 +
                        'px,' +
                        dy * 0.35 +
                        'px) rotate(135deg) scale(1.1)',
                    opacity: 1,
                    offset: 0.4
                },
                {
                    transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(360deg) scale(.25)',
                    opacity: 0
                }
            ],
            { duration: 950 + Math.random() * 750, easing: 'ease-in' }
        ).onfinish = () => star.remove();
    }
    // Suspend the distant scene while the reader works below it.
    const skyObserver = new IntersectionObserver(([entry]) => {
        banner.classList.toggle('wx-away', !entry.isIntersecting);
        if (!entry.isIntersecting) stopFlight();
    });
    skyObserver.observe(banner);
    function pass() {
        if (
            !banner.classList.contains('wx-away') &&
            !document.hidden &&
            !reduce &&
            start === null &&
            !flight?.isConnected
        ) {
            const distance = Math.random();
            flight = document.createElement('div');
            flight.className = 'wx-flight';
            flight.innerHTML = sleigh();
            flightLayer.append(flight);
            // Percent left is relative to the live full-world width; transform
            // percentages are relative to the sleigh itself. Resizing/zooming
            // mid-flight therefore never uses a stale pixel destination.
            flight.style.width = 12 + distance * 10 + '%';
            flight.style.top = 7 + Math.random() * 23 + '%';
            const path = [
                { left: '0%', transform: 'translate(-112%,0)', offset: 0 },
                { left: '50%', transform: 'translate(-51%,-12%)', offset: 0.5 },
                { left: '100%', transform: 'translate(12%,0)', offset: 1 }
            ];
            const obj = flight;
            trailTimer = setInterval(trail, 85);
            flightAnimation = obj.animate(path, {
                duration: 6500 + Math.random() * 2900 - distance * 650,
                easing: 'linear'
            });
            flightAnimation.onfinish = () => {
                clearInterval(trailTimer);
                obj.remove();
                if (flight === obj) {
                    flight = null;
                    flightAnimation = null;
                }
            };
        }
        flightTimer = setTimeout(pass, 9500 + Math.random() * 10000);
    }
    flightTimer = setTimeout(pass, 4000 + Math.random() * 4000);
    find('.wx-buttons').insertAdjacentHTML(
        'beforeend',
        '<button class="wx-gift" type="button">' + giftLabel + '</button>'
    );
    host.insertAdjacentHTML(
        'beforeend',
        `<div class="wx-bar">
      <button type="button" class="wx-play"></button>
      <button type="button" class="wx-config">${settings}</button>
      <a href="${GITHUB_URL}" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
      <button type="button" class="wx-feedback">${tr('Feedback & bugs', 'Góp ý & báo lỗi')} ↗</button></div>`
    );
    const playButton = find('.wx-play');
    function updateMusic() {
        playButton.textContent = (desk.playing ? '❚❚  ' : '▶  ') + desk.titles[desk.song];
        playButton.setAttribute('aria-pressed', desk.playing);
        const list = find('.wx-dialog select[aria-label]:not([aria-label=Category])');
        if (list) list.value = desk.song;
        const b = find('.wx-pause');
        if (b)
            b.textContent = desk.playing
                ? tr('Pause music', 'Tạm dừng nhạc')
                : tr('Play music', 'Bật nhạc');
    }
    desk.subscribe(updateMusic);
    updateMusic();

    playButton.onclick = () => desk.toggle();
    function autoMusic(e) {
        if (e?.target.closest?.('.wx-play, .wx-pause')) return;
        if (read('musicOn') !== 'off') desk.play();
    }
    document.addEventListener('click', autoMusic, true);
    document.addEventListener('keydown', autoMusic, true);
    autoMusic();

    function openPanel(title, content) {
        dialog.innerHTML = `<button type="button" class="wx-x" aria-label="${tr('Close', 'Đóng')}">x</button><small>${tr('Christmas collection · 2026', 'Bộ sưu tập Giáng sinh · 2026')}</small><h2>${title}</h2>${content}`;
        find('.wx-x').onclick = () => dialog.close();
        if (!dialog.open) dialog.showModal();
    }
    function configure() {
        const slider = (id, title) =>
            `<label>${title} <output>${desk[id]}%</output><input data-id="${id}" type="range" min="0" max="100" value="${desk[id]}"></label>`;
        openPanel(
            settings,
            `
        <select aria-label="${tr('Track', 'Bản nhạc')}">${desk.titles.map((n, i) => '<option value="' + i + '">' + n + '</option>').join('')}</select>
        ${slider('music', tr('Background music', 'Nhạc nền'))}
        ${slider('effects', tr('Sound effects', 'Hiệu ứng âm thanh'))}
        <button type="button" class="wx-pause"></button> <button type="button" class="wx-test">${tr('Test bell', 'Thử chuông')}</button>
        <p>${tr('The playlist is shuffled at the start of each visit and loops. Set either slider to zero to mute it.', 'Danh sách nhạc được xáo trộn khi mở website và phát lặp vòng. Kéo từng thanh về 0 để tắt kênh đó.')}</p>`
        );
        find('select').onchange = (e) => desk.change(e.target.value);
        dialog.querySelectorAll('input').forEach(
            (el) =>
                (el.oninput = () => {
                    desk.volume(el.dataset.id, el.value);
                    el.previousElementSibling.textContent = el.value + '%';
                })
        );
        find('.wx-test').onclick = () => {
            desk.unlock();
            desk.cue('bell');
        };
        find('.wx-pause').onclick = () => desk.toggle();
        updateMusic();
    }
    find('.wx-config').onclick = configure;
    window.addEventListener('las-audio', configure);
    find('.wx-feedback').onclick = () => window.open(FORM_URL, '_blank', 'noopener');
    function gift() {
        finish();
        desk.unlock();
        desk.cue('gift');
        openPanel(
            tr('A snowflake of your own', 'Bông tuyết của riêng bạn'),
            `
        <p>${tr('Make a keepsake by changing the angle and symmetry of your snowflake.', 'Tạo tấm thiệp kỷ niệm bằng cách thay đổi góc quay và số nhánh đối xứng.')}</p>
        <div class="wx-card"><canvas class="wx-card-canvas" width="1200" height="720" aria-label="${tr('Snowflake postcard preview', 'Xem trước thiệp bông tuyết')}"></canvas></div>
        <label>${tr('Rotation angle', 'Góc quay')} <output></output><input type="range" min="0" max="360" value="30"></label>
        <label>${tr('Branches', 'Số nhánh')} <output></output><input type="range" min="4" max="12" value="6"></label>
        <div class="wx-formula"></div>
        <p>${tr('The crystal is unchanged by rotation through 360° divided by its number of branches.', 'Tinh thể không đổi khi quay một góc bằng 360° chia cho số nhánh.')}</p>
        <button type="button" class="wx-download">${tr('Save PNG', 'Tải PNG')}</button> <button type="button" class="wx-return">${tr('Back to gifts', 'Quay lại quà tặng')}</button>`
        );
        const [angle, arms] = dialog.querySelectorAll('input');
        const card = find('.wx-card-canvas');
        const render = () => {
            const deg = +angle.value,
                n = +arms.value,
                rad = (deg * Math.PI) / 180;
            angle.previousElementSibling.textContent = deg + '°';
            arms.previousElementSibling.textContent = n;
            const f = (v) => (Math.abs(v) < 0.0001 ? '0.00' : v.toFixed(2));
            const c = f(Math.cos(rad)),
                s = f(Math.sin(rad));
            find('.wx-formula').innerHTML =
                'R(' +
                deg +
                '°) = <span>[ ' +
                c +
                ' &nbsp; ' +
                f(-Math.sin(rad)) +
                ' ]<br>[ ' +
                s +
                ' &nbsp; ' +
                c +
                ' ]</span>';
            const g = card.getContext('2d');
            g.fillStyle = '#f1eadb';
            g.fillRect(0, 0, 1200, 720);
            g.strokeStyle = '#b6a17b';
            g.lineWidth = 2;
            g.strokeRect(30, 30, 1140, 660);
            g.strokeStyle = '#40584b';
            g.lineWidth = 4;
            g.strokeRect(42, 42, 1116, 636);
            g.fillStyle = '#a14e4c';
            g.fillRect(639, 164, 96, 5);
            g.save();
            g.translate(346, 360);
            g.rotate(rad);
            g.strokeStyle = '#39675d';
            g.lineCap = 'round';
            g.lineJoin = 'round';
            g.lineWidth = 7;
            for (let i = 0; i < n; i++) {
                g.save();
                g.rotate((i * Math.PI * 2) / n);
                g.beginPath();
                g.moveTo(0, 0);
                g.lineTo(0, -211);
                for (const [y, w] of [
                    [-158, 30],
                    [-112, 49],
                    [-67, 26]
                ]) {
                    g.moveTo(-w, y - 32);
                    g.lineTo(0, y);
                    g.lineTo(w, y - 32);
                }
                g.stroke();
                g.fillStyle = '#ad8450';
                g.beginPath();
                g.arc(0, -218, 7, 0, Math.PI * 2);
                g.fill();
                g.restore();
            }
            g.restore();
            g.fillStyle = '#40584b';
            g.font = '600 23px system-ui, sans-serif';
            g.fillText('LINEAR ALGEBRA STUDIO', 638, 128);
            g.font = 'italic 72px Georgia, serif';
            g.fillText(tr('Merry', 'Giáng sinh'), 632, 275);
            g.font = 'italic 79px Georgia, serif';
            g.fillText(tr('Christmas!', 'an lành!'), 632, 358);
            g.font = '27px system-ui, sans-serif';
            g.fillText('R(' + deg + '°) · ' + n + ' ' + tr('branches', 'nhánh'), 639, 444);
            g.strokeStyle = '#b6a17b';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(639, 496);
            g.lineTo(1103, 496);
            g.stroke();
            g.font = '23px system-ui, sans-serif';
            g.fillText('Sunny Nguyen · 2026', 639, 548);
            g.font = '20px system-ui, sans-serif';
            g.fillText(
                tr('Thank you for growing with LAS.', 'Cảm ơn bạn đã đồng hành cùng LAS.'),
                639,
                587
            );
        };
        angle.oninput = arms.oninput = render;
        render();
        find('.wx-return').onclick = () => find('.wx-gift').click();
        find('.wx-download').onclick = () =>
            card.toBlob((blob) => {
                if (!blob) return;
                const url = URL.createObjectURL(blob),
                    a = document.createElement('a');
                a.href = url;
                a.download = 'LAS-Christmas-' + angle.value + '-' + arms.value + '.png';
                a.click();
                setTimeout(() => URL.revokeObjectURL(url), 5000);
            }, 'image/png');
    }
    find('.wx-gift').onclick = () => {
        finish();
        desk.unlock();
        desk.cue('gift');
        openPanel(
            tr('Under the tree', 'Dưới cây thông'),
            `
          <p>${tr('A little Christmas gift as a token of thanks from Sunny. You can claim your commemorative gift and explore the learning materials below.', 'Một món quà Giáng sinh nho nhỏ như lời cảm ơn từ Sunny. Bạn có thể nhận quà kỷ niệm và khám phá tài liệu học tập dưới đây nhé! ^^')}</p>
          <div class="wx-keepsakes">
            <article class="wx-keepsake"><div class="wx-gift-preview"><img src="${art('LAS-Early-Supporter-2026.png')}" alt="" width="240" height="240"></div>
              <h3>Early Supporter 2026</h3><p>${tr('A printable keepsake for your support.', 'Sticker kỷ niệm dành cho người ủng hộ LAS.')}</p>
              <a class="wx-gift-link" download="LAS-Early-Supporter-2026.png" href="${art('LAS-Early-Supporter-2026.png')}">${tr('Download PNG', 'Tải PNG')}</a></article>
            <article class="wx-keepsake"><div class="wx-gift-preview"><img src="${art('LAS-postcard-preview.png')}" alt="" width="240" height="144"></div>
              <h3>${tr('Snowflake postcard', 'Thiệp bông tuyết')}</h3><p>${tr('Your own mathematically symmetric crystal.', 'Tự thiết kế tinh thể đối xứng của riêng bạn.')}</p>
              <button type="button" class="wx-bonus">${tr('Design postcard', 'Thiết kế thiệp')}</button></article>
          </div><h3 class="wx-learning-title">${tr('Learning resources', 'Tài liệu học tập')}</h3>
          <div class="wx-resource-grid">${resourceGroups.map((group) => `<details class="wx-resource" ${group.id === 'math' ? 'open' : ''}><summary>${tr(group.en, group.vi)}</summary>${group.links.map((link) => `<a class="wx-resource-link" href="${link.url}" target="_blank" rel="noopener noreferrer"><strong>${link.title} <span aria-hidden="true">↗</span></strong><span>${tr(link.en, link.vi)}</span></a>`).join('')}</details>`).join('')}</div>
          <p class="wx-attribution">${tr('Resources link to their original providers. No account or payment is required to open this gift collection.', 'Tài liệu dẫn đến nguồn cung cấp gốc. Không cần tài khoản hay thanh toán để mở bộ quà này.')}</p>`
        );
        find('.wx-bonus').onclick = gift;
    };
    function shedSnow(btn) {
        const box = btn.getBoundingClientRect();
        stage.querySelectorAll('[data-kind=santa]').forEach((g) => {
            const gift = g.getBoundingClientRect();
            if (
                Math.abs(gift.x + gift.width / 2 - box.x - box.width / 2) <
                box.width * 0.88 + gift.width * 0.5
            )
                g.style.setProperty(
                    '--pack',
                    Math.min(32, (parseFloat(g.style.getPropertyValue('--pack')) || 0) + 10) + '%'
                );
        });
        if (reduce) return;
        const r = btn.parentElement.getBoundingClientRect(),
            base = stage.getBoundingClientRect();
        for (let i = 0; i < 34; i++) {
            const flake = document.createElement('span');
            flake.className = 'wx-tree-flake';
            flake.style.left = r.left - base.left + r.width * (0.17 + Math.random() * 0.66) + 'px';
            flake.style.top = r.top - base.top + r.height * (0.1 + Math.random() * 0.6) + 'px';
            stage.append(flake);
            const dy =
                Math.max(12, r.bottom - base.top - parseFloat(flake.style.top)) + r.height * 0.11;
            const dx = (Math.random() - 0.5) * r.width * 0.85;
            flake.animate(
                [
                    { transform: 'translate(0,0)', opacity: 1 },
                    { transform: `translate(${dx}px,${dy}px)`, opacity: 0 }
                ],
                { duration: 1000 + Math.random() * 650, delay: Math.random() * 180 }
            ).onfinish = () => flake.remove();
        }
    }
    function attachHitMask(btn) {
        if (['santa', 'deer'].includes(btn.dataset.kind)) return () => true;
        const image = btn.querySelector('img');
        let mask, width, height;
        function readAlpha() {
            try {
                const c = document.createElement('canvas');
                width = c.width = image.naturalWidth;
                height = c.height = image.naturalHeight;
                if (!width || !height) return;
                const g = c.getContext('2d', { willReadFrequently: true });
                g.drawImage(image, 0, 0);
                mask = g.getImageData(0, 0, width, height).data;
            } catch {
                mask = null;
            }
        }
        if (image.complete) readAlpha();
        else image.addEventListener('load', readAlpha, { once: true });
        return (e) => {
            // Keyboard activation remains accessible. Pointer events must hit
            // a nontransparent image pixel, not just the bounding rectangle.
            if (e.type === 'click' && e.detail === 0) return true;
            if (!mask) return false;
            const r = btn.getBoundingClientRect();
            const x = Math.floor(((e.clientX - r.left) / r.width) * width),
                y = Math.floor(((e.clientY - r.top) / r.height) * height);
            return (
                x >= 0 && x < width && y >= 0 && y < height && mask[(y * width + x) * 4 + 3] > 35
            );
        };
    }
    host.querySelectorAll('.wx-map-item button').forEach((btn) => {
        const hit = attachHitMask(btn);
        btn.addEventListener(
            'pointermove',
            (e) => {
                const on = hit(e);
                btn.parentElement.classList.toggle('wx-hit', on);
                // Hover is a highlight only. Chimney smoke is click-activated.
            },
            { passive: true }
        );
        btn.addEventListener('pointerleave', () => btn.parentElement.classList.remove('wx-hit'));
        btn.onclick = (e) => {
            if (!hit(e)) return;

            const k = btn.dataset.kind;
            if (k === 'lamp') {
                btn.parentElement.classList.toggle('wx-lamp-lit');
                fx.toggle(btn, false);
                return;
            }
            desk.unlock().then((ok) => {
                if (ok)
                    desk.cue(
                        k === 'bell'
                            ? 'bell'
                            : k === 'pine' || k === 'tree' || k === 'house'
                              ? 'tree'
                              : k === 'deer'
                                ? 'deer'
                                : 'gift'
                    );
            });
            if (k === 'deer') {
                if (!reduce)
                    btn.querySelector('.deer-head').animate(
                        [
                            { transform: 'rotate(0deg)' },
                            { transform: 'rotate(-18deg)' },
                            { transform: 'rotate(0deg)' }
                        ],
                        { duration: 750 }
                    );
                return;
            }
            if (k === 'house') {
                chimney(btn);
                return;
            }

            if (k === 'road') {
                if (!reduce)
                    btn.querySelector('img').animate(
                        [
                            { filter: 'brightness(1)' },
                            { filter: 'brightness(1.18)' },
                            { filter: 'brightness(1)' }
                        ],
                        { duration: 850 }
                    );
                return;
            }
            if (k === 'tree' || k === 'pine') shedSnow(btn);
            if (k === 'santa') {
                fx.open(btn, true);
                return;
            }
            fx.swing(btn.parentElement, k !== 'bell');
        };
    });

    const canvas = host.querySelector('canvas'),
        ctx = canvas.getContext('2d');
    canvas.className = 'wx-viewport-snow';
    document.body.append(canvas);
    const show = host.querySelector('.wx-show'),
        sled = host.querySelector('.wx-sled');
    let width = 0,
        height = 0,
        frame,
        start = null,
        fired = new Set(),
        last = 0,
        introSoundPlayed = false,
        silentShow = false,
        flakeScale = 1,
        pixelRatio = 1;
    let flakes = [];
    const createFlake = () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random(),
        vx: 0,
        vy: 0,
        turn: Math.random() * 6
    });
    const mouse = { x: -500, y: -500, t: 0, vx: 0, vy: 0 };
    function wind(e) {
        const t = performance.now(),
            dt = Math.max(8, t - mouse.t);
        mouse.vx =
            dt > 110 ? 0 : Math.max(-1700, Math.min(1700, ((e.clientX - mouse.x) * 1000) / dt));
        mouse.vy =
            dt > 110 ? 0 : Math.max(-1700, Math.min(1700, ((e.clientY - mouse.y) * 1000) / dt));
        Object.assign(mouse, { x: e.clientX, y: e.clientY, t });
    }
    window.addEventListener('pointermove', wind, { passive: true });
    const bursts = Array.from({ length: 6 }, (_, i) => [
        -Math.PI / 2 + (i * Math.PI) / 3,
        0.86 + i * 0.24,
        i % 4
    ]);
    function resize() {
        const previousWidth = width,
            previousHeight = height;
        width = Math.max(1, window.innerWidth);
        height = Math.max(1, window.innerHeight);
        pixelRatio = window.devicePixelRatio || 1;
        const scale = Math.min(2, pixelRatio);
        // Keep visible flakes evenly distributed even when the browser is zoomed far out.
        flakeScale = Math.max(1, 1 / Math.max(0.2, Math.min(1, pixelRatio)));
        const count = Math.max(
            95,
            Math.min(420, Math.round((width * height) / (12500 * flakeScale * flakeScale)))
        );
        if (previousWidth && previousHeight)
            for (const f of flakes) {
                f.x = (f.x / previousWidth) * width;
                f.y = (f.y / previousHeight) * height;
            }
        if (flakes.length > count) flakes.length = count;
        while (flakes.length < count) flakes.push(createFlake());
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    }
    function finish() {
        start = null;
        show.hidden = true;
        canvas.hidden = !snow;
        fired.clear();
        ctx.clearRect(0, 0, width, height);
    }
    function draw(now) {
        frame = 0;
        if (document.hidden) return;
        if (
            width !== window.innerWidth ||
            height !== window.innerHeight ||
            pixelRatio !== (window.devicePixelRatio || 1)
        )
            resize();
        if (now - last < 30) {
            schedule();
            return;
        }
        const dt = Math.min(0.055, (now - last) / 1000);
        last = now;
        const dark = studio.dataset.theme === 'dark';
        ctx.clearRect(0, 0, width, height);
        if (snow) {
            const gust = Math.exp(-Math.max(0, now - mouse.t) / 220);
            for (const f of flakes) {
                const dx = f.x - mouse.x,
                    dy = f.y - mouse.y,
                    r = Math.hypot(dx, dy) || 0.01;
                const push = Math.max(0, 1 - r / 55) * 1750,
                    air = gust * Math.max(0, 1 - r / 210) ** 2;
                f.vx = (f.vx + dt * ((dx / r) * push + mouse.vx * air * 1.95)) * Math.exp(-dt * 3);
                f.vy = (f.vy + dt * ((dy / r) * push + mouse.vy * air * 1.95)) * Math.exp(-dt * 3);
                f.x =
                    (((f.x + dt * (f.vx + 14 * flakeScale * Math.sin(now / 1400 + f.z * 10))) %
                        width) +
                        width) %
                    width;
                f.y =
                    (((f.y + dt * (f.vy + (21 + 42 * f.z) * flakeScale)) % height) + height) %
                    height;
                f.turn += dt * (0.45 + f.vx * 0.025);
                const { x, y, z } = f;
                ctx.globalAlpha =
                    (0.45 + z * 0.55) * (y < 290 || x < 35 || x > width - 35 ? 1 : 0.33);
                ctx.save();
                ctx.translate(x, y);
                ctx.rotate(f.turn);
                ctx.scale(flakeScale, flakeScale);
                if (z > 0.72) {
                    ctx.beginPath();
                    for (let j = 0; j < 6; j++) {
                        ctx.rotate(Math.PI / 3);
                        ctx.moveTo(0, 0);
                        ctx.lineTo(0, 7);
                        ctx.moveTo(-2, 5);
                        ctx.lineTo(0, 3);
                        ctx.lineTo(2, 5);
                    }
                    if (!dark) {
                        ctx.strokeStyle = '#5796ae';
                        ctx.lineWidth = 2;
                        ctx.stroke();
                    }
                    ctx.strokeStyle = 'white';
                    ctx.lineWidth = 1.25;
                    ctx.stroke();
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, 1 + z * 2, 0, Math.PI * 2);
                    ctx.fillStyle = '#fff';
                    ctx.fill();
                    if (!dark) {
                        ctx.strokeStyle = '#5197ba';
                        ctx.stroke();
                    }
                }
                ctx.restore();
            }
            ctx.globalAlpha = 1;
        }
        if (start !== null) {
            const t = (now - start) / 1000;
            if (t >= 6.3) {
                finish();
                schedule();
                return;
            }
            ctx.save();
            ctx.globalAlpha = Math.min(1, t * 4, (6.3 - t) * 1.5);
            ctx.fillStyle = dark ? '#06132e55' : '#12325877';
            ctx.fillRect(0, 0, width, height);
            ctx.restore();
            if (t < 0.8) {
                ctx.save();
                ctx.translate(width * 0.5, height * 0.38);
                ctx.rotate(t * 1.55 - 0.97);
                ctx.shadowBlur = 30;
                ctx.shadowColor = '#ffbc38';
                ctx.fillStyle = '#ffdf72';
                ctx.globalAlpha = Math.min(1, (0.8 - t) * 6);
                ctx.beginPath();
                for (let i = 0; i < 10; i++) {
                    const r = (i % 2 ? 0.46 : 1) * Math.min(width * 0.2, 96) * Math.min(1, t * 2);
                    ctx.lineTo(Math.sin((i * Math.PI) / 5) * r, -Math.cos((i * Math.PI) / 5) * r);
                }
                ctx.fill();
                ctx.restore();
            }
            for (const [position, delay, c] of bursts) {
                const age = t - delay;
                if (age < 0 || age > 1.65) continue;
                if (!fired.has(delay)) {
                    if (!silentShow) desk.cue('boom');
                    fired.add(delay);
                }
                const ring = Math.min(width, height) * 0.27;
                ctx.save();
                ctx.translate(
                    width * 0.5 + Math.cos(position) * ring,
                    height * 0.38 + Math.sin(position) * ring
                );
                ctx.globalAlpha = (1 - age / 1.65) ** 1.4;
                ctx.lineWidth = 2.6;
                ctx.lineCap = 'round';
                for (let i = 0; i < 72; i++) {
                    const angle = (i * Math.PI) / 18;
                    const v =
                        Math.min(155, Math.min(width, height) * 0.19) *
                        (0.48 + (0.52 * (i % 7)) / 6);
                    ctx.strokeStyle = i % 3 ? colors[c] : '#fff9dc';
                    ctx.beginPath();
                    for (const u of [age, Math.max(0, age - 0.125)]) {
                        const r = v * (1 - Math.exp(-2.6 * u));
                        ctx.lineTo(
                            r * Math.cos(angle + u * 1.85),
                            r * Math.sin(angle + u * 1.85) + 66 * u * u
                        );
                    }
                    ctx.stroke();
                }
                ctx.restore();
            }
            const p = (t - 1.35) / 4.9;
            sled.style.transform =
                'translate3d(' +
                ((width + sled.clientWidth) * p - sled.clientWidth) +
                'px,' +
                height * (0.49 - 0.22 * p + 0.045 * Math.sin(9 * p)) +
                'px,0) rotate(' +
                (-5 + 4 * Math.cos(p * 9)) +
                'deg)';
        }
        schedule();
    }
    function schedule() {
        if (!frame && !document.hidden && (snow || start !== null))
            frame = requestAnimationFrame(draw);
    }
    const choice = find('.wx-welcome-choice');
    let autoPending = false,
        alive = true;
    function rememberWelcome() {
        welcomed = true;
        try {
            sessionStorage.setItem(key + 'welcome-panorama', 'yes');
        } catch {}
    }
    function startShow(silent = false, fromGift = false) {
        if (document.hidden || !alive) return;
        choice.hidden = true;
        autoPending = false;
        finish();
        stopFlight();
        silentShow = silent;
        start = performance.now() - (fromGift ? 500 : 0);
        introSoundPlayed = false;
        if (!silent) introSound();
        rememberWelcome();
        sled.style.transform = 'translateX(-110%)';
        show.hidden = false;
        canvas.hidden = false;
        schedule();
    }
    function play() {
        // Called from a trusted click. Resume immediately, then begin visual
        // and sound together only once the context reports that it is running.
        if (document.hidden) return;
        if (!desk.effects) {
            startShow(true);
            return;
        }
        Promise.race([
            desk.unlock(),
            new Promise((resolve) => setTimeout(() => resolve(false), 900))
        ]).then((ok) => {
            if (ok || desk.audible()) startShow(false);
            else if (alive) {
                choice.hidden = false;
                autoPending = false;
            }
        });
    }
    function label() {
        toggle.textContent = snow ? tr('Pause snow', 'Tắt tuyết') : tr('Let it snow', 'Bật tuyết');
        canvas.hidden = !snow && start === null;
    }
    function auto() {
        let seen = welcomed;
        try {
            seen = seen || sessionStorage.getItem(key + 'welcome-panorama') === 'yes';
        } catch {}
        if (!document.hidden && !dialog.open && !reduce && !seen && !autoPending) {
            if (!desk.effects) {
                startShow(true);
                return;
            }
            autoPending = true;
            // A previously activated countdown context starts immediately.
            // An unactivated browser may leave resume() pending indefinitely;
            // show the choice rather than consume the welcome silently.
            const attempt = desk.unlock();
            Promise.race([
                attempt,
                new Promise((resolve) => setTimeout(() => resolve(false), 350))
            ]).then((ok) => {
                if (!alive || welcomed) return;
                if (ok || desk.audible()) startShow(false);
                else {
                    choice.hidden = false;
                    autoPending = false;
                }
            });
        }
        schedule();
    }
    find('.wx-welcome-sound').onclick = play;
    find('.wx-welcome-silent').onclick = () => startShow(true);
    function escape(e) {
        if (e.key === 'Escape') finish();
    }
    replay.onclick = () => {
        play();
        label();
    };
    toggle.onclick = () => {
        snow = !snow;
        if (snow) {
            desk.unlock();
            desk.cue('snow');
        }
        save('snow', snow ? 'on' : 'off');
        label();
        schedule();
    };
    skip.onclick = finish;
    window.addEventListener('resize', resize);
    window.visualViewport?.addEventListener('resize', resize);
    window.addEventListener('keydown', escape);
    function introSound() {
        if (introSoundPlayed || !desk.audible()) return;
        introSoundPlayed = true;
        desk.cue('starshine');
        desk.cue('bell');
    }
    function firstGesture() {
        if (!desk.audible()) desk.unlock().catch(() => {});
    }
    window.addEventListener('pointerdown', firstGesture, { once: true, passive: true });
    window.addEventListener('keydown', firstGesture, { once: true });
    document.addEventListener('visibilitychange', auto);
    resize();
    label();
    const timer = setTimeout(auto, 150);
    return () => {
        skyObserver.disconnect();
        alive = false;
        decorationObserver.disconnect();
        rowSizeBadge?.remove();
        fx.clear();
        sky?.replaceChildren();
        studio.querySelector('.wx-sidebar-trim')?.remove();
        cancelAnimationFrame(decorationFrame);
        for (const panel of decorations) {
            panel.querySelectorAll(':scope > .wx-trim').forEach((el) => el.remove());
            panel.classList.remove('wx-decorated', 'wx-decorated-result', 'wx-header-trim');
            delete panel.dataset.wxDecor;
        }
        canvas.remove();
        clearTimeout(flightTimer);
        stopFlight();
        window.removeEventListener('pointermove', wind);
        clearTimeout(timer);
        cancelAnimationFrame(frame);
        finish();
        window.removeEventListener('resize', resize);
        window.visualViewport?.removeEventListener('resize', resize);
        window.removeEventListener('keydown', escape);
        window.removeEventListener('pointerdown', firstGesture);
        window.removeEventListener('keydown', firstGesture);
        document.removeEventListener('visibilitychange', auto);
        document.removeEventListener('click', autoMusic, true);
        document.removeEventListener('keydown', autoMusic, true);
        desk.subscribe(() => {});
        dispose = setTimeout(() => {
            desk.close();
            shared = null;
        }, 100);
        host.replaceChildren();
    };
}
