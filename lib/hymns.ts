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
        id: 5,
        number: "02",
        category: "congregational",
        categoryLabel: "Congregational",
        title: "My Hope Is Built on Nothing Less",
        author: "Edward Mote (1834)",
        accent: "secondary",
        sections: [
            {
                type: "verse", number: 1, lines: [
                    "My hope is built on nothing less",
                    "Than Jesus' blood and righteousness;",
                    "I dare not trust the sweetest frame,",
                    "But wholly lean on Jesus' name.",
                ]
            },
            {
                type: "chorus", label: "Refrain", lines: [
                    "On Christ, the solid Rock, I stand;",
                    "All other ground is sinking sand,",
                    "All other ground is sinking sand.",
                ]
            },
            {
                type: "verse", number: 2, lines: [
                    "When darkness veils his lovely face,",
                    "I rest on his unchanging grace;",
                    "In every high and stormy gale,",
                    "My anchor holds within the veil.",
                ]
            },
            {
                type: "verse", number: 3, lines: [
                    "His oath, his covenant, his blood,",
                    "Support me in the whelming flood;",
                    "When all around my soul gives way,",
                    "He then is all my hope and stay.",
                ]
            },
            {
                type: "verse", number: 4, lines: [
                    "When he shall come with trumpet sound,",
                    "Oh, may I then in him be found;",
                    "Dressed in his righteousness alone,",
                    "Faultless to stand before the throne.",
                ]
            },
        ],
    },

    {
        id: 6,
        number: "03",
        category: "processional",
        categoryLabel: "Processional",
        title: "To God Be the Glory",
        author: "Fanny J. Crosby (1872)",
        accent: "tertiary",
        sections: [
            {
                type: "verse", number: 1, lines: [
                    "To God be the glory, great things He hath done;",
                    "So loved He the world that He gave us His Son,",
                    "Who yielded His life an atonement for sin,",
                    "And opened the life-gate that all may go in.",
                ]
            },
            {
                type: "chorus", label: "Refrain", lines: [
                    "Praise the Lord, praise the Lord,",
                    "Let the earth hear His voice!",
                    "Praise the Lord, praise the Lord,",
                    "Let the people rejoice!",
                    "O come to the Father, through Jesus the Son,",
                    "And give Him the glory, great things He hath done.",
                ]
            },
            {
                type: "verse", number: 2, lines: [
                    "O perfect redemption, the purchase of blood,",
                    "To every believer the promise of God;",
                    "The vilest offender who truly believes,",
                    "That moment from Jesus a pardon receives.",
                ]
            },
            {
                type: "verse", number: 3, lines: [
                    "Great things He hath taught us, great things He hath done,",
                    "And great our rejoicing through Jesus the Son;",
                    "But purer, and higher, and greater will be",
                    "Our wonder, our transport, when Jesus we see.",
                ]
            },
        ],
    },
];