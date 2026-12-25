const Play = "play.republicamc.net";

const Card = document.querySelector(".card");
const Message = document.querySelector("#message");
const State = document.querySelector("#state");

function Show(Name, Line) {
    Card.dataset.state = Name.toLowerCase();
    State.textContent = Name;
    Message.textContent = Line;
}

async function Refresh() {
    try {
        const Reply = await fetch(`https://api.mcstatus.io/v2/status/java/${Play}`);
        const Server = await Reply.json();

        if (!Server.online) {
            Show("Offline", "Try again in a few minutes");
        } else {
            const Count = Server.players.online;
            Show("Online", `${Count} ${Count === 1 ? "player" : "players"} online`);
        }
    } catch {
        Show("Unknown", "Couldn't check the server");
    }
}

for (const Button of document.querySelectorAll("[data-copy]")) {
    Button.addEventListener("click", async () => {
        await navigator.clipboard.writeText(Play);
        Button.classList.add("copied");
        setTimeout(() => Button.classList.remove("copied"), 2000);
    });
}

Refresh();
setInterval(Refresh, 60_000);
