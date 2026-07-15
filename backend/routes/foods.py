from flask import Blueprint, jsonify, request

from controllers.food_controller import (
    get_all_foods,
    add_food,
    update_food,
    delete_food,
)

food_bp = Blueprint("foods", __name__)


@food_bp.route("/foods", methods=["GET"])
def get_foods():
    foods = get_all_foods()
    return jsonify(foods)


@food_bp.route("/foods", methods=["POST"])
def create_food():
    data = request.json
    return jsonify(add_food(data))


@food_bp.route("/foods/<int:id>", methods=["PUT"])
def edit_food(id):
    data = request.json
    return jsonify(update_food(id, data))


@food_bp.route("/foods/<int:id>", methods=["DELETE"])
def remove_food(id):
    return jsonify(delete_food(id))