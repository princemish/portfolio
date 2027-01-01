# Multiple Disease Prediction

This academic prototype uses a separate input form for each condition. A person chooses the condition before entering measurements, so the interface can ask for the inputs the selected model expects.

## Model selection

| Streamlit form | Classifier trained in Google Colab |
| --- | --- |
| Diabetes | Support vector machine |
| Heart disease | Logistic regression |
| Parkinson’s disease | Support vector machine |

## From training to inference

Training runs in a Python notebook. The Streamlit application collects measurements, routes them to the selected trained model and displays its classification.

A useful regression test would compare the prediction for the same example in the notebook and the web form. This can catch changes in input order or preprocessing between training and inference.

This prototype has no documented clinical validation. Its output is for demonstration only.

[Interactive workflow](https://princemish.github.io/portfolio/#project-01)
