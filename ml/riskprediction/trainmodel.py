# import import_ipynb
from sklearn.ensemble import RandomForestClassifier
import pandas as pd
from loadcleaning import loaddataset,cleaningDataframe

def train_model(df):
    print(list(df.columns))
    
    if 'id' in df.columns:
        df = df.drop(columns=['id'])
    x=df.drop('risk',axis=1)
    y=df['risk']
    model=RandomForestClassifier(n_estimators=3,max_depth=2,random_state=42)
    model.fit(x,y)
    return model
def getpredictinput(datadict,nameoftype):

    df = pd.DataFrame([datadict])
   
    df = cleaningDataframe(df)
    if 'id' in df.columns:
        df = df.drop(columns=['id'])
    
    return df
def predict(predictdf,model):
    print("MODEL FEATURES:")
    print(model.feature_names_in_)

    print("PREDICT FEATURES:")
    print(predictdf.columns.tolist())
    pred=model.predict(predictdf)
   
    print("prediction----------",pred[0])
    return (pred[0])
   