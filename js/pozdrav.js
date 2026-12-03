function posodobiPozdrav() {
    const zdaj = new Date();
    const ura = zdaj.getHours();

    let pozdrav = "Dober večer";
    if (ura < 12) {
        pozdrav = "Dobro jutro";
    } else if (ura < 18) {
        pozdrav = "Dober dan";
    }

    const cas = zdaj.toLocaleTimeString("sl-SI", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

    const element = document.getElementById("pozdrav");
    if (element) {
        element.textContent = `${pozdrav} - ${cas}`;
    }
}

posodobiPozdrav();
setInterval(posodobiPozdrav, 1000);
