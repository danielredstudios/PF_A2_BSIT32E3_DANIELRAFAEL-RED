function CheckoutForm() {
  const cartItems = [
    { name: 'Premium Package', description: 'Full access to all features', price: 12 },
    { name: 'Cloud Storage', description: 'Extra storage space', price: 8 },
    { name: 'Support Plan', description: 'Priority email support', price: 5 }
  ];

  const promoCode = { code: 'LAUNCH20', discount: 5 };
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const total = subtotal - promoCode.discount;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Proceeding to checkout...');
  };

  return (
    <div className="container py-5">
      <div className="py-5 text-center">
        <h1 className="h2 mb-4">Checkout</h1>
        <p className="lead">
          Review your order and complete the payment process below.
        </p>
      </div>

      <div className="row g-5">
        {/* Cart Summary */}
        <div className="col-md-5 col-lg-4 order-md-last">
          <h4 className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-primary">Your Cart</span>
            <span className="badge bg-primary rounded-pill">{cartItems.length}</span>
          </h4>
          <ul className="list-group mb-3">
            {cartItems.map((item, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between lh-sm">
                <div>
                  <h6 className="my-0">{item.name}</h6>
                  <small className="text-body-secondary">{item.description}</small>
                </div>
                <span className="text-body-secondary">${item.price}</span>
              </li>
            ))}
            <li className="list-group-item d-flex justify-content-between bg-body-tertiary">
              <div className="text-success">
                <h6 className="my-0">Promo Code</h6>
                <small>{promoCode.code}</small>
              </div>
              <span className="text-success">−${promoCode.discount}</span>
            </li>
            <li className="list-group-item d-flex justify-content-between">
              <span>Total (USD)</span>
              <strong>${total}</strong>
            </li>
          </ul>
          <form className="card p-2">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Promo code"
                defaultValue={promoCode.code}
              />
              <button type="submit" className="btn btn-secondary">
                Redeem
              </button>
            </div>
          </form>
        </div>

        {/* Billing Form */}
        <div className="col-md-7 col-lg-8">
          <h4 className="mb-3">Billing Address</h4>
          <form className="needs-validation" onSubmit={handleSubmit} noValidate>
            <div className="row g-3">
              <div className="col-sm-6">
                <label htmlFor="firstName" className="form-label">
                  First Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="firstName"
                  required
                />
                <div className="invalid-feedback">Valid first name is required.</div>
              </div>

              <div className="col-sm-6">
                <label htmlFor="lastName" className="form-label">
                  Last Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="lastName"
                  required
                />
                <div className="invalid-feedback">Valid last name is required.</div>
              </div>

              <div className="col-12">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <div className="input-group has-validation">
                  <span className="input-group-text">@</span>
                  <input
                    type="text"
                    className="form-control"
                    id="username"
                    placeholder="Username"
                    required
                  />
                  <div className="invalid-feedback">Username is required.</div>
                </div>
              </div>

              <div className="col-12">
                <label htmlFor="email" className="form-label">
                  Email <span className="text-body-secondary">(Optional)</span>
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="you@example.com"
                />
                <div className="invalid-feedback">Please enter a valid email address.</div>
              </div>

              <div className="col-12">
                <label htmlFor="address" className="form-label">
                  Address
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="address"
                  placeholder="1234 Main St"
                  required
                />
                <div className="invalid-feedback">Please enter your address.</div>
              </div>

              <div className="col-12">
                <label htmlFor="address2" className="form-label">
                  Address 2 <span className="text-body-secondary">(Optional)</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="address2"
                  placeholder="Apartment or suite"
                />
              </div>

              <div className="col-md-5">
                <label htmlFor="country" className="form-label">
                  Country
                </label>
                <select className="form-select" id="country" required>
                  <option value="">Choose...</option>
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                </select>
                <div className="invalid-feedback">Please select a valid country.</div>
              </div>

              <div className="col-md-4">
                <label htmlFor="state" className="form-label">
                  State
                </label>
                <select className="form-select" id="state" required>
                  <option value="">Choose...</option>
                  <option>California</option>
                  <option>Texas</option>
                  <option>Florida</option>
                </select>
                <div className="invalid-feedback">Please provide a valid state.</div>
              </div>

              <div className="col-md-3">
                <label htmlFor="zip" className="form-label">
                  Zip
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="zip"
                  placeholder="12345"
                  required
                />
                <div className="invalid-feedback">Zip code is required.</div>
              </div>
            </div>

            <hr className="my-4" />

            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="same-address"
              />
              <label className="form-check-label" htmlFor="same-address">
                Shipping address is the same as my billing address
              </label>
            </div>

            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="save-info"
                defaultChecked
              />
              <label className="form-check-label" htmlFor="save-info">
                Save this information for next time
              </label>
            </div>

            <hr className="my-4" />

            <h4 className="mb-3">Payment Method</h4>

            <div className="my-3">
              <div className="form-check">
                <input
                  id="credit"
                  name="paymentMethod"
                  type="radio"
                  className="form-check-input"
                  defaultChecked
                  required
                />
                <label className="form-check-label" htmlFor="credit">
                  Credit Card
                </label>
              </div>
              <div className="form-check">
                <input
                  id="debit"
                  name="paymentMethod"
                  type="radio"
                  className="form-check-input"
                  required
                />
                <label className="form-check-label" htmlFor="debit">
                  Debit Card
                </label>
              </div>
              <div className="form-check">
                <input
                  id="paypal"
                  name="paymentMethod"
                  type="radio"
                  className="form-check-input"
                  required
                />
                <label className="form-check-label" htmlFor="paypal">
                  PayPal
                </label>
              </div>
            </div>

            <div className="row gy-3">
              <div className="col-md-6">
                <label htmlFor="cc-name" className="form-label">
                  Name on Card
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="cc-name"
                  required
                />
                <small className="text-body-secondary">
                  Full name as displayed on card
                </small>
                <div className="invalid-feedback">Name on card is required.</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="cc-number" className="form-label">
                  Credit Card Number
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="cc-number"
                  placeholder="1234 5678 9012 3456"
                  required
                />
                <div className="invalid-feedback">
                  Credit card number is required.
                </div>
              </div>

              <div className="col-md-3">
                <label htmlFor="cc-expiration" className="form-label">
                  Expiration (MM/YY)
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="cc-expiration"
                  placeholder="12/25"
                  required
                />
                <div className="invalid-feedback">Expiration date is required.</div>
              </div>

              <div className="col-md-3">
                <label htmlFor="cc-cvv" className="form-label">
                  CVV
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="cc-cvv"
                  placeholder="123"
                  required
                />
                <div className="invalid-feedback">Security code is required.</div>
              </div>
            </div>

            <hr className="my-4" />

            <button className="w-100 btn btn-primary btn-lg" type="submit">
              Complete Purchase
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CheckoutForm;
