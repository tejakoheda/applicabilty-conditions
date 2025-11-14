import React, { useState } from "react";

function PromoCodeExample() {
  const [cartAmount, setCartAmount] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [message, setMessage] = useState("");

  const promo = {
    code: "git ",
    type: "percent",
    value: 10,
    minAmount: 200,        // valid only if cart ≥ 200
    active: true,
  };

  const applyPromo = () => {
    if (promoCode !== promo.code) {
      setMessage("❌ Invalid promo code!");
      return;
    }

    if (!promo.active) {
      setMessage("❌ Promo code is not active!");
      return;
    }

    if (Number(cartAmount) < promo.minAmount) {
      setMessage(`❌ Minimum order ₹${promo.minAmount} required.`);
      return;
    }

    const discount =
      promo.type === "percent"
        ? (promo.value / 100) * Number(cartAmount)
        : promo.value;

    setMessage(`✔️ Promo applied! You saved ₹${discount}`);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>🎉 Promo Code Example</h2>

      <input
        type="number"
        placeholder="Cart Amount"
        value={cartAmount}
        onChange={(e) => setCartAmount(e.target.value)}
      />

      <input
        placeholder="Enter Promo Code"
        value={promoCode}
        onChange={(e) => setPromoCode(e.target.value)}
        style={{ marginLeft: 10 }}
      />

      <button onClick={applyPromo} style={{ marginLeft: 10 }}>
        Apply
      </button>

      <p style={{ marginTop: 10 }}>{message}</p>
    </div>
  );
}

export default PromoCodeExample;
