import type { Hymn } from "./types";

export const hymns: Hymn[] = [
    {
        id: 1,
        number: "01",
        category: "processional",
        categoryLabel: "Processional",
        title: "Great Is Thy Faithfulness",
        author: "Thomas O. Chisholm (1923)",
        accent: "primary",
        sections: [
            {
                type: "verse", number: 1, lines: [
                    "Great is Thy faithfulness, O God my Father,",
                    "There is no shadow of turning with Thee;",
                    "Thou changest not, Thy compassions, they fail not;",
                    "As Thou hast been Thou forever wilt be.",
                ]
            },
            {
                type: "chorus", label: "Refrain / Chorus", lines: [
                    "Great is Thy faithfulness! Great is Thy faithfulness!",
                    "Morning by morning new mercies I see;",
                    "All I have needed Thy hand hath provided—",
                    "Great is Thy faithfulness, Lord, unto me!",
                ]
            },
            {
                type: "verse", number: 2, lines: [
                    "Summer and winter, and springtime and harvest,",
                    "Sun, moon and stars in their courses above,",
                    "Join with all nature in manifold witness",
                    "To Thy great faithfulness, mercy and love.",
                ]
            },
            {
                type: "verse", number: 3, lines: [
                    "Pardon for sin and a peace that endureth,",
                    "Thine own dear presence to cheer and to guide;",
                    "Strength for today and bright hope for tomorrow,",
                    "Blessings all mine, with ten thousand beside!",
                ]
            },
        ],
    },
    {
        id: 2,
        number: "02",
        category: "praise",
        categoryLabel: "Rejoicing",
        title: "O Happy Day That Fixed My Choice",
        author: "Philip Doddridge (1755)",
        accent: "secondary",
        sections: [
            {
                type: "verse", number: 1, lines: [
                    "O happy day that fixed my choice",
                    "On Thee, my Savior and my God!",
                    "Well may this glowing heart rejoice,",
                    "And tell its raptures all abroad.",
                ]
            },
            {
                type: "chorus", label: "Refrain / Chorus", lines: [
                    "Happy day, happy day, when Jesus washed my sins away!",
                    "He taught me how to watch and pray, and live rejoicing ev'ry day;",
                    "Happy day, happy day, when Jesus washed my sins away!",
                ]
            },
            {
                type: "verse", number: 2, lines: [
                    "'Tis done, the great transaction's done;",
                    "I am my Lord's, and He is mine;",
                    "He drew me, and I followed on,",
                    "Charmed to confess the voice divine.",
                ]
            },
            {
                type: "verse", number: 3, lines: [
                    "Now rest, my long-divided heart,",
                    "Fixed on this blissful center, rest;",
                    "Nor ever from thy Lord depart,",
                    "With Him of ev'ry good possessed.",
                ]
            },
        ],
    },
    {
        id: 3,
        number: "03",
        category: "adoration",
        categoryLabel: "Adoration",
        title: "All Hail the Power of Jesus' Name",
        author: "Edward Perronet (1779)",
        accent: "tertiary",
        sections: [
            {
                type: "verse", number: 1, lines: [
                    "All hail the pow'r of Jesus' Name! Let angels prostrate fall;",
                    "Bring forth the royal diadem, and crown Him Lord of all;",
                    "Bring forth the royal diadem, and crown Him Lord of all.",
                ]
            },
            {
                type: "verse", number: 2, lines: [
                    "Ye chosen seed of Israel's race, ye ransomed from the fall,",
                    "Hail Him who saves you by His grace, and crown Him Lord of all;",
                    "Hail Him who saves you by His grace, and crown Him Lord of all.",
                ]
            },
            {
                type: "verse", number: 3, lines: [
                    "Let ev'ry kindred, ev'ry tribe, on this terrestrial ball,",
                    "To Him all majesty ascribe, and crown Him Lord of all;",
                    "To Him all majesty ascribe, and crown Him Lord of all.",
                ]
            },
            {
                type: "verse", number: 4, lines: [
                    "O that with yonder sacred throng we at His feet may fall!",
                    "We'll join the everlasting song, and crown Him Lord of all;",
                    "We'll join the everlasting song, and crown Him Lord of all!",
                ]
            },
        ],
    },
    {
        id: 4,
        number: "04",
        category: "adoration",
        categoryLabel: "Reverence",
        title: "Immortal, Invisible, God Only Wise",
        author: "Walter Chalmers Smith (1867)",
        accent: "primary",
        sections: [
            {
                type: "verse", number: 1, lines: [
                    "Immortal, invisible, God only wise,",
                    "In light inaccessible hid from our eyes,",
                    "Most blessed, most glorious, the Ancient of Days,",
                    "Almighty, victorious, Thy great Name we praise.",
                ]
            },
            {
                type: "verse", number: 2, lines: [
                    "Unresting, unhasting, and silent as light,",
                    "Nor wanting, nor wasting, Thou rulest in might;",
                    "Thy justice, like mountains, high soaring above",
                    "Thy clouds, which are fountains of goodness and love.",
                ]
            },
            {
                type: "verse", number: 3, lines: [
                    "To all, life Thou givest, to both great and small;",
                    "In all life Thou livest, the true life of all;",
                    "We blossom and flourish like leaves on the tree,",
                    "And wither and perish, but nought changeth Thee.",
                ]
            },
            {
                type: "verse", number: 4, lines: [
                    "Great Father of glory, pure Father of light,",
                    "Thine angels adore Thee, all veiling their sight;",
                    "All laud we would render; O help us to see",
                    "'Tis only the splendor of light hideth Thee!",
                ]
            },
        ],
    },
];