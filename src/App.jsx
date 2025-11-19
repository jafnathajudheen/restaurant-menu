import React from "react";
import MenuItem from "./components/MenuItem";
import { mainCourses, desserts } from "./data";

function App() {
  const totalItems = mainCourses.length + desserts.length;
  const year = new Date().getFullYear();

  return (
    <div className="container">
      
      {/* Header Section */}
      <header>
        <h1>Jafna's Restaurant</h1>
        <p className="tagline">Delicious Food, Made Fresh Daily</p>
      </header>

      {/* Main Courses */}
      <section>
        <h2>Main Courses</h2>
        <div className="menu-grid">
          {mainCourses.map((item, index) => (
            <MenuItem key={index} {...item} />
          ))}
        </div>
      </section>

      {/* Desserts */}
      <section>
        <h2>Desserts</h2>
        <div className="menu-grid">
          {desserts.map((item, index) => (
            <MenuItem key={index} {...item} />
          ))}
        </div>
      </section>

      {/* Restaurant Info */}
      <section className="info-box">
        <h3>Total Items on Menu: {totalItems}</h3>
        <p>Open Daily: 11 AM - 10 PM</p>
        <p>Contact: +91 98765 43210</p>
      </section>

      {/* Footer */}
      <footer>
        <p>© {year} Jafna's Restaurant</p>
        <p>Email: jafnasfood@example.com</p>
      </footer>
    </div>
  );
}

export default App;
