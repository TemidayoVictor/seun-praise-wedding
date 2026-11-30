import type { ServiceItem, OfficiatingMinister, PhotographySession } from "./types";

export const officiatingMinisters: OfficiatingMinister[] = [
    { title: "Pastor", name: "D. J. Folaranmi" },
    { title: "Reverend [Prof.]", name: "J. O. Olaniyan" },
    { title: "Pastor", name: "F. Togbe" },
    { title: "Pastor", name: "G. Adeleke" },
    { title: "Pastor", name: "Sunday Oluwanisola" },
];

export const serviceItems: ServiceItem[] = [
    {
        number: "01",
        title: "Opening Prayer",
        by: "Officiating Minister",
        description: "Invocation of the presence and blessing of God upon the solemn assembly.",
    },
    {
        number: "02",
        title: "Processional Hymn",
        by: "All Standing",
        hymn: "Great Is Thy Faithfulness",
        description: "The bridal train, ministers, and the bride make their entrance.",
        variant: "hymn",
    },
    {
        number: "03",
        title: "Praise & Worship",
        by: "Church Choir & Congregation",
        description: "Sacred songs of adoration honoring the majesty and grace of the Almighty.",
    },
    {
        number: "04",
        title: "Congregational Hymn",
        by: "All Standing",
        hymn: "My Hope Is Built on Nothing Less",
        description: "The congregation joins in a hymn of faith and assurance.",
        variant: "hymn",
    },
    {
        number: "05",
        title: "Bible Reading",
        by: "Selected Reader",
        description: "Reading from the Word of God.",
    },
    {
        number: "06",
        title: "The Marriage Ceremony",
        by: "Officiating Minister",
        description: "The sacred covenant exchange — charge, declaration, joining, vows, confession, and blessing.",
        variant: "expanded",
        subItems: [
            {
                label: "A",
                title: "Charge and Exhortation",
                speaker: "Officiating Minister",
                paragraphs: [
                    "Dearly beloved, we are gathered here before God and this congregation to join together in Holy Matrimony, which is an honourable estate established by God before the fall of man, signifying the mystical union honoured and beautified with His presence at the wedding in Cana of Galilee where He performed His first miracle. It is also commanded by Apostle Paul to be of great honour among all men; it is not therefore a thing to be rushed into, or to satisfy our carnal lust and appetites, like brute beasts having no understanding, but reverently, discreetly, advisedly, soberly and in the fear of God, carefully considering the causes for which matrimony was ordained.",
                    "First, it was ordained for remedy against sin and to avoid fornication, that such persons as have not the gift of continence might marry and keep themselves undefiled as members of Christ's body.",
                    "Secondly, it was ordained for procreation of children, to be brought up in the fear and nurture of the Lord and to the praise of His Holy Name.",
                    "Thirdly, it was ordained for mutual relationship, help and comfort that the one ought to have of the other, both in prosperity and adversity — into which Holy Estate these two persons here present come to be joined.",
                ],
            },
            {
                label: "B",
                title: "Pastor's Charge to the Couple",
                speaker: "Officiating Minister",
                note: "The man and the woman shall then stand.",
                paragraphs: [
                    "I require and charge you both, as you will answer at the dreadful day of judgment when the secrets of all hearts shall be disclosed, that if either of you know any impediment why you may not be lawfully joined together in Holy Matrimony, you now have to confess. Be it known to you that finally, if you are joined together against the laid-down principles in the Word of God, you are not joined together by God; and the matrimony is not lawful.",
                ],
            },
            {
                label: "C",
                title: "The Declaration",
                speaker: "Officiating Minister",
                voices: [
                    {
                        who: "To the Groom",
                        text: "Akinpelu John Praise, will you have this woman, Akanbi Oluwaseun Abiola, as your lovely wedded wife and to live together according to God's ordinance in Holy Matrimony? Will you love her, comfort her, honour and keep her in soundness and in health, and forsaking all others, give yourself only unto her, as long as you both shall live?",
                        response: "YES, I will, in Jesus' name.",
                    },
                    {
                        who: "To the Bride",
                        text: "Akanbi Oluwaseun Abiola, will you have this man, Akinpelu John Praise, as your lovely wedded husband, to live together according to God's ordinance in Holy Matrimony? Will you love him, comfort him, honour and keep him in soundness and in health, and forsaking all others, give yourself only unto him, as long as you both shall live?",
                        response: "YES, I will, in Jesus' name.",
                    },
                ],
            },
            {
                label: "D",
                title: "Joining and Blessing",
                speaker: "Officiating Minister",
                paragraphs: [
                    "Who gives this woman to be married to this man?",
                    "The Pastor shall then cause the man, with his hand, to take the woman by the right hand and say after him as follows:",
                ],
            },
            {
                label: "E",
                title: "The Vows",
                note: "The couple shall then hold a new Holy Bible presented by the groom.",
                voices: [
                    {
                        who: "The Groom",
                        text: "I, Akinpelu John Praise, take you, Akanbi Oluwaseun Abiola, to be my lawfully wedded wife, to have and to hold from this day forward, for better for best, for rich for abundance, in soundness and in health, to love and to cherish, till we meet again in heaven, according to God's Holy ordinance; and thereto, I pledge my trust. So help me God. Amen.",
                    },
                    {
                        who: "The Bride",
                        text: "I, Akanbi Oluwaseun Abiola, take you, Akinpelu John Praise, to be my lovely wedded husband, to have and to hold from this day forward, for better for best, for richer for abundance, in soundness and in health, to love and to cherish, till we meet again in heaven, according to God's Holy ordinance; and thereto, I pledge my trust. So help me God. Amen.",
                    },
                ],
            },
            {
                label: "F",
                title: "The Confession & Declaration",
                speaker: "The Couple & Officiating Minister",
                paragraphs: [
                    "The two shall join their right hands together and say: \"Those whom God has joined together, let no man put asunder.\"",
                    "Then the Pastor speaks to the people: For as much as Akinpelu John Praise and Akanbi Oluwaseun Abiola have agreed together in Holy Matrimony, and have witnessed the same before God and this great congregation, and thereto have given and pledged their trust by giving and receiving the Holy Bible — which is the Word of God and an everlasting witness — and by this joining, you are hereby declared as Husband and Wife from today, in the name of the Father, the Son, and the Holy Spirit. Amen.",
                ],
            },
            {
                label: "G",
                title: "Blessing of the Union",
                speaker: "Officiating Minister",
                note: "The couple shall kneel while the Minister prays.",
                paragraphs: [
                    "Galatians 3:13–14 says that Christ hath redeemed us from the curse of the law, being made a curse for us, so that the blessing of Abraham might come on the Gentiles through Jesus Christ, that we might be heirs of the promise of the Spirit.",
                    "1 Peter 3:7 says a man and his wife are heirs together of the grace of life.",
                    "According to Deuteronomy 28:1–14: \"And it shall come to pass, if thou shalt hearken diligently unto the voice of the Lord thy God, to observe and to do all His commandments which I command thee this day, that the Lord thy God will set thee on high above all nations of the earth; and all these blessings shall come on thee and overtake thee, if thou hearken unto the voice of the Lord thy God. Blessed shalt thou be in the city, and blessed shalt thou be in the field. Blessed shall be the fruit of thy body, and the fruit of thy ground, and the fruit of thy cattle, the increase of thy kine, and the flocks of thy sheep. Blessed shall be thy basket and thy store. Blessed shalt thou be when thou comest in, and blessed shalt thou be when thou goest out. The Lord shall cause thine enemies that rise up against thee to be smitten before thy face; they shall come out against thee one way, and flee before thee seven ways. The Lord shall command His blessing upon thee in thy storehouses, and in all that thou settest thine hand unto; and He shall bless thee in the land which the Lord thy God giveth thee. The Lord shall establish thee an holy people unto Himself, as He hath sworn unto thee, if thou shalt keep the commandments of the Lord thy God, and walk in His ways. And all people of the earth shall see that thou art called by the name of the Lord; and they shall be afraid of thee. The Lord shall make thee plenteous in goods, in the fruit of thy body, and in the fruit of thy cattle, and in the fruit of thy ground, in the land which the Lord sware unto thy fathers to give thee. The Lord shall open unto thee His good treasure, the heaven to give the rain unto thy land in his season, and to bless all the work of thine hand; and thou shalt lend unto many nations, and thou shalt not borrow. And the Lord shall make thee the head, and not the tail; and thou shalt be above only, and thou shalt not be beneath, if that thou hearken unto the commandments of the Lord thy God, which I command thee this day, to observe and to do them. And thou shalt not go aside from any of the words which I command thee this day, to the right hand, or to the left, to go after other gods to serve them.\"",
                ],
            },
        ],
    },
    {
        number: "07",
        title: "Choir Presentation",
        by: "Church Choir",
        description: "A special choral ministration dedicated to the couple.",
    },
    {
        number: "08",
        title: "The Word",
        by: "Presiding Pastor",
        description: "Divine charge on building an unbreakable marital altar on the foundation of Christ.",
    },
    {
        number: "09",
        title: "Signing of the Marriage Certificate",
        by: "Couple & Witnesses",
        description: "Formal registry inscription accompanied by choir praise.",
    },
    {
        number: "10",
        title: "Prayer for the Couple",
        by: "Officiating Ministers",
        description: "Pastoral prayers and blessings over the newlyweds.",
    },
    {
        number: "11",
        title: "Presentation of the Marriage Certificate",
        by: "Officiating Minister",
        description: "The formal presentation of the signed marriage certificate to the couple.",
    },
    {
        number: "12",
        title: "Announcements",
        by: "Church Secretary",
        description: "Congregational announcements and directions to the reception venue.",
    },
    {
        number: "13",
        title: "Closing Hymn",
        by: "All Standing",
        hymn: "To God Be the Glory",
        description: "A hymn of praise and gratitude as the ceremony draws to a close.",
        variant: "hymn",
    },
    {
        number: "14",
        title: "Prayer and Benediction",
        by: "Presiding Bishop / Pastor",
        description: "Apostolic blessing upon the couple and all present.",
    },
    {
        number: "15",
        title: "Recessional Hymn",
        by: "Mr. & Mrs. Praise & Congregation",
        hymn: "To God Be the Glory",
        description: "The joyful recessional exit of the newly married couple, families, and ministers.",
        variant: "final",
    },
];

export const photographySessions: PhotographySession[] = [
    { title: "Couple with Ministers of MOCEM Church", icon: "groups" },
    { title: "Couple with Ministers of C.A.C", icon: "church" },
];

// Preserved from before, still used by WeddingEvents.tsx:
export const events = [
    // ...keep your existing `events` array here unchanged...
];

export const eventVenueSummary = {
    // ...keep your existing `eventVenueSummary` here unchanged...
};