import pandas as pd
from sklearn.preprocessing import LabelEncoder
import numpy as np
def getcolumnbasedontype(nameoftype):
    diabetes_columns = [
    "id",
    "age",
    "height",
    "weight",
    "BMI",
    "systolicbp",
    "diastolicbp",
    "bloodsugar",
    "cholesterol",
    "heartrate",
    "oxygenlevel",
    "risk"
    ]
    pregnancy_columns = [
            "id",
            "age",
            "height",
            "weight",
            "BMI",
            "systolicbp",
            "diastolicbp",
            "bloodsugar",
            "bodytemperature",
            "numberofweeks",
            "hemoglobin",
            "risk"
    ]
    if(nameoftype=='pregnancy'):
        return pregnancy_columns 
    elif(nameoftype=='diabetes'):
        return  diabetes_columns
def loaddataset(data,nameoftype):
    column=getcolumnbasedontype(nameoftype)
    df=pd.DataFrame(data,columns=column)
    return df
def cleaningDataframe(df):
    l=LabelEncoder()
   
    if 'risk' in df.columns:
        df['risk']=l.fit_transform(df['risk'])
   
    numeric_cols = df.select_dtypes(include=['int64', 'float64']).columns
    df[numeric_cols] = df[numeric_cols].fillna(df[numeric_cols].mean())
    for col in df.columns:
        if df[col].dtype != 'object':
            q1=df[col].quantile(0.25)
            q3=df[col].quantile(0.75)
            iqr=q3-q1
            low=q1-iqr*1.5
            high=q3+iqr*1.5
            df[col]=np.where(df[col]<low,low,df[col])
            df[col]=np.where(df[col]>high,high,df[col])
    
    if 'risk' in df.columns:
       
        print(l.classes_)
       
    return df
def get_guidance(disease_type, risk):

    if disease_type == "pregnancy":

        if risk == "Low":
            return {
                "medical": "Continue regular checkups and supplements.",
                "diet": "Eat green leafy vegetables, fruits, milk, eggs, dal, and iron-rich foods."
            }

        elif risk == "Moderate":
            return {
                "medical": "Monitor BP and sugar regularly. Increase doctor visits.",
                "diet": "Reduce salt intake. Avoid junk food. Eat high-protein foods like pulses, nuts, boiled eggs."
            }

        elif risk == "High":
            return {
                "medical": "Immediate medical consultation required.",
                "diet": "Strict low-salt diet. Avoid sweets. Take iron-rich foods and follow doctor-prescribed diet."
            }

    elif disease_type == "diabetes":

        if risk == "Low":
            return {
                "medical": "Maintain healthy lifestyle.",
                "diet": "Eat whole grains, vegetables, fruits (low GI), and avoid excess sugar."
            }

        elif risk == "Moderate":
            return {
                "medical": "Monitor glucose daily.",
                "diet": "Avoid white rice, sweets, sugary drinks. Prefer millets, oats, green vegetables."
            }

        elif risk == "High":
            return {
                "medical": "Immediate endocrinologist consultation required.",
                "diet": "Strict diabetic diet. No sweets, no sugary drinks. Eat fiber-rich foods and controlled carbohydrates."
            }

    
    
    
    