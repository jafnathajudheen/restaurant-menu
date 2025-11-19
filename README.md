# Restaurant Menu Display

A responsive React application that showcases a restaurant's food menu using reusable components, category-wise lists, and clean UI styling. Built using **Vite + React**.

---

## 🧩 Features

### 🔹 Header Section
- Displays the restaurant name and tagline.

### 🔹 MenuItem Component
Reusable component that displays:
- `name` — Dish name  
- `category` — Appetizer / Main Course / Dessert / Beverage  
- `price` — Price of the dish  
- `description` — Short description  
- `isVegetarian` — Shows a **vegetarian badge** when true  
- Proper JSX structure + conditional rendering

### 🔹 Menu Lists Section
- Main Courses → minimum 4 items  
- Desserts → minimum 3 items  
- Items stored in arrays  
- Rendered using `.map()`  
- Every item has a unique `key`  

### 🔹 Restaurant Info Section
- Total number of menu items  
- Opening hours  
- Contact phone number or address  

### 🔹 Footer Section
- Restaurant name  
- Email / website  
- Current year (© 2025)

---

## 📁 Project Structure

```
restaurant-menu/
│── src/
│   ├── components/
│   │   └── MenuItem.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│── public/
│── package.json
│── README.md
```

---

## 🛠️ Technologies Used
- React  
- Vite  
- JavaScript (ES6)  
- CSS  

---

## 🔧 Installation & Setup (Run Locally)

1. Clone the repository:
```
git clone https://github.com/your-username/restaurant-menu.git
```

2. Go into the project folder:
```
cd restaurant-menu
```

3. Install dependencies:
```
npm install
```

4. Start the development server:
```
npm run dev
```

Your app will be live at:

```
http://localhost:5173
```

---

## 🔗 Links

- **GitHub Repository:** (add your link)
- **Live Website (Vercel/Netlify):** (add your deployed link)

---

## 📦 Deployment Notes

- Make sure node_modules is not included in your submission ZIP.
- Confirm your live link works before submitting.
- Ensure GitHub repository is public.

---

## ✅ Assignment Requirements Covered
- Reusable component (`MenuItem`)
- Conditional rendering (Vegetarian badge)
- Category-wise menu lists using arrays + `.map()`
- Unique keys for each item
- Proper component structure
- Clean UI with CSS styling
- Working README
- GitHub + Vercel deployment



