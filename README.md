# Iris Flower Classification

An interactive machine learning application that classifies Iris flowers into three species based on their physical measurements. Built using Python, Scikit-learn, and Streamlit.

## Project Overview

This project implements a supervised machine learning classification model to predict the species of an Iris flower using four input features:

- Sepal length
- Sepal width
- Petal length
- Petal width

The application provides an interactive dashboard where users can explore the dataset, visualize feature relationships, and make predictions using custom measurements.

## Machine Learning Approach

**Algorithm:** K-Nearest Neighbors (KNN)

The project follows these steps:

1. Load and validate the Iris dataset using Pandas.
2. Separate the input features and target labels.
3. Split the dataset into training and testing sets using an 80:20 ratio.
4. Train a KNN classifier with 5 nearest neighbors.
5. Evaluate model performance using classification accuracy.
6. Use the trained model to predict flower species from user-provided measurements.

The train-test split uses `random_state=42` and stratification to maintain species proportions across both sets.

## Features

- Interactive flower species prediction.
- Dataset exploration and preview.
- Interactive scatter plot for feature visualization.
- Model accuracy displayed on the dashboard.
- Customizable flower measurements.

## Technologies Used

- Python
- Pandas
- NumPy (not directly required by the current application code)
- Scikit-learn
- Streamlit

## Project Structure

```text
iris-flower-classification/
│
├── .streamlit/
│   └── config.toml
│
├── dataset/
│   └── iris.csv
│
├── iris_ prediction.py/
│   └── app.py
│
├── iris_dashboard.jsx
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/notsoclandestine/iris-flower-classification.git
```

**2. Navigate to the project directory**

```bash
cd iris-flower-classification
```

**3. Create a virtual environment**

```bash
python -m venv venv
```

**4. Activate the virtual environment**

Windows:

```bash
venv\Scripts\activate
```

**5. Install dependencies**

```bash
pip install -r requirements.txt
```

**6. Run the Streamlit application**

```bash
streamlit run "iris_ prediction.py/app.py"
```

The application will open in your browser.

## Model Evaluation

The model is evaluated using classification accuracy on a held-out test set. The measured accuracy is calculated when the application runs and displayed directly on the dashboard.

## Future Improvements

- Evaluate performance using cross-validation.
- Compare KNN with other classification algorithms.
- Add a confusion matrix and detailed classification metrics.
- Improve model optimization and hyperparameter selection.
- Add more interactive data visualizations.

## Author

**Anjali Manglani**

B.Tech – Robotics and Artificial Intelligence  
Indore Institute of Science and Technology, India

GitHub: [@notsoclandestine](https://github.com/notsoclandestine)
