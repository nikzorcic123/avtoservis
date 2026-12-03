const dejavnosti = [
    {
        naziv: "Redni mali servis (olje in filtri)",
        opis: "Menjava motornega olja ter oljnega, zračnega in kabinskega filtra.",
        prostaMesta: 4
    },
    {
        naziv: "Servis zavornega sistema",
        opis: "Pregled, menjava in obnova zavornih ploščic, diskov in cevi.",
        prostaMesta: 2
    },
    {
        naziv: "Premontaža in centriranje pnevmatik",
        opis: "Sezonska menjava in centriranje pnevmatik za osebna vozila.",
        prostaMesta: 0
    },
    {
        naziv: "Računalniška diagnostika vozila",
        opis: "Hitri pregled napak na motorju in elektroniki vozila.",
        prostaMesta: 3
    },
    {
        naziv: "Priprava vozila na tehnični pregled",
        opis: "Temeljit pregled ključnih sklopov pred tehničnim pregledom.",
        prostaMesta: 0
    }
];

const vsebnik = document.getElementById("dinamicne-kartice");

if (vsebnik) {
    dejavnosti.forEach((item) => {
        const kartica = document.createElement("article");
        kartica.className = "pillar-card";

        const naslov = document.createElement("h3");
        naslov.textContent = item.naziv;

        const opis = document.createElement("p");
        opis.textContent = item.opis;

        const mesta = document.createElement("p");
        mesta.innerHTML = item.prostaMesta === 0
            ? "<strong>Zasedeno</strong>"
            : `<strong>Prosta mesta: ${item.prostaMesta}</strong>`;

        kartica.appendChild(naslov);
        kartica.appendChild(opis);
        kartica.appendChild(mesta);
        vsebnik.appendChild(kartica);
    });
}
