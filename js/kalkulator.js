const obrazec = document.getElementById("kalkulator-goriva");
const rezultatEl = document.getElementById("rezultat-kalkulatorja");

if (obrazec && rezultatEl) {
    obrazec.addEventListener("submit", function (event) {
        event.preventDefault();

        const km = parseFloat(document.getElementById("razdalja-km").value);
        const poraba = parseFloat(document.getElementById("poraba-100km").value);
        const cenaLitra = 1.55; // okvirna cena goriva v EUR/l

        if (isNaN(km) || km <= 0 || isNaN(poraba) || poraba <= 0) {
            rezultatEl.textContent = "Prosim vnesite veljavni pozitivni vrednosti.";
            return;
        }

        const skupajLitri = (km / 100) * poraba;
        const okvirenStrosek = skupajLitri * cenaLitra;

        rezultatEl.textContent =
            `Za ${km} km pri porabi ${poraba} l/100 km potrebujete približno ${skupajLitri.toFixed(1)} l goriva (okvirni strošek: ${okvirenStrosek.toFixed(2)} EUR).`;
    });
}
