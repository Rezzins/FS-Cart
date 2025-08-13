import "./index.css";

export default function Plants({ plants, addToCart, cart }) {
  return (
    <div>
      <h2>Plants</h2>
      <div className="plants-grid">
        {plants.map((plant) => {
          const inCart = cart.find((item) => item.id === plant.id);

          return (
            <div key={plant.id} className="plant-card">
              <div className="plant-image">{plant.image}</div>
              <p className="plant-name">{plant.name}</p>
              <button
                className="add-button"
                onClick={() => addToCart(plant.id)}
              >
                {inCart ? "Add More" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
