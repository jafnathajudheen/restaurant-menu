import React from "react";

function MenuItem({ name, category, price, description, isVegetarian }) {
  return (
    <div className="menu-card">
      <h3>{name}</h3>
      <p className="category">{category}</p>
      <p className="description">{description}</p>
      <p className="price">₹{price}</p>

      {isVegetarian && <span className="veg-badge">Vegetarian</span>}
    </div>
  );
}

export default MenuItem;
