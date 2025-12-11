# Fraud-detection-pe-marketplace-uri
proiect tw - Fraud detection pe marketplace-uri
🛡️ Detectarea Fraudei pe Marketplace-uri

Proiect TW · Machine Learning · Flask API · HTML/CSS/JavaScript

📌 Prezentare generală

Acest proiect simulează un sistem de detectare a fraudei pentru tranzacții efectuate pe un marketplace online.
Modelul folosește Machine Learning pentru a estima probabilitatea ca o tranzacție să fie frauduloasă, pe baza unor atribute precum:

prețul produsului

categoria

rating-ul vânzătorului

vechimea contului

numărul de rapoarte negative

numărul tranzacțiilor anterioare

țara de livrare / facturare

metoda de plată

Sistemul este format din:

Backend – Flask + scikit-learn; expune endpoint-ul /predict

Frontend – interfață web modernă (HTML/CSS/JS)

Logică JavaScript – analiză euristică client-side + istoric al predicțiilor

Rezultatul final combină două surse:

Risc ML (server-side) – bazat pe modelul Random Forest

Risc euristic JS (client-side) – bazat pe reguli simple

🧠 Modelul de Machine Learning

Algoritm: Random Forest Classifier

Bibliotecă: scikit-learn

Set de date: artificial, generat pentru tranzacții de marketplace

Împărțire date: 80% train / 20% test

Encoding: One-hot encoding pentru variabilele categorice

📊 Performanță model:

Acuratețe: ~95%

Evaluare cu: precision, recall, f1-score, matrice de confuzie

Modelul antrenat este salvat în:

model_fraud.pkl – modelul propriu-zis

model_features.pkl – lista ordinii feature-urilor de input

Backend-ul încarcă automat aceste fișiere la pornire.

Fraud-detection-pe-marketplace-uri/
│
├── backend/
│   ├── app.py               → API Flask (/predict)
│   ├── train.py             → scriptul de antrenare a modelului
│   ├── model_fraud.pkl      → model salvat
│   ├── model_features.pkl   → structura de input
│   └── requirements.txt     → dependențe Python
│
└── frontend/
    ├── index.html           → pagina principală
    ├── predict.html         → formularul + cardul de rezultat
    ├── about.html           → prezentarea proiectului
    ├── css/style.css        → stilizare premium
    └── js/script.js         → logica JS (fetch + euristică + istoric)


🐍 Configurarea backend-ului (Flask + mediu virtual)

Backend-ul rulează într-un mediu virtual Python.

🔍 De ce folosim un mediu virtual?

izolează pachetele necesare proiectului

evită conflictele între versiuni

permite reproducerea exactă pe orice calculator

e standardul profesional pentru proiecte cu Python

▶️ Pași pentru rulare backend

1) Intră în folderul backend:
cd backend

2) Creează mediul virtual:
python3 -m venv venv

3) Activează-l:
source venv/bin/activate

4) Instalează dependențele:
pip install -r requirements.txt

5) Pornește serverul Flask:
python app.py

Dacă rularea a fost realizată corect, vei vedea:
Running on http://127.0.0.1:5000

🌐 Rularea frontend-ului
Frontend-ul este complet static – NU are nevoie de server.

▶️ Pași:
1) Deschide manual în browser:
frontend/index.html

2) Pagina de predicție va trimite cereri către:
http://127.0.0.1:5000/predict

(Asigură-te că backend-ul rulează înainte de a testa formularul)

🖥️ Funcționalități JavaScript (Client-Side)

Proiectul include funcționalități suplimentare în partea de JavaScript, pentru a demonstra logică independentă de backend.

✔ 1. Istoric al predicțiilor

La fiecare predicție, se adaugă un rând într-un tabel:

preț

categorie

număr de rapoarte

probabilitate

nivelul de risc

Istoricul rămâne vizibil pentru toată sesiunea curentă.

✔ 2. Analiză euristică (Heuristic JS Risk)

Pe lângă predicția ML, aplicația calculează un scor de risc secundar, direct în browser.
Regulile sunt intuitive:

Condiție	Riscul adăugat
num_reports > 50	+40%
seller_rating < 2	+20%
account_age_days < 30	+15%
price > 3000	+15%
num_past_transactions < 3	+10%

Scorul final este încadrat astfel:

0–40% → Low risk

40–70% → Medium risk

70–100% → High risk

Acest scor se afișează separat, în card:

Heuristic JS risk: Medium (45%)

Iar la prezentare poți spune:

❝ Am implementat și o analiză client-side pentru a simula un al doilea nivel de verificare, independent de ML. ❞

✔ 3. Card de rezultat dinamic

Culori diferite pentru risc (verde / galben / roșu)

Text actualizat automat

Format responsiv

Afișaj instant după submit

🎨 Design-ul interfeței

Layout modern și minimalist

Elemente clar separate în carduri

Navigare intuitivă pe pagini

Stil premium pentru predicție și istoric

Structură responsivă și ușor de citit

🧪 Cum funcționează aplicația (fluxul utilizatorului)

Utilizatorul accesează predict.html

Completează informațiile tranzacției

JS trimite datele către backend

Backend-ul returnează probabilitatea de fraudă

Frontend-ul calculează și riscul euristic JS

Cardul afișează:

Probabilitatea ML

Nivelul de risc ML

Nivelul de risc JS (euristic)

Tranzacția este adăugată în istoricul vizibil

📷 Capturi de ecran

(Se pot adăuga aici imagini din aplicație)

Exemplu:
![Home](screenshots/home.png)
![Form](screenshots/form.png)
![Result](screenshots/result.png)

🤝 Autori

Georgescu Teodor Mihai – Frontend, JavaScript, UI design, integrare
Gutu Raluca Andreea – Model ML, backend Flask, dataset

🏁 Concluzie

Acest proiect demonstrează integrarea completă dintre:

un model de Machine Learning

o interfață modernă web

un API backend

logică suplimentară client-side

Rezultatul este un sistem educațional care explică modul în care se poate realiza detectarea fraudei într-un marketplace real.

