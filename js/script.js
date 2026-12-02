const homeScreen = document.getElementById("home-screen");
const treeScreen = document.getElementById("tree-screen");
const profileModal = document.getElementById("profile-modal");
const closeModalButton = document.getElementById("close-modal");

let lastFocusedCard = null;
let profileCloseTimeout;

document.getElementById("explore-btn").addEventListener("click", () => {
    homeScreen.classList.add("hidden");
    treeScreen.classList.remove("hidden");
});

document.getElementById("back-btn").addEventListener("click", () => {
    treeScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");
});

const profileSources = {
    familyTree: {
        title: "José Rizal’s Family Tree — Philippine Folklife Museum Foundation",
        url: "https://www.philippinefolklifemuseum.org/exhibitions/jose-rizal/family-tree/"
    },

    museumBiography: {
        title: "José Rizal Biography — Philippine Folklife Museum Foundation",
        url: "https://www.philippinefolklifemuseum.org/exhibitions/jose-rizal/biography/"
    },

    craig: {
        title: "Austin Craig, Lineage, Life and Labors of José Rizal — University of Michigan",
        url: "https://archive.org/details/ahz9295.0001.001.umich.edu"
    },

    nhcpParents: {
        title: "Francisco Mercado Rizal and Teodora Alonso — NHCP Historical Registry",
        url: "https://philhistoricsites.nhcp.gov.ph/registry_database/francisco-mercado-rizal-and-teodora-alonso/"
    },

    nhcpFrancisco: {
        title: "Francisco Mercado (1818–1898) — NHCP Historical Registry",
        url: "https://philhistoricsites.nhcp.gov.ph/registry_database/francisco-mercado-1818-1898/"
    },

    nhcpPaciano: {
        title: "Paciano Rizal (1851–1930) — NHCP Historical Registry",
        url: "https://philhistoricsites.nhcp.gov.ph/registry_database/paciano-rizal-1851-1930/"
    },

    nhcpTrinidad: {
        title: "Trinidad Rizal (1868–1951) — NHCP Historical Registry",
        url: "https://philhistoricsites.nhcp.gov.ph/registry_database/trinidad-rizal-1868-1951/"
    },

    nhcpJose: {
        title: "José Rizal (1861–1896) — NHCP Historical Registry",
        url: "https://philhistoricsites.nhcp.gov.ph/registry_database/jose-rizal-1861-1896-calamba-church/"
    }
};

const notVerified = "Not yet verified in available historical sources.";

const familyMembers = [

    {
        name: "Juan Mercado",
        role: "Paternal Grandfather",
        historicalName: "Juan Mercado",
        relationship: "Paternal grandfather",
        birth: notVerified,
        death: notVerified,
        image: "",
        portraitStyle: "male",

        info: "Older genealogical accounts identify Juan Mercado as the father of Francisco Mercado and the husband of Cirila Alejandra. Austin Craig's historical account describes him as a municipal leader in Biñan during the early nineteenth century. These details come from an older genealogy and should not be treated as independently verified modern genealogical findings.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Cirila Alejandra",
        role: "Paternal Grandmother",
        historicalName: "Cirila Alejandra",
        relationship: "Paternal grandmother",
        birth: notVerified,
        death: notVerified,
        image: "",
        portraitStyle: "female",

        info: "Older genealogical accounts identify Cirila Alejandra as the wife of Juan Mercado and the mother of Francisco Mercado. She belongs to José Rizal's paternal family line. Her exact birth date, death date, birthplace, and other personal details have not been independently verified in the historical sources used for this project.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Lorenzo Alberto Alonso",
        role: "Maternal Grandfather",
        historicalName: "Lorenzo Alberto Alonzo",
        relationship: "Maternal grandfather",
        birth: notVerified,
        death: notVerified,
        image: "",
        portraitStyle: "male",

        info: "The Philippine Folklife Museum Foundation's family tree identifies Lorenzo Alberto Alonzo as the father of Teodora Alonso and the maternal grandfather of José Rizal. Older genealogical accounts describe him as a surveyor and a municipal official in Biñan. His exact life dates and birthplace have not been independently verified in the sources used here.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Brígida de Quintos",
        role: "Maternal Grandmother",
        historicalName: "Brigida de Quintos",
        relationship: "Maternal grandmother",
        birth: notVerified,
        death: notVerified,
        image: "",
        portraitStyle: "female",

        info: "The Philippine Folklife Museum Foundation's family tree identifies Brigida de Quintos as the mother of Teodora Alonso and the maternal grandmother of José Rizal. Older genealogical accounts discuss her family background, but the details of her ancestry have not been independently confirmed in the sources used for this project. Her exact birth and death dates remain unverified.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Francisco Mercado",
        role: "Father",
        historicalName: "Francisco Mercado Rizal",

        relationship: "Father",

        birth: "May 11, 1818 · Biñan, Laguna, Philippines",

        death: "January 5, 1898 · Manila, Philippines",

        image: "images/francisco.webp",
        portraitStyle: "male",

        info: "Francisco Mercado Rizal was the father of José Rizal and his ten siblings. He was born on May 11, 1818, and came from Biñan, Laguna. He later settled in Calamba, where he managed agricultural lands and supported his family through farming and commerce. He married Teodora Alonso in 1848. Francisco was known as a hardworking and responsible father who helped provide his children with opportunities for education. He died on January 5, 1898, in Manila.",

        sources: [
            profileSources.nhcpParents,
            profileSources.nhcpFrancisco,
            profileSources.museumBiography
        ]
    },

    {
        name: "Teodora Alonso",
        role: "Mother",
        historicalName: "Teodora Alonzo y Quintos",

        relationship: "Mother",

        birth: "November 8, 1826 · Manila, Philippines",

        death: "August 16, 1911 · Manila, Philippines",

        image: "images/teodora.webp",
        portraitStyle: "female",

        info: "Teodora Alonzo y Quintos was the mother of José Rizal and his ten siblings. She was born on November 8, 1826, in Manila. She was an educated woman who studied at the Colegio de Santa Rosa. She played an important role in the early education of her children and encouraged their interest in learning. She was José's first teacher and introduced him to reading at a young age. She married Francisco Mercado in 1848. She died on August 16, 1911.",

        sources: [
            profileSources.nhcpParents,
            profileSources.museumBiography,
            profileSources.familyTree
        ]
    }
];

const children = [

    {
        name: "Saturnina",
        image: "images/saturnina.webp",
        portraitStyle: "female",

        historicalName: notVerified,
        relationship: "Eldest child · Eldest sister",

        partner: "Manuel Hidalgo",

        info: "Saturnina was the eldest child of Francisco Mercado and Teodora Alonso. She was the eldest sister of José Rizal and was also known in family accounts as Neneng. The Philippine Folklife Museum Foundation's family tree lists Manuel Hidalgo as her husband. Further details about her personal life and activities should be checked against additional historical sources before being included.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Paciano",
        image: "images/paciano.webp",
        portraitStyle: "male",

        historicalName: "Paciano Rizal",

        relationship: "Second child · Only brother of José Rizal",

        birth: "March 9, 1851 · Laguna, Philippines",

        death: "April 13, 1930 · Philippines",

        info: "Paciano Rizal was the second child of Francisco Mercado and Teodora Alonso and the only brother of José Rizal. He played an important role in supporting José's education and helped him pursue his studies abroad. Paciano became involved in the Philippine revolutionary movement and later served as a revolutionary general. His contributions to the struggle for Philippine independence made him an important figure in the history of the Rizal family.",

        sources: [
            profileSources.familyTree,
            profileSources.nhcpPaciano,
            profileSources.museumBiography
        ]
    },

    {
        name: "Narcisa",
        image: "images/narcisa.webp",
        portraitStyle: "female",

        historicalName: notVerified,
        relationship: "Third child · Sister",

        partner: "Antonino López",

        info: "Narcisa was the third child of Francisco Mercado and Teodora Alonso. She was one of José Rizal's older sisters. The Philippine Folklife Museum Foundation's family tree lists Antonino López as her husband. More detailed information about her personal life and historical activities requires additional reliable references.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Olimpia",
        image: "images/olimpia.webp",
        portraitStyle: "female",

        historicalName: notVerified,
        relationship: "Fourth child · Sister",

        partner: "Silvestre Ubaldo",

        info: "Olimpia was the fourth child of Francisco Mercado and Teodora Alonso. She was one of José Rizal's older sisters. The Philippine Folklife Museum Foundation's family tree lists Silvestre Ubaldo as her husband. Her exact birth and death dates and additional personal details require further verification from historical records.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Lucia",
        image: "images/lucia.webp",
        portraitStyle: "female",

        historicalName: notVerified,
        relationship: "Fifth child · Sister",

        partner: "Mariano Herbosa",

        info: "Lucia was the fifth child of Francisco Mercado and Teodora Alonso. She was one of José Rizal's older sisters. The Philippine Folklife Museum Foundation's family tree identifies Mariano Herbosa as her husband. Additional details about her personal life and historical activities should be verified through further historical sources.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Maria",
        image: "images/maria.webp",
        portraitStyle: "female",

        historicalName: notVerified,
        relationship: "Sixth child · Sister",

        partner: "Daniel Cruz",

        info: "Maria was the sixth child of Francisco Mercado and Teodora Alonso. She was one of José Rizal's older sisters. The Philippine Folklife Museum Foundation's family tree lists Daniel Cruz as her husband. Her exact life dates and further biographical details have not yet been verified in the sources used for this project.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "José Rizal",
        image: "images/joserizal.webp",
        portraitStyle: "male",

        historicalName: "José Protacio Rizal Mercado y Alonso Realonda",

        relationship: "Seventh child · Philippine National Hero",

        birth: "June 19, 1861 · Calamba, Laguna, Philippines",

        death: "December 30, 1896 · Manila, Philippines",

        partner: "Josephine Bracken",

        info: "José Protacio Rizal Mercado y Alonso Realonda was the seventh child of Francisco Mercado and Teodora Alonso. He was born on June 19, 1861, in Calamba, Laguna. Rizal became a physician, ophthalmologist, writer, and reform advocate. He studied in the Philippines and Europe and became known for his novels Noli Me Tangere and El Filibusterismo, which exposed social injustices during Spanish colonial rule. He also founded La Liga Filipina in 1892 to promote peaceful reforms. His writings and ideas helped inspire Filipino nationalism. He was executed on December 30, 1896, in Bagumbayan, Manila.",

        sources: [
            profileSources.familyTree,
            profileSources.museumBiography,
            profileSources.nhcpJose,
            profileSources.craig
        ]
    },

    {
        name: "Concepción",
        image: "",
        portraitStyle: "child",

        historicalName: notVerified,
        relationship: "Eighth child · Sister",

        info: "Concepción was the eighth child of Francisco Mercado and Teodora Alonso. She was one of José Rizal's younger sisters. Family accounts identify her as Conchita. José Rizal's childhood recollections mention the death of his younger sister during his early years. Her exact birth and death dates require further verification before being displayed as confirmed historical facts.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Josefa",
        image: "images/josefa.webp",
        portraitStyle: "female",

        historicalName: notVerified,
        relationship: "Ninth child · Sister",

        info: "Josefa was the ninth child of Francisco Mercado and Teodora Alonso. She was one of José Rizal's younger sisters. Historical accounts associate her with the Philippine revolutionary movement and the Katipunan, together with her siblings. Further details about her activities and personal life should be supported by additional historical references.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    },

    {
        name: "Trinidad",
        image: "images/trinidad.webp",
        portraitStyle: "female",

        historicalName: "Trinidad Rizal",

        relationship: "Tenth child · Sister",

        birth: "June 6, 1868 · Calamba, Laguna, Philippines",

        death: "May 9, 1951 · Manila, Philippines",

        info: "Trinidad Rizal was the tenth child of Francisco Mercado and Teodora Alonso. She was one of José Rizal's younger sisters. Historical accounts associate her with the Philippine revolutionary movement. She was also involved in women's civic activities, including the Asociación Feminista Filipina. Her life and activities are recognized in historical records, including the National Historical Commission of the Philippines registry.",

        sources: [
            profileSources.familyTree,
            profileSources.nhcpTrinidad
        ]
    },

    {
        name: "Soledad",
        image: "images/soledad.webp",
        portraitStyle: "female",

        historicalName: notVerified,
        relationship: "Youngest child · Youngest sister",

        partner: "Pantaleon Quintero",

        info: "Soledad was the youngest of the eleven children of Francisco Mercado and Teodora Alonso. She was the youngest sister of José Rizal. The Philippine Folklife Museum Foundation's family tree lists Pantaleon Quintero as her husband. Further information about her personal life and historical activities requires additional reliable historical references.",

        sources: [
            profileSources.familyTree,
            profileSources.craig
        ]
    }
];

const portraitSilhouettes = {

    male: {
        shape: "M75 14 C93 14 106 29 106 51 C106 58 105 63 108 67 C110 70 107 73 103 74 C101 84 94 93 85 98 L85 108 C100 111 114 117 125 126 C137 135 143 147 145 162 L5 162 C7 147 13 135 25 126 C36 117 50 111 65 108 L65 98 C56 93 49 84 47 74 C43 73 40 70 42 67 C45 63 44 58 44 51 C44 29 57 14 75 14 Z",

        engraving: [
            "M65 109 C67 119 71 125 75 129 C79 125 83 119 85 109",
            "M54 117 C63 121 69 127 75 134 C81 127 87 121 96 117"
        ]
    },

    female: {
        hair: "M75 14 C95 14 109 30 109 54 C109 67 106 81 101 93 L96 88 C100 77 102 65 102 54 C102 34 91 21 75 21 C59 21 48 34 48 54 C48 65 50 77 54 88 L49 93 C44 81 41 67 41 54 C41 30 55 14 75 14 Z",

        shape: "M75 22 C92 22 104 36 104 56 C104 62 103 67 106 70 C108 73 105 76 101 77 C99 87 92 96 84 101 L84 109 C97 112 109 118 119 126 C130 135 136 147 138 162 L12 162 C14 147 20 135 31 126 C41 118 53 112 66 109 L66 101 C58 96 51 87 49 77 C45 76 42 73 44 70 C47 67 46 62 46 56 C46 36 58 22 75 22 Z",

        engraving: [
            "M75 25 C74 33 74 41 75 48",
            "M53 118 C61 123 68 129 75 136 C82 129 89 123 97 118"
        ]
    },

    child: {
        shape: "M75 18 C95 18 108 34 108 57 C108 64 107 69 111 72 C113 75 110 78 105 79 C103 89 95 98 85 103 L85 111 C97 113 108 119 117 126 C127 135 132 147 134 162 L16 162 C18 147 23 135 33 126 C42 119 53 113 65 111 L65 103 C55 98 47 89 45 79 C40 78 37 75 39 72 C43 69 42 64 42 57 C42 34 55 18 75 18 Z",

        engraving: [
            "M63 120 C67 125 71 128 75 130 C79 128 83 125 87 120"
        ]
    }
};

function createPortraitSilhouette(style) {

    const artwork = portraitSilhouettes[style];

    if (!artwork) {
        return null;
    }

    const namespace = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(namespace, "svg");

    svg.setAttribute("class", `portrait-silhouette portrait-silhouette--${style}`);
    svg.setAttribute("viewBox", "0 0 150 170");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    if (artwork.hair) {

        const hair = document.createElementNS(namespace, "path");

        hair.setAttribute("class", "portrait-silhouette__shape");
        hair.setAttribute("d", artwork.hair);

        svg.appendChild(hair);
    }

    const shape = document.createElementNS(namespace, "path");

    shape.setAttribute("class", "portrait-silhouette__shape");
    shape.setAttribute("d", artwork.shape);

    svg.appendChild(shape);

    artwork.engraving.forEach(pathData => {

        const engraving = document.createElementNS(namespace, "path");

        engraving.setAttribute("class", "portrait-silhouette__engraving");
        engraving.setAttribute("d", pathData);

        svg.appendChild(engraving);
    });

    return svg;
}

function showPortraitPlaceholder(placeholder, person, classPrefix) {

    placeholder.classList.add(`${classPrefix}--empty`);

    ["male", "female", "child"].forEach(style => {

        placeholder.classList.toggle(
            `${classPrefix}--${style}`,
            person.portraitStyle === style
        );

    });

    placeholder.replaceChildren();

    if (person.portraitStyle) {

        const silhouette = createPortraitSilhouette(person.portraitStyle);

        if (silhouette) {
            placeholder.appendChild(silhouette);
        }

    }
}

children.forEach(({ name, image, portraitStyle, ...profile }) => {

    familyMembers.push({

        name: name,

        role: profile.relationship,

        historicalName: profile.historicalName,

        relationship: profile.relationship,

        birth: profile.birth || notVerified,

        death: profile.death || notVerified,

        image: image,

        portraitStyle: portraitStyle,

        info: profile.info,

        sources: profile.sources

    });

});

function createCard(person) {

    const card = document.createElement("button");

    card.className = "family-card";

    if (person.role.includes("Grand")) {

        card.classList.add("family-card--grandparent");

    } else if (
        person.role === "Father" ||
        person.role === "Mother"
    ) {

        card.classList.add("family-card--parent");

    } else {

        card.classList.add("family-card--sibling");

    }

    if (person.name === "José Rizal") {
        card.classList.add("family-card--jose");
    }

    card.type = "button";

    card.setAttribute("aria-haspopup", "dialog");

    const portrait = document.createElement("span");

    portrait.className = "portrait-placeholder";

    portrait.setAttribute("aria-hidden", "true");

    if (person.image) {

        const image = document.createElement("img");

        image.src = person.image;
        image.alt = "";

        image.onerror = () => {

            image.remove();

            showPortraitPlaceholder(
                portrait,
                person,
                "portrait-placeholder"
            );

        };

        portrait.appendChild(image);

    } else {

        showPortraitPlaceholder(
            portrait,
            person,
            "portrait-placeholder"
        );

    }

    const name = document.createElement("h3");

    name.textContent = person.name;

    const role = document.createElement("p");

    role.textContent = person.role;

    card.append(portrait, name, role);

    card.addEventListener("click", () => {

        lastFocusedCard = card;

        openProfile(person);

    });

    return card;
}

function openProfile(person) {

    const profileName = document.getElementById("profile-name");

    const profileInfo = document.getElementById("profile-info");

    const sourcesList = document.getElementById("profile-sources");

    const historicalName =
        person.historicalName &&
        person.historicalName !== notVerified
            ? person.historicalName
            : person.name;

    profileName.textContent = historicalName;


    profileInfo.textContent =
        person.info || "No biography is currently available.";

    sourcesList.replaceChildren();

    (person.sources || []).forEach(source => {

        const item = document.createElement("li");

        const link = document.createElement("a");

        link.href = source.url;

        link.textContent = source.title;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        item.appendChild(link);

        sourcesList.appendChild(item);

    });

    const image = document.getElementById("profile-image");

    const placeholder = document.getElementById("profile-placeholder");

    placeholder.classList.remove("profile-placeholder--empty");

    placeholder.replaceChildren();

    ["male", "female", "child"].forEach(style => {

        placeholder.classList.toggle(
            `profile-placeholder--${style}`,
            !person.image && person.portraitStyle === style
        );

    });

    if (!person.image) {

        showPortraitPlaceholder(
            placeholder,
            person,
            "profile-placeholder"
        );

    }

    placeholder.hidden = false;

    image.hidden = true;

    image.onload = () => {

        image.hidden = false;

        placeholder.hidden = true;

    };

    image.onerror = () => {

        image.hidden = true;

        placeholder.hidden = false;

        showPortraitPlaceholder(
            placeholder,
            person,
            "profile-placeholder"
        );

    };

    image.alt = person.name;

    if (person.image) {

        image.src = person.image;

    } else {

        image.removeAttribute("src");

    }


    window.clearTimeout(profileCloseTimeout);

    profileModal.classList.remove("hidden", "is-closing");

    profileModal.setAttribute("aria-hidden", "false");

    window.requestAnimationFrame(() => {

        if (!profileModal.classList.contains("is-closing")) {

            profileModal.classList.add("is-open");

        }

    });

    closeModalButton.focus();

}

function closeProfile() {

    if (
        profileModal.classList.contains("hidden") ||
        profileModal.classList.contains("is-closing")
    ) {
        return;
    }

    profileModal.classList.remove("is-open");

    profileModal.classList.add("is-closing");

    profileModal.setAttribute("aria-hidden", "true");

    profileCloseTimeout = window.setTimeout(() => {

        profileModal.classList.add("hidden");

        profileModal.classList.remove("is-closing");

        if (lastFocusedCard) {

            lastFocusedCard.focus();

        }

    }, 220);

}

closeModalButton.addEventListener("click", closeProfile);

profileModal.addEventListener("click", event => {

    if (event.target.id === "profile-modal") {

        closeProfile();

    }

});

profileModal.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeProfile();

        return;
    }

    if (event.key === "Tab") {

        const focusable = [
            ...profileModal.querySelectorAll(
                'button:not([disabled]), a[href]'
            )
        ];

        const first = focusable[0];

        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {

            event.preventDefault();

            last.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === last
        ) {

            event.preventDefault();

            first.focus();

        }

    }

});


function displayFamilyTree() {

    const container = document.getElementById("tree-container");

    container.innerHTML = "";

    const tree = document.createElement("div");

    tree.className = "genealogy-tree";

    const grandparents = document.createElement("div");

    grandparents.className = "grandparents-row";

    const paternal = document.createElement("div");

    paternal.className = "grandparent-group";

    paternal.innerHTML = "<h3>Paternal Grandparents</h3>";

    const paternalCards = document.createElement("div");

    paternalCards.className = "couple-cards";

    familyMembers.slice(0, 2).forEach(person => {

        paternalCards.appendChild(createCard(person));

    });

    paternal.appendChild(paternalCards);

    const maternal = document.createElement("div");

    maternal.className = "grandparent-group";

    maternal.innerHTML = "<h3>Maternal Grandparents</h3>";

    const maternalCards = document.createElement("div");

    maternalCards.className = "couple-cards";

    familyMembers.slice(2, 4).forEach(person => {

        maternalCards.appendChild(createCard(person));

    });

    maternal.appendChild(maternalCards);


    grandparents.appendChild(paternal);

    grandparents.appendChild(maternal);

    const parents = document.createElement("div");

    parents.className = "parents-row";

    const father = document.createElement("div");

    father.className = "parent-group";

    father.appendChild(createCard(familyMembers[4]));

    const mother = document.createElement("div");

    mother.className = "parent-group";

    mother.appendChild(createCard(familyMembers[5]));

    parents.appendChild(father);

    parents.appendChild(mother);

    const childrenSection = document.createElement("div");

    childrenSection.className = "children-section";

    const heading = document.createElement("h3");

    heading.textContent = "Eleven Children";

    const childrenGrid = document.createElement("div");

    childrenGrid.className = "children-grid";

    familyMembers.slice(6).forEach(person => {

        childrenGrid.appendChild(createCard(person));

    });

    childrenSection.appendChild(heading);

    childrenSection.appendChild(childrenGrid);

    tree.appendChild(grandparents);

    tree.appendChild(parents);

    tree.appendChild(childrenSection);

    container.appendChild(tree);

}

displayFamilyTree();
