const form = document.getElementById("fraud-form");
const card = document.getElementById("result-card");
const probEl = document.querySelector(".probability-text");
const riskEl = document.querySelector(".risk-text");
const historyBody = document.querySelector("#history-table tbody");

let historyIndex = 1;

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = {
        price: parseFloat(document.getElementById("price").value),
        category: document.getElementById("category").value,
        seller_rating: parseFloat(document.getElementById("seller_rating").value),
        account_age_days: parseInt(document.getElementById("account_age_days").value),
        num_past_transactions: parseInt(document.getElementById("num_past_transactions").value),
        num_reports: parseInt(document.getElementById("num_reports").value),
        shipping_country: document.getElementById("shipping_country").value,
        billing_country: document.getElementById("billing_country").value,
        payment_method: document.getElementById("payment_method").value
    };

    try {
        const response = await fetch("http://127.0.0.1:5000/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        // backend: fraud_probability (sau probability ca fallback)
        let prob = data.fraud_probability;
        if (prob === undefined && data.probability !== undefined) {
            prob = data.probability;
        }

        const percent = Math.round(prob * 100);

        // === Heuristic JavaScript Risk (client-side extra logic) ===
let jsScore = 0;

// many reports
if (payload.num_reports > 50) jsScore += 40;

// very low seller rating
if (payload.seller_rating < 2) jsScore += 20;

// new account
if (payload.account_age_days < 30) jsScore += 15;

// very high price
if (payload.price > 3000) jsScore += 15;

// almost no past transactions
if (payload.num_past_transactions < 3) jsScore += 10;

// cap at 100
jsScore = Math.min(jsScore, 100);

// risk category
let jsRisk = "";
let jsRiskClass = "";

if (jsScore < 40) {
    jsRisk = "Low";
    jsRiskClass = "js-risk-low";
} else if (jsScore < 70) {
    jsRisk = "Medium";
    jsRiskClass = "js-risk-medium";
} else {
    jsRisk = "High";
    jsRiskClass = "js-risk-high";
}

// display in UI
const jsRiskEl = document.querySelector(".js-risk-text");
jsRiskEl.textContent = `Heuristic JS risk: ${jsRisk} (${jsScore}%)`;
jsRiskEl.className = `js-risk-text ${jsRiskClass}`;


        // risk level
        let riskLevel = "";
        let riskClass = "";

        if (percent < 40) {
            riskLevel = "Low risk";
            riskClass = "risk-low";
        } else if (percent < 70) {
            riskLevel = "Medium risk";
            riskClass = "risk-medium";
        } else {
            riskLevel = "High risk";
            riskClass = "risk-high";
        }

        // show card (fără animații complicate)
        card.classList.remove("hidden");
        probEl.textContent = `Fraud probability: ${percent}%`;
        riskEl.textContent = `Risk level: ${riskLevel}`;
        riskEl.className = `risk-text ${riskClass}`;

        // add to history
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${historyIndex++}</td>
            <td>${payload.price}</td>
            <td>${payload.category}</td>
            <td>${payload.num_reports}</td>
            <td>${percent}%</td>
            <td>${riskLevel}</td>
        `;
        historyBody.prepend(row);

    } catch (err) {
        console.error("Fetch error:", err);
        card.classList.remove("hidden");
        probEl.textContent = "Error contacting the prediction server.";
        riskEl.textContent = "";
        riskEl.className = "risk-text";
    }
});
