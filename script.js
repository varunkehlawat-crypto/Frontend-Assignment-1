const eventsList = document.getElementById("eventsList");

function addEvent() {
    const title = document.getElementById("title").value;
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const desc = document.getElementById("description").value;

    if (title === "" || date === "") {
        alert("Please fill Title and Date");
        return;
    }

    const div = document.createElement("div");
    div.className = "event-item";
    div.innerHTML = `
            <h4>${title}</h4>
            <p><b>Date:</b> ${date}</p>
            <p><b>Category:</b> ${category}</p>
            <p>${desc}</p>
        `;

    eventsList.appendChild(div);

    document.getElementById("title").value = "";
    document.getElementById("date").value = "";
    document.getElementById("description").value = "";
}

function clearEvents() {
    eventsList.innerHTML = "";
}

function addSampleEvents() {
    const samples = [
        { title: "Tech Conference", date: "2026-02-10", cat: "Conference", desc: "AI & Web Technologies" },
        { title: "Team Meeting", date: "2026-02-12", cat: "Meeting", desc: "Project discussion" },
        { title: "Webinar on JavaScript", date: "2026-02-15", cat: "Webinar", desc: "Learn JS basics" },
        { title: "Design Workshop", date: "2026-02-20", cat: "Workshop", desc: "UI/UX design principles" }
    ];

    samples.forEach(e => {
        const div = document.createElement("div");
        div.className = "event-item";
        div.innerHTML = `
                <h4>${e.title}</h4>
                <p><b>Date:</b> ${e.date}</p>
                <p><b>Category:</b> ${e.cat}</p>
                <p>${e.desc}</p>
            `;
        eventsList.appendChild(div);
    });
}