import { useState } from "react";
import "./Buy.css";

function Buy() {
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePayment = () => {
    if (paymentMethod === "upi") {
      alert(`Paying via UPI: ${upiId || "No UPI ID entered"}`);
    } else {
      alert(
        `Paying via Card: ${cardNumber || "No card entered"}\nExpiry: ${expiry}\nCVV: ${cvv}`
      );
    }
  };

  return (
    <div className="buy-container">
      <h1 className="checkout-title">Select Payment Method</h1>

      <div className="payment-card">
        {/* UPI Option */}
        <div
          className={`payment-option ${
            paymentMethod === "upi" ? "active" : ""
          }`}
          onClick={() => setPaymentMethod("upi")}
        >
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === "upi"}
            readOnly
          />
          <span>UPI (Enter your UPI ID)</span>
          {paymentMethod === "upi" && (
            <input
              type="text"
              placeholder="user@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="upi-input"
            />
          )}
        </div>

        {/* Card Option */}
        <div
          className={`payment-option ${
            paymentMethod === "card" ? "active" : ""
          }`}
          onClick={() => setPaymentMethod("card")}
        >
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === "card"}
            readOnly
          />
          <span>Credit / Debit Card</span>
          {paymentMethod === "card" && (
            <div className="card-inputs">
              <input
                type="text"
                placeholder="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
              />
              <div className="card-row">
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="CVV"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        <button className="pay-btn" onClick={handlePayment}>
          Pay ₹199
        </button>
      </div>
    </div>
  );
}

export default Buy;





