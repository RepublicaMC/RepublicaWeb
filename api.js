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
        name: "The town's name.",
        nation: "The nation it belongs to, or null.",
        founded: "When it was started.",
        mayor: "Who runs the town.",
        residents: "Everyone in the town, including the mayor.",
        open: "Whether players can join without an invite.",
        size: "How many chunks it has claimed.",
        pvp: "Whether PvP is on in the town."
    },
    nations: {
        name: "The nation's name.",
        leader: "Who leads the nation.",
        founded: "When it was started.",
        capital: "Its main town.",
        towns: "Every town in the nation.",
        open: "Whether towns can join without an invite.",
        residents: "How many players live in its towns.",
        size: "How many chunks its towns have claimed together.",
        allies: "Nations it has allied with.",
        enemies: "Nations it has declared as enemies."
    },
    players: {
        name: "Their Minecraft name.",
        online: "Whether they're online right now.",
        town: "The town they live in, or null.",
        nation: "The nation their town belongs to, or null.",
        joined: "When they first joined.",
        seen: "When they were last online.",
        playtime: "How many hours they've played.",
        kills: "How many players they've killed.",
        deaths: "How many times they've died, for any reason."
    }
};

for (const Example of document.querySelectorAll("pre")) {
    const Fields = Notes[Example.closest("section").id];

    Example.innerHTML = Example.textContent.split("\n").map(Line => {
        const Code = Line.replace(/("[^"]*")(:?)|\b(?:true|false|null|\d+)\b/g, (Match, Text, Colon) =>
            Text ? `<span class="${Colon ? "key" : "text"}">${Text}</span>${Colon}` : `<span class="value">${Match}</span>`);
        const Note = Fields[Line.match(/"(\w+)":/)?.[1]];

        return Note ? `<details><summary>${Code}</summary><p>${Note}</p></details>` : `<div>${Code}</div>`;
    }).join("");
}
