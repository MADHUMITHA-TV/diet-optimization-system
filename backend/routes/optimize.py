from flask import Blueprint, request, jsonify

from controllers.optimize_controller import optimize_diet


optimize_route = Blueprint(
    "optimize",
    __name__
)


@optimize_route.route("/optimize", methods=["POST"])
def optimize():

    data = request.json


    foods = data["foods"]

    requirements = data["requirements"]


    result = optimize_diet(
        foods,
        requirements
    )


    return jsonify(result)