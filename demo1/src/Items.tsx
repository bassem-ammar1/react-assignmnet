const DisplayItems = ({ menuItems, addToCart }) => {
  return (
    <div className="menu-list">
      {menuItems.map(item => (
        <div className="menu-item-card" key={item.id}>
          <h2>{item.name}</h2>
          <span>${item.price.toFixed(2)}</span>
          <button className="btn" onClick={() => addToCart(item)}>
            Order
          </button>
        </div>
      ))}
    </div>
  );
};

export default DisplayItems;