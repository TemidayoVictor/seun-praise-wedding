import type { ServiceItem } from "./types";

export const serviceItems: ServiceItem[] = [
    { number: "01", title: "Processional", by: "Organist & Bridal Train", description: "Entrance of Ministers, Groom, Wedding Party, followed by the Bride escorted by her father." },
    { number: "02", title: "Opening Prayer", by: "Officiating Minister", description: "Invocation of the presence and blessing of God upon the solemn assembly." },
    { number: "03", title: "Praise and Worship", by: "Church Choir & Congregation", description: "Sacred songs of adoration honoring the majesty and grace of the Almighty." },
    { number: "04", title: "Opening Hymn", description: '"Great Is Thy Faithfulness" — All Standing', variant: "hymn", link: { href: "#hymns", label: "View Lyrics" } },
    { number: "05", title: "Scripture Reading", by: "Bridal Representative", description: "1 Corinthians 13: 1–13 (The Excellence and Supremacy of Love)." },
    { number: "06", title: "Exhortation & Sermon", by: "Presiding Pastor", description: "Divine charge on building an unbreakable marital altar on the foundation of Christ." },
    { number: "07", title: "Exchange of Marriage Vows", by: "The Couple", description: "Solemn declarations of everlasting covenant between Oluwaseun Christianah and Oluwakiteni Praise.", variant: "vows" },
    { number: "08", title: "Exchange of Rings & Pronouncement", by: "Officiating Clergy", description: "Blessing of the rings, token of fidelity, and the formal declaration of Husband and Wife." },
    { number: "09", title: "Nuptial Blessing & Special Prayer", by: "Parents & Ministers", description: "Laying on of hands, pastoral declaration, and parental blessings over the newlyweds." },
    { number: "10", title: "Signing of Marriage Register", by: "Couple & Witnesses", description: "Formal registry inscription accompanied by choir praise." },
    { number: "11", title: "Special Song Ministration", by: "Family & Choir", description: "A choral dedication of thanksgiving celebrating divine faithfulness." },
    { number: "12", title: "Thanksgiving & Announcements", by: "Church Secretary", description: "Congregational offering of gratitude and announcement regarding the reception venue." },
    { number: "13", title: "Closing Prayer & Benediction", by: "Presiding Bishop / Pastor", description: "Apostolic blessing on all present." },
    { number: "14", title: "Recessional", by: "Mr. & Mrs. Praise", description: "The joyful recessional exit of the newly married couple, families, and ministers.", variant: "final" },
];