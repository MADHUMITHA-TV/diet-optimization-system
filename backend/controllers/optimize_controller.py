from pulp import LpProblem, LpMinimize, LpVariable, lpSum, value


def optimize_diet(foods, requirements):

    problem = LpProblem(
        "Diet_Optimization",
        LpMinimize
    )


    food_vars = {}

    for food in foods:
        food_vars[food["name"]] = LpVariable(
            food["name"],
            lowBound=0
        )


    # Objective: Minimize Cost

    problem += lpSum(
        food_vars[food["name"]] * food["cost"]
        for food in foods
    )


    # Calories constraint

    problem += lpSum(
        food_vars[food["name"]] * food["calories"]
        for food in foods
    ) >= requirements["calories"]


    # Protein constraint

    problem += lpSum(
        food_vars[food["name"]] * food["protein"]
        for food in foods
    ) >= requirements["protein"]


    # Fat constraint

    problem += lpSum(
        food_vars[food["name"]] * food["fat"]
        for food in foods
    ) <= requirements["fat"]


    problem.solve()


    result = []


    total_calories = 0
    total_protein = 0
    total_fat = 0
    total_cost = 0


    for food in foods:

        quantity = food_vars[food["name"]].value()

        if quantity and quantity > 0:

            result.append({
                "name": food["name"],
                "quantity": round(quantity,2)
            })


            total_calories += quantity * food["calories"]
            total_protein += quantity * food["protein"]
            total_fat += quantity * food["fat"]
            total_cost += quantity * food["cost"]


    return {

        "foods": result,

        "totalCalories": round(total_calories,2),

        "totalProtein": round(total_protein,2),

        "totalFat": round(total_fat,2),

        "totalCost": round(total_cost,2)

    }