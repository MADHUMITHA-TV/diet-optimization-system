from pulp import (
    LpProblem,
    LpVariable,
    LpMinimize,
    lpSum,
    LpStatus,
    value,
)


def optimize_diet(foods, min_calories, min_protein, max_fat):

    model = LpProblem("DietOptimization", LpMinimize)

    quantities = {
        food["name"]: LpVariable(food["name"], lowBound=0)
        for food in foods
    }

    model += lpSum(
        quantities[f["name"]] * f["cost"]
        for f in foods
    )

    model += lpSum(
        quantities[f["name"]] * f["calories"]
        for f in foods
    ) >= min_calories

    model += lpSum(
        quantities[f["name"]] * f["protein"]
        for f in foods
    ) >= min_protein

    model += lpSum(
        quantities[f["name"]] * f["fat"]
        for f in foods
    ) <= max_fat

    model.solve()

    result = {
        "status": LpStatus[model.status],
        "foods": [],
        "totalCalories": 0,
        "totalProtein": 0,
        "totalFat": 0,
        "totalCost": 0,
    }

    for food in foods:

        qty = quantities[food["name"]].varValue or 0

        result["foods"].append({
            "name": food["name"],
            "quantity": round(qty, 2)
        })

        result["totalCalories"] += qty * food["calories"]
        result["totalProtein"] += qty * food["protein"]
        result["totalFat"] += qty * food["fat"]
        result["totalCost"] += qty * food["cost"]

    result["totalCalories"] = round(result["totalCalories"], 2)
    result["totalProtein"] = round(result["totalProtein"], 2)
    result["totalFat"] = round(result["totalFat"], 2)
    result["totalCost"] = round(result["totalCost"], 2)

    return result