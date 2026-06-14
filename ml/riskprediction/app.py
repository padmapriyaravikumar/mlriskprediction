from flask import Flask, request, jsonify
from flask_cors import CORS
import warnings
warnings.filterwarnings('ignore')
from sqlconnection import sqlConnection
from loadcleaning import loaddataset, cleaningDataframe, get_guidance
from trainmodel import train_model, getpredictinput, predict
app = Flask(__name__)
CORS(app)

classdict = {
    1: "Low",
    2: "Moderate",
    0: "High"
}


@app.route("/diabetes", methods=["POST"])
def diabetes():

    
    data = request.json

    nameoftype = data.get("type")
    data.pop("type",None)
    
    if(type==diabetes):
        tablename = "riskofdiabetes"
    else:
        tablename = "riskofpregnancy"
    
    db_data = sqlConnection(tablename)

    
    df = loaddataset(db_data, nameoftype)
    df = cleaningDataframe(df)

    model = train_model(df)

    predictdf = getpredictinput(data, nameoftype)

    
    pred = predict(predictdf, model)
    pred = pred.astype(int)

    riskprediction = classdict.get(pred)

   
    guidance = get_guidance(nameoftype, riskprediction)

  
    return jsonify({
        "type": nameoftype,
        "risk": riskprediction,
        "guidance": guidance
    })


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )