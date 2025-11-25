const DisplayCart = ({ cart }) => {
  return (
    <div className="cart-list">
      {cart.length === 0 && <p>No items in cart</p>}
      
      {cart.map(item => (
        <div key={item.id} className="cart-item-card">
          <span>{item.name}</span>
          <span>{item.price}</span>
        </div>
      ))}
    </div>
  );
};

export default DisplayCart;