from flask import Flask
from flask_cors import CORS

from routes.foods import food_bp
from routes.optimize import optimize_route


app = Flask(__name__)

CORS(app)


app.register_blueprint(food_bp)
app.register_blueprint(optimize_route)


if __name__ == "__main__":
    app.run(debug=True)