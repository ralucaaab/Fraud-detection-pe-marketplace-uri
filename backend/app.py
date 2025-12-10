from flask import Flask, request, jsonify
from flask_cors import CORS, cross_origin
import joblib
import pandas as pd
import os

app = Flask(__name__)

# permite request-uri din orice origin (inclusiv 'null' când deschizi HTML local)
CORS(app, resources={r"/*": {"origins": "*"}})

# încărcăm modelul și feature-urile din același folder cu app.py
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model_fraud.pkl")
FEATURES_PATH = os.path.join(BASE_DIR, "model_features.pkl")

model = joblib.load(MODEL_PATH)
feature_names = joblib.load(FEATURES_PATH)


@app.route("/")
def home():
    return "Fraud detection backend is running!"


@app.route("/predict", methods=["POST"])
@cross_origin()  # asigură CORS pe acest endpoint
def predict():
    # datele vin din frontend ca JSON
    data = request.get_json()
    if data is None:
        return jsonify({"error": "No JSON received"}), 400

    # transformăm dict-ul într-un DataFrame cu un singur rând
    df = pd.DataFrame([data])

    # aplicăm aceleași transformări ca în train.py (get_dummies)
    df_encoded = pd.get_dummies(df, drop_first=False)

    # aliniem coloanele cu cele folosite la antrenare (lipsurile devin 0)
    df_encoded = df_encoded.reindex(columns=feature_names, fill_value=0)

    # calculăm probabilitatea de fraudă (clasa 1)
    proba_fraud = model.predict_proba(df_encoded)[0][1]

    return jsonify({
        "fraud_probability": float(proba_fraud)
    })


if __name__ == "__main__":
    # rulează serverul pe http://127.0.0.1:5000
    app.run(debug=True)
