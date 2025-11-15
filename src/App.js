import React, { useState } from "react";

function MinAmountPromo() {
  const [cart, setCart] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [msg, setMsg] = useState("");

  // A simple promo condition
  const promo = {
    code: "SAVE50",
    minAmount: 200,   // must have cart ≥ 200
    discount: 50,
    active: true
  };

  const applyPromo = () => {
    if (promoInput !== promo.code) {
      setMsg("❌ Invalid promo code!");
      return;
    }

    if (!promo.active) {
      setMsg("❌ Promo not active");
      return;
    }

    if (Number(cart) < promo.minAmount) {
      setMsg(`❌ Minimum order ₹${promo.minAmount} required.`);
      return;
    }

    setMsg(`✔ Promo applied! You saved ₹${promo.discount}`);
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>🟦 Minimum Amount Condition</h3>

      <input
        type="number"
        placeholder="Cart Amount"
        value={cart}
        onChange={(e) => setCart(e.target.value)}
      />

      <input
        placeholder="Promo Code"
        value={promoInput}
        style={{ marginLeft: 10 }}
        onChange={(e) => setPromoInput(e.target.value)}
      />

      <button onClick={applyPromo} style={{ marginLeft: 10 }}>
        Apply
      </button>

      <p style={{ marginTop: 10 }}>{msg}</p>
    </div>
  );
}

export default MinAmountPromo;
