for (const Button of document.querySelectorAll("[data-copy]")) {
    Button.addEventListener("click", async () => {
        await navigator.clipboard.writeText(Button.dataset.copy);
        Button.classList.add("copied");
        setTimeout(() => Button.classList.remove("copied"), 2000);
    });
}

// what each field in the examples means
const Notes = {
    towns: {
        name: "spaces are underscores, like New_York",
        nation: "null if it isn't in one",
        founded: "dates are in UTC",
        mayor: "in residents too",
        residents: "includes the mayor",
        open: "anyone can join, no invite needed",
        size: "claimed chunks",
        pvp: "town setting, plots can have their own"
    },
    nations: {
        name: "spaces are underscores here too",
        leader: "the capital's mayor",
        founded: "UTC",
        capital: "in towns too",
        towns: "includes the capital",
        open: "any town can join, no invite needed",
        residents: "players in all its towns",
        size: "claimed chunks, all towns together",
        allies: "[] if it has none",
        enemies: "might not be mutual"
    },
    players: {
        name: "their name when they last joined",
        online: "the lobby doesn't count",
        town: "null if they don't have one",
        nation: "their town's nation, or null",
        joined: "first time joining",
        seen: "last online, or now",
        playtime: "hours, rounded down",
        kills: "players only, no mobs",
        deaths: "from anything, not just PvP"
    }
};

for (const Example of document.querySelectorAll("pre")) {
    const Fields = Notes[Example.closest("section").id];

    Example.innerHTML = Example.textContent.split("\n").map(Line => {
        const Code = Line.replace(/("[^"]*")(:?)|\b(?:true|false|null|\d+)\b/g, (Match, Text, Colon) =>
            Text ? `<span class="${Colon ? "key" : "text"}">${Text}</span>${Colon}` : `<span class="value">${Match}</span>`);
        const Note = Fields[Line.match(/"(\w+)":/)?.[1]];

        return Note ? `<details><summary><span>${Code}</span><span class="note">// ${Note}</span></summary></details>` : `<div>${Code}</div>`;
    }).join("");
}
