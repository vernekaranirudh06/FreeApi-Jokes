import { getResData, getJokes } from './api.js';

const jokesContainer = document.getElementById("quotes-container");
const refreshBtn = document.getElementById("refresh-btn");

// Refresh button
refreshBtn.addEventListener('click', () => {
    location.reload();
});

// Load jokes
window.addEventListener('load', async () => {

    const jokes = await getJokes();
    console.log(jokes);

    if (!jokes) {
        console.log("Jokes not fetched");
        return;
    }

    jokes.forEach(q => {

        const id = q["id"];
        const content = q["content"];
        const categories = q["categories"];

        // CARD
        const cardDiv = document.createElement('div');
        cardDiv.id = id;
        cardDiv.className =
        "bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition duration-300";

        // JOKE TEXT
        const p = document.createElement('p');
        p.className = "text-lg leading-relaxed text-slate-200";
        p.innerText = content;
        cardDiv.appendChild(p);

        // FOOTER
        const footer = document.createElement('div');
        footer.className = "mt-6 flex items-center justify-between";
        cardDiv.appendChild(footer);

        // CATEGORY
        const categorySpan = document.createElement('span');
        categorySpan.className = "text-purple-400 font-semibold";
        categorySpan.innerText =
            categories?.length ? categories[0] : "General";
        footer.appendChild(categorySpan);

        // ID
        const idSpan = document.createElement('span');
        idSpan.className = "text-xs text-slate-500";
        idSpan.innerText = `#${id}`;
        footer.appendChild(idSpan);

        // APPEND
        jokesContainer.appendChild(cardDiv);
    });

});