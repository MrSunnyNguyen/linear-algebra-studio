// Anchors use the original panorama's 1600 × 365 drawing space.
// x and y mark the centre of the base; height sets the perspective.

const trees = [
    [88, 296, 81], // pine-back-0
    [263, 284, 55], // pine-back-1
    [440, 282, 75], // pine-back-2
    [684, 282, 69], // pine-back-3
    [913, 290, 106], // pine-back-4
    [1287, 283, 80], // pine-back-5
    [1478, 289, 96], // pine-back-6

    [39, 325, 153], // pine-near-0
    [300, 317, 74], // pine-near-1
    [627, 312, 99], // pine-near-2
    [903, 310, 64], // pine-near-3
    [1570, 343, 128], // pine-near-4
    [1448, 303, 69] // pine-near-5
];

const snowmen = [
    [108, 319, 36],
    [464, 299, 26],
    [709, 361, 49],
    [1291, 307, 30],
    [1407, 361, 40]
];

const lamps = [
    [213, 320, 42],
    [332, 302, 28],
    [501, 302, 35],
    [755, 318, 39],
    [974, 318, 31],
    [1088, 340, 47],
    [1431, 319, 37]
];
// Each drawing is 120 × 110. The last three values locate the flue and porch.
const homes = [
    [161, 307, 86, 81, 18, 36],
    [377, 290, 66, 34, 28, 79],
    [548, 300, 79, 89, 6, 44],
    [812, 297, 105, 38, 14, 83],
    [1029, 309, 106, 86, 13, 41],
    [1360, 298, 91, 35, 21, 80]
];

function place(item, x, y, height, ratio = (item.w * 1600) / (item.h * 365)) {
    const width = height * ratio;
    return {
        ...item,
        x: (x - width / 2) / 16,
        y: (y - height) / 3.65,
        w: width / 16,
        h: height / 3.65
    };
}

export function villageLayout(items) {
    return items
        .map((item) => {
            const index = Number(item.id.split('-').pop());
            switch (item.kind) {
                case 'house': {
                    const [x, y, h, cx, cy] = homes[index];
                    const house = place(item, x, y, h, 120 / 110);
                    return {
                        ...house,
                        art: 'home-' + index,
                        clip: 'none',
                        chimney: [house.x + (cx * house.w) / 120, house.y + (cy * house.h) / 110]
                    };
                }

                case 'bell': {
                    const [x, y, h, , , door] = homes[index];
                    return place(
                        item,
                        x + ((door - 60) * h) / 110,
                        y - (28 * h) / 110,
                        (8 * h) / 110
                    );
                }
                case 'pine':
                    return place(item, ...trees[index + (item.id.includes('near') ? 7 : 0)]);

                case 'tree': {
                    const cleanTree = items.find((t) => t.id === 'pine-near-0');

                    const height = (item.w * cleanTree.h) / cleanTree.w;

                    return {
                        ...item,
                        y: item.y + item.h - height,
                        h: height,
                        clip: cleanTree.clip
                    };
                }

                case 'lamp':
                    return place(item, ...lamps[index]);
                case 'man':
                    return place(item, ...snowmen[index]);
                case 'deer':
                    return place(item, 1500, 355, 64, 102 / 94);
                case 'road':
                    return {
                        ...item,
                        x: 0,
                        y: 0,
                        w: 100,
                        h: 100,
                        clip: 'inset(77% 0 0 0)',
                        art: 'lane'
                    };

                case 'santa': {
                    const positions = [
                        [1110, 360, 35], // present-0
                        [1150, 360, 40], // present-1
                        [1240, 360, 32], // present-2
                        [1280, 360, 31] // present-3
                    ];

                    const [x, y, h] = positions[index];

                    return place(item, x, y, h);
                }
                default:
                    return item;
            }
        })
        .concat(
            [
                [72, 320, 18],
                [88, 320, 18],
                [596, 307, 17],
                [651, 310, 16],
                [1527, 344, 20],
                [1549, 346, 16]
            ].map(([x, y, h], i) =>
                place(
                    {
                        id: 'extra-' + i,
                        kind: 'santa',
                        clip: 'none'
                    },
                    x,
                    y,
                    h,
                    1
                )
            )
        )
        .concat(
            [
                [600, 360, 48],
                [410, 360, 40],
                [1000, 360, 42]
            ].map(([x, y, h], i) =>
                place(
                    {
                        id: 'reindeer-' + (i + 1),
                        kind: 'deer',
                        clip: 'none'
                    },
                    x,
                    y,
                    h,
                    102 / 94
                )
            )
        );
}

// Cars share the house coordinate system. Snow on the glass marks parked cars.
export function driveways() {
    const paint = ['#8d4641', '#417172', '#c48a47', '#435974', '#527965', '#88536b'];
    return (
        '<svg class="driveways" viewBox="0 0 1600 365" aria-hidden="true">' +
        homes
            .map(([x, y, h, , , door], i) => {
                const a = x + ((door - 60) * h) / 110,
                    b = y - (5 * h) / 110;
                const [cx, cy] = [
                    [186, 316],
                    [364, 301],
                    [526, 310],
                    [785, 311],
                    [1055, 319],
                    [1331, 309]
                ][i];
                const used = i % 2 === 0,
                    k = h / 110,
                    roof = [9, 5, 13, 8, 6, 11][i],
                    tail = [26, 29, 26, 24, 31, 28][i];
                const track = used
                    ? Array.from({ length: 9 }, (_, j) => {
                          const t = j / 10;
                          return (
                              '<ellipse cx="' +
                              (a + (cx - a) * t) +
                              '" cy="' +
                              (b + (cy - b) * t + (j % 2) * 2) +
                              '" rx="1.2" ry=".7" fill="#92acbb"/>'
                          );
                      }).join('')
                    : '';
                return (
                    track +
                    `<g transform="translate(${cx} ${cy}) scale(${k}) translate(-19 -17)">
    <ellipse cx="19" cy="17" rx="22" ry="2.2" fill="#9eb6c5" opacity=".6"/>
    <path fill="${paint[i]}" d="M0 14V8L${roof} 1H${tail}L33 7Q41 7 39 15H1Z"/>
    <path fill="#294554" d="M4 7L${roof + 1} 2H${tail - 1}L31 7Z"/><path stroke="${paint[i]}" d="M18 2V8"/>
    <path stroke="#fff0bc" stroke-width="2" d="M35 10h4"/>
    <g stroke="#344455" stroke-width="2.6" fill="#a1b6bd"><circle cx="8" cy="15" r="2.6"/><circle cx="31" cy="15" r="2.6"/></g>
    <path fill="#fafeff" d="M${roof - 2} 2Q${roof} -3 18 -1T${tail + 2} 2Z${used ? '' : ' M0 10Q4 5 7 2L29 1L34 6Q42 6 40 11L29 10Q26 14 19 10T0 12Z'}"/>
   </g>`
                );
            })
            .join('') +
        '</svg>'
    );
}
