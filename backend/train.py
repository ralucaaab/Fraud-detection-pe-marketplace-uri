import pandas as pd
import numpy as np
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

#load dataset
df = pd.read_csv("../data/fraud_marketplace.csv")

#target variable
y = df["is_fraud"]
X = df.drop("is_fraud", axis=1)

#one-hot encoding
X_encoded = pd.get_dummies(X, drop_first=False)

#train/test split
X_train, X_test, y_train, y_test = train_test_split(
    X_encoded,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

#train model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42,
    class_weight="balanced"
)

model.fit(X_train, y_train)

#evaluate
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)

print(f"\nAccuracy: {accuracy:.4f}")
print("\nClassification report:")
print(classification_report(y_test, y_pred))
print("\nConfusion matrix:")
print(confusion_matrix(y_test, y_pred))

#save model
joblib.dump(model, "model_fraud.pkl")

feature_names = X_encoded.columns.tolist()
joblib.dump(feature_names, "model_features.pkl")

print("\nModel and features saved successfully in backend/ folder (current directory)")
