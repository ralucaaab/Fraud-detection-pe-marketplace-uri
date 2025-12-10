const form = document.getElementById("fraud-form");
const resultEl = document.getElementById("result");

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

    console.log("Sending:", payload);

    try {
        const response = await fetch("http://127.0.0.1:5000/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        console.log("Fetch status:", response.status);

        const data = await response.json();
        console.log("Returned data:", data);

        const prob = data.fraud_probability;
        const percent = Math.round(prob * 100);

        resultEl.textContent = `Fraud probability: ${percent}%`;

    } catch (err) {
        console.error("Fetch error:", err);
        resultEl.textContent = "Error contacting the prediction server.";
    }
});
