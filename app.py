# app_refactored_v3.py
# Streamlit UI for the simple Alzheimer's detection demo (updated with clinician feedback)
#
# Version 3 Improvements:
# - UI is now organized into collapsible sections based on clinical categories.
# - A FEATURE_SECTIONS dictionary now drives the entire form layout.
# - Added explicit dropdowns and mappings for categorical features like
#   Ethnicity and EducationLevel as per user request.
# - Updated Gender mapping to 0=Male, 1=Female.

import streamlit as st
import pandas as pd
import joblib
import os

# --- Constants & Configuration ---
DEFAULT_CSV_PATH = "C:\\Users\\Ebha Mollick\\Desktop\\Alzheimer\\alzheimers_disease_data.csv"
DEFAULT_MODEL_PATH = "rf_alzheimer_demo_adapted.pkl"

# --- Mappings for Categorical Features ---
# These maps convert user-friendly UI selections into the numeric values the model expects.
YES_NO_MAP = {'Yes': 1, 'No': 0}
GENDER_MAP = {'Male': 0, 'Female': 1} # Updated as per user spec
ETHNICITY_MAP = {'Caucasian': 0, 'African American': 1, 'Asian': 2, 'Other': 3}
EDUCATION_LEVEL_MAP = {'None': 0, 'High School': 1, "Bachelor's": 2, 'Higher': 3}

# --- UI Layout Definition ---
# This dictionary defines the structure of the UI form.
# The app will create a subheader for each key and render the fields listed in the value.
FEATURE_SECTIONS = {
    "Demographic Details": [
        "Age", "Gender", "Ethnicity", "EducationLevel"
    ],
    "Lifestyle Factors": [
        "BMI", "Smoking", "AlcoholConsumption", "PhysicalActivity", "DietQuality", "SleepQuality"
    ],
    "Medical History": [
        "FamilyHistoryAlzheimers", "CardiovascularDisease", "Diabetes",
        "Depression", "HeadInjury", "Hypertension"
    ],
    "Clinical Measurements": [
        "SystolicBP", "DiastolicBP", "CholesterolTotal", "CholesterolLDL",
        "CholesterolHDL", "CholesterolTriglycerides"
    ],
    "Cognitive and Functional Assessments": [
        "MMSE", "FunctionalAssessment", "MemoryComplaints", "BehavioralProblems", "ADL"
    ],
    "Symptoms": [
        "Confusion", "Disorientation", "PersonalityChanges",
        "DifficultyCompletingTasks", "Forgetfulness"
    ]
}


# --- Page Setup ---
st.set_page_config(page_title="Alzheimer's Demo (Clinician UI)", layout="centered")


# --- Helper Functions (with Caching) ---

@st.cache_resource
def load_model(path):
    """Loads the trained model from a file. Caches the resource."""
    if not os.path.exists(path):
        st.error(f"Model file not found: {path}. Please check the path.")
        return None
    try:
        return joblib.load(path)
    except Exception as e:
        st.error(f"Failed to load model: {e}")
        return None

@st.cache_data
def load_template_csv(path, nrows=200):
    """Loads the template CSV to build the UI. Caches the data."""
    if not os.path.exists(path):
        st.warning(f"Template CSV not found: {path}. App will not auto-generate fields.")
        return None
    try:
        return pd.read_csv(path, nrows=nrows)
    except Exception as e:
        st.warning(f"Failed to read template CSV: {e}")
        return None

def preprocess_for_prediction(raw_data: dict) -> pd.DataFrame:
    """Takes the raw input dict from the UI and prepares a DataFrame for the model."""
    df = pd.DataFrame([raw_data])

    # Map all user-friendly inputs to the numeric formats the model expects
    for col, value in raw_data.items():
        if value in YES_NO_MAP:
            df[col] = df[col].map(YES_NO_MAP)
        elif value in GENDER_MAP:
            df[col] = df[col].map(GENDER_MAP)
        elif value in ETHNICITY_MAP:
            df[col] = df[col].map(ETHNICITY_MAP)
        elif value in EDUCATION_LEVEL_MAP:
            df[col] = df[col].map(EDUCATION_LEVEL_MAP)

    # Coerce all other columns to numeric, making invalid values NaN
    for col in df.columns:
        df[col] = pd.to_numeric(df[col], errors='coerce')
    return df


# --- UI Rendering ---

st.title("Alzheimer's Disease Detection — Classroom Demo")
st.markdown("**IMPORTANT:** This is an educational demo only — **not** a medical diagnostic tool.")

# --- Load Data and Model ---
model = load_model(DEFAULT_MODEL_PATH)
df_template = load_template_csv(DEFAULT_CSV_PATH)

if model is None or df_template is None:
    st.error("App cannot start. A model file and template CSV are required.")
    st.stop()

# --- Prediction Form ---
with st.form("prediction_form"):
    # Section for non-predictive metadata
    with st.expander("Patient Information", expanded=True):
        col1, col2 = st.columns(2)
        with col1:
            st.text_input("Patient ID (for context only)")
        with col2:
            st.date_input("Visit Date (optional)")
    
    st.divider()

    input_data = {}
    
    # Iterate through the defined sections to build the form
    for section_title, section_features in FEATURE_SECTIONS.items():
        with st.expander(section_title, expanded=True):
            cols_per_row = 2
            row_cols = st.columns(cols_per_row)
            
            # Filter for features that are actually in the loaded CSV
            features_in_section = [f for f in section_features if f in df_template.columns]
            
            for i, col_name in enumerate(features_in_section):
                with row_cols[i % cols_per_row]:
                    label = col_name.replace("_", " ").title()
                    
                    # --- Custom Widget Logic ---
                    if col_name == "Gender":
                        input_data[col_name] = st.selectbox(label, options=GENDER_MAP.keys())
                    elif col_name == "Ethnicity":
                        input_data[col_name] = st.selectbox(label, options=ETHNICITY_MAP.keys())
                    elif col_name == "EducationLevel":
                        input_data[col_name] = st.selectbox(label, options=EDUCATION_LEVEL_MAP.keys())
                    elif df_template[col_name].nunique() == 2 and set(df_template[col_name].unique()) == {0, 1}:
                        input_data[col_name] = st.selectbox(label, options=['No', 'Yes'])
                    elif col_name == "Age":
                        input_data[col_name] = st.number_input(label, min_value=0, max_value=120, value=70, step=1, format="%d")
                    else: # Default to number input
                        unit = ' (mmHg)' if 'BP' in col_name else ' (mg/dL)' if 'Cholesterol' in col_name else ''
                        default_val = float(df_template[col_name].median())
                        input_data[col_name] = st.number_input(label + unit, value=default_val)
                        
    st.divider()
    submitted = st.form_submit_button("Analyze and Predict Patient Status", type="primary")

# --- Prediction Logic and Output ---
if submitted:
    try:
        processed_df = preprocess_for_prediction(input_data)
        
        # Ensure column order matches the model's training data
        if hasattr(model, 'feature_names_in_'):
             processed_df = processed_df[model.feature_names_in_]

        prediction = model.predict(processed_df)[0]
        probability = model.predict_proba(processed_df)[0]

        st.subheader("Prediction Result")
        diagnosis = "Positive for AD signs" if prediction == 1 else "Negative for AD signs"
        st.metric(label="**Predicted Diagnosis**", value=diagnosis)
        st.progress(probability[1], text=f"Model Confidence: {probability[1]:.1%}")
        
        st.info("Reminder: 0 = Negative (Control), 1 = Positive (Demented). This is a demo model.", icon="ℹ️")

    except Exception as e:
        st.error(f"An error occurred during prediction: {e}", icon="🚨")