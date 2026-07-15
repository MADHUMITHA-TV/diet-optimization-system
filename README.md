# 🥗 Diet Optimization System

A beginner-friendly **Full Stack Web Application** that demonstrates **Optimization Mathematics using Linear Programming**. The application finds the **minimum-cost combination of foods** that satisfies user-defined nutritional requirements.

## 📌 Project Overview

The Diet Optimization System helps users create a cost-effective diet plan based on nutritional constraints. Users can manage food items and specify their daily nutritional requirements, while the system uses **Linear Programming (PuLP)** to calculate the optimal food quantities that minimize total cost.

This project demonstrates the practical application of **Optimization Techniques** in software development using a modern full-stack architecture.

---

## 🚀 Features

### Food Management

* View all available food items
* Add new food items
* Delete existing food items
* Store food information in MySQL database

### Diet Optimization

* Enter minimum calorie requirement
* Enter minimum protein requirement
* Enter maximum fat limit
* Find the cheapest possible diet satisfying all constraints

### Optimization Result

* Optimized quantity of each selected food
* Total Calories
* Total Protein
* Total Fat
* Total Cost

---

## 🧮 Optimization Model

### Objective Function

Minimize:

**Total Cost = Σ (Food Quantity × Food Cost)**

### Subject to

* Total Calories ≥ Required Calories
* Total Protein ≥ Required Protein
* Total Fat ≤ Maximum Fat
* Food Quantity ≥ 0

The optimization is solved using the **PuLP Linear Programming** library.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Material UI
* Axios
* React Router

### Backend

* Python
* Flask
* Flask-CORS
* PuLP

### Database

* MySQL

---

## 📂 Project Structure

```text
diet-optimization-system/

│
├── backend/
│
│   ├── app.py
│   ├── config.py
│   │
│   ├── database/
│   │      └── db.py
│   │
│   ├── routes/
│   │      ├── foods.py
│   │      └── optimize.py
│   │
│   ├── controllers/
│   │      ├── food_controller.py
│   │      └── optimize_controller.py
│   │
│   ├── optimizer/
│   │      └── diet_optimizer.py
│   │
│   └── requirements.txt
│
└── frontend/
    │
    ├── src/
    │
    ├── pages/
    │      ├── Dashboard/
    │      └── Foods/
    │
    ├── components/
    │      ├── Navbar/
    │      ├── Sidebar/
    │      ├── FoodTable/
    │      ├── AddFoodDialog/
    │      ├── EditFoodDialog/
    │      ├── DashboardCard/
    │      └── ResultTable/
    │
    ├── services/
    │
    └── App.js
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/MADHUMITHA-TV/diet-optimization-system.git

cd diet-optimization-system
```

---

### Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

python app.py
```

Backend runs on:

```
http://127.0.0.1:5000
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

## 🗄️ Database

Create a MySQL database:

```sql
CREATE DATABASE diet_optimizer;
```

Configure your database credentials inside:

```
backend/config.py
```

---

## 🔌 API Endpoints

### Food APIs

| Method | Endpoint      | Description    |
| ------ | ------------- | -------------- |
| GET    | `/foods`      | Get all foods  |
| POST   | `/foods`      | Add a new food |
| PUT    | `/foods/{id}` | Update food    |
| DELETE | `/foods/{id}` | Delete food    |

### Optimization API

| Method | Endpoint    | Description            |
| ------ | ----------- | ---------------------- |
| POST   | `/optimize` | Calculate optimal diet |

---

## 📊 Sample Input

```json
{
  "requirements": {
    "calories": 2000,
    "protein": 100,
    "fat": 70
  }
}
```

---

## 📈 Sample Output

```json
{
  "foods": [
    {
      "name": "Rice",
      "quantity": 5.46
    },
    {
      "name": "Egg",
      "quantity": 12.83
    },
    {
      "name": "Chicken",
      "quantity": 0.04
    }
  ],
  "totalCalories": 2000.0,
  "totalProtein": 100.0,
  "totalFat": 70.0,
  "totalCost": 215.39
}
```

---

## 🎯 Learning Outcomes

* Full Stack Application Development
* REST API Development with Flask
* React Component-Based Architecture
* CRUD Operations
* MySQL Database Integration
* Linear Programming using PuLP
* Mathematical Optimization
* Client-Server Communication with Axios

---

## 📌 Future Enhancements

* Edit food details
* Food category filtering
* Nutrition charts
* Authentication and user accounts
* Save optimized diet history
* Export optimization results as PDF

---

## 👩‍💻 Author

**Madhumitha T V**

GitHub: [https://github.com/MADHUMITHA-TV](https://github.com/MADHUMITHA-TV)
