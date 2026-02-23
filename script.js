// SEO score progress animation
const circle = document.querySelector(".progress-ring .progress");
const scorePct = document.getElementById("scorePct");
const scoreText = document.getElementById("scoreText");

// Simulated data
const seoScore = Math.floor(Math.random() * 41) + 60; // 60–100
const localRank = Math.floor(Math.random() * 10) + 1; // 1–10
const keywords = [
    { term: "HVAC repair near me", rank: localRank },
    { term: "AC maintenance service", rank: localRank + 2 },
    { term: "furnace installation", rank: localRank + 3 }
];

// Animate progress ring
const r = 52;
const circumference = 2 * Math.PI * r;
circle.style.strokeDasharray = circumference;
const offset = circumference - (seoScore / 100) * circumference;
setTimeout(() => {
    circle.style.strokeDashoffset = offset;
    scorePct.textContent = `${seoScore}%`;
    scoreText.textContent = `Good SEO health`;
}, 500);

// Local rank display
document.getElementById("localRankText").textContent = `#${localRank} in local search`;

// Populate keywords
const keywordList = document.getElementById("keywordList");
keywords.forEach(kw => {
    const li = document.createElement("li");
    li.textContent = `${kw.term} — rank #${kw.rank}`;
    keywordList.appendChild(li);
});

// Draw a simple Trend chart
const ctx = document.getElementById("trendChart").getContext("2d");
new Chart(ctx, {
    type: "line",
    data: {
        labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
        datasets: [{
            label: "Traffic Trend",
            borderColor: "#007bff",
            backgroundColor: "rgba(0,123,255,0.2)",
            data: Array.from({ length: 30 }, () => Math.random() * 100 + 50)
        }]
    },
    options: {
        responsive: true,
        scales: { y: { beginAtZero: false } }
    }
});