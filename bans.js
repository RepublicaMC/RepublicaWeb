const Search = document.querySelector(".search input");
const Table = document.querySelector("table");
const Message = document.querySelector(".empty");
let Empty = "?";

function Span(Millis) {
    const Minutes = Math.max(1, Math.round(Millis / 60_000));
    const [Count, Unit] = Minutes < 60 ? [Minutes, "minute"]
        : Minutes < 1440 ? [Math.round(Minutes / 60), "hour"]
        : [Math.round(Minutes / 1440), "day"];
    return `${Count} ${Unit}${Count === 1 ? "" : "s"}`;
}

function Add(Ban) {
    const Row = Table.tBodies[0].insertRow();
    const Name = document.createElement("th");
    Name.scope = "row";
    const Head = document.createElement("img");
    Head.loading = "lazy";
    Head.src = `https://minotar.net/helm/${Ban.name}/24.png`;
    Head.alt = "";
    Name.append(Head, Ban.name);
    Row.append(Name);
    Row.insertCell().textContent = Ban.reason;

    const Length = Row.insertCell();
    Length.textContent = Ban.ends ? Span(new Date(Ban.ends) - new Date(Ban.banned)) : "Permanent";
    if (Ban.ends) {
        const Left = document.createElement("small");
        Left.textContent = `(${Span(new Date(Ban.ends) - Date.now())} left)`;
        Length.append(Left);
    }
}

function Filter() {
    const Name = Search.value.trim();
    const Rows = [...Table.tBodies[0].rows];
    for (const Row of Rows) Row.hidden = !Row.cells[0].textContent.toLowerCase().includes(Name.toLowerCase());

    const None = Rows.every(Row => Row.hidden);
    Table.hidden = None;
    Message.hidden = !None;
    Message.textContent = Rows.length ? "?" : Empty;

    // so a search can be shared as a link
    history.replaceState(null, "", Name ? `?player=${encodeURIComponent(Name)}` : location.pathname);
}

async function Load() {
    try {
        const Reply = await fetch("https://api.republicamc.net/bans", { signal: AbortSignal.timeout(10_000) });
        if (!Reply.ok) throw new Error(Reply.status);

        const Bans = await Reply.json();
        Bans.filter(Ban => !Ban.ends || new Date(Ban.ends) > Date.now())
            .sort((A, B) => new Date(B.banned) - new Date(A.banned)) // newest first
            .forEach(Add);
        Empty = "No players are banned right now";
    } catch {
        Empty = "?";
    }
    Filter();
}

Search.addEventListener("input", Filter);

document.addEventListener("keydown", Key => {
    if (Key.key === "/" && !Key.ctrlKey && !Key.metaKey && !Key.altKey && document.activeElement !== Search) {
        Key.preventDefault();
        Search.focus();
    } else if (Key.key === "Escape" && document.activeElement === Search) {
        Key.preventDefault();
        if (!Search.value) return Search.blur();
        Search.value = "";
        Filter();
    }
});

Search.value = new URLSearchParams(location.search).get("player") ?? "";
Load();
