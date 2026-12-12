from pathlib import Path

import pandas as pd
import streamlit as st
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier


FEATURES = ["sepal_length", "sepal_width", "petal_length", "petal_width"]
PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = PROJECT_ROOT / "dataset" / "iris.csv"


@st.cache_data
def load_data():
    data = pd.read_csv(DATA_PATH)
    missing_columns = set(FEATURES + ["species"]) - set(data.columns)
    if missing_columns:
        raise ValueError(f"Dataset is missing required columns: {', '.join(sorted(missing_columns))}")
    return data


@st.cache_resource
def train_model(data):
    features = data[FEATURES]
    labels = data["species"]
    x_train, x_test, y_train, y_test = train_test_split(
        features, labels, test_size=0.2, random_state=42, stratify=labels
    )
    model = KNeighborsClassifier(n_neighbors=5)
    model.fit(x_train, y_train)
    accuracy = accuracy_score(y_test, model.predict(x_test))
    return model, accuracy


st.set_page_config(page_title="Iris Flower Prediction", page_icon="🌸", layout="wide")
st.title("Iris Flower Prediction")
st.write("Explore the Iris dataset and predict a flower species from its measurements.")

try:
    data = load_data()
except FileNotFoundError:
    st.error(f"Dataset not found at `{DATA_PATH}`. Make sure `dataset/iris.csv` exists.")
    st.stop()
except ValueError as error:
    st.error(str(error))
    st.stop()

model, accuracy = train_model(data)

metric_columns = st.columns(3)
metric_columns[0].metric("Flowers in dataset", len(data))
metric_columns[1].metric("Species", data["species"].nunique())
metric_columns[2].metric("Model test accuracy", f"{accuracy:.1%}")

left_column, right_column = st.columns(2)

with left_column:
    st.subheader("Explore the dataset")
    x_axis = st.selectbox("Horizontal axis", FEATURES, index=2)
    y_axis = st.selectbox("Vertical axis", FEATURES, index=3)
    st.scatter_chart(data, x=x_axis, y=y_axis, color="species")

with right_column:
    st.subheader("Predict a flower")
    values = {}
    for feature in FEATURES:
        values[feature] = st.number_input(
            feature.replace("_", " ").title(),
            min_value=0.0,
            max_value=10.0,
            value=float(data[feature].median()),
            step=0.1,
        )

    if st.button("Predict species", type="primary"):
        prediction = model.predict(pd.DataFrame([values], columns=FEATURES))[0]
        st.success(f"Predicted species: **{prediction.title()}**")

with st.expander("Preview dataset"):
    st.dataframe(data, width="stretch")
