from database.db import get_connection


def get_all_foods():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM foods ORDER BY id")
    foods = cursor.fetchall()

    cursor.close()
    conn.close()

    return foods


def add_food(data):
    conn = get_connection()
    cursor = conn.cursor()

    query = """
    INSERT INTO foods
    (name, category, calories, protein, fat, cost)
    VALUES (%s,%s,%s,%s,%s,%s)
    """

    values = (
        data["name"],
        data["category"],
        data["calories"],
        data["protein"],
        data["fat"],
        data["cost"],
    )

    cursor.execute(query, values)
    conn.commit()

    cursor.close()
    conn.close()

    return {"message": "Food added successfully"}


def update_food(id, data):
    conn = get_connection()
    cursor = conn.cursor()

    query = """
    UPDATE foods
    SET
    name=%s,
    category=%s,
    calories=%s,
    protein=%s,
    fat=%s,
    cost=%s
    WHERE id=%s
    """

    values = (
        data["name"],
        data["category"],
        data["calories"],
        data["protein"],
        data["fat"],
        data["cost"],
        id,
    )

    cursor.execute(query, values)
    conn.commit()

    cursor.close()
    conn.close()

    return {"message": "Food updated successfully"}


def delete_food(id):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM foods WHERE id=%s", (id,))
    conn.commit()

    cursor.close()
    conn.close()

    return {"message": "Food deleted successfully"}