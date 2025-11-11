import React, { useState } from "react";

function PricingForm() {
  const [type, setType] = useState("flat");

  const [flatPrice, setFlatPrice] = useState("");
  const [sizes, setSizes] = useState({ small: "", medium: "", large: "" });
  const [days, setDays] = useState({ weekday: "", weekend: "" });
  const [slabs, setSlabs] = useState([{ from: "", to: "", price: "" }]);

  const handleSlabChange = (index, field, value) => {
    const newSlabs = [...slabs];
    newSlabs[index][field] = value;
    setSlabs(newSlabs);
  };

  const addSlab = () => {
    setSlabs([...slabs, { from: "", to: "", price: "" }]);
  };

  const removeSlab = (index) => {
    const newSlabs = slabs.filter((_, i) => i !== index);
    setSlabs(newSlabs);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { type, flatPrice, sizes, days, slabs };
    console.log("Form Data:", data);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🍕 Pizza Pricing Form</h2>

      {/* Pricing Type Selector */}
      <label>Choose Pricing Type: </label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="flat">Flat</option>
        <option value="size">Size-based</option>
        <option value="day">Day-wise</option>
        <option value="slab">Slab-based</option>
      </select>

      <hr />

      {/* Flat Price */}
      {type === "flat" && (
        <div>
          <label>Flat Price (₹): </label>
          <input
            type="number"
            value={flatPrice}
            onChange={(e) => setFlatPrice(e.target.value)}
          />
        </div>
      )}

      {/* Size-based Price */}
      {type === "size" && (
        <div>
          <h4>Size Based Pricing</h4>
          <label>Small (₹): </label>
          <input
            type="number"
            value={sizes.small}
            onChange={(e) => setSizes({ ...sizes, small: e.target.value })}
          />
          <br />
          <label>Medium (₹): </label>
          <input
            type="number"
            value={sizes.medium}
            onChange={(e) => setSizes({ ...sizes, medium: e.target.value })}
          />
          <br />
          <label>Large (₹): </label>
          <input
            type="number"
            value={sizes.large}
            onChange={(e) => setSizes({ ...sizes, large: e.target.value })}
          />
        </div>
      )}

      {/* Day-wise Price */}
      {type === "day" && (
        <div>
          <h4>Day Wise Pricing</h4>
          <label>Weekday Price (₹): </label>
          <input
            type="number"
            value={days.weekday}
            onChange={(e) => setDays({ ...days, weekday: e.target.value })}
          />
          <br />
          <label>Weekend Price (₹): </label>
          <input
            type="number"
            value={days.weekend}
            onChange={(e) => setDays({ ...days, weekend: e.target.value })}
          />
        </div>
      )}

      {/* Slab-based Pricing */}
      {type === "slab" && (
        <div>
          <h4>Slab Based Pricing</h4>
          {slabs.map((slab, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              <input
                type="number"
                placeholder="From"
                value={slab.from}
                onChange={(e) => handleSlabChange(index, "from", e.target.value)}
              />
              <input
                type="number"
                placeholder="To"
                value={slab.to}
                onChange={(e) => handleSlabChange(index, "to", e.target.value)}
              />
              <input
                type="number"
                placeholder="Price"
                value={slab.price}
                onChange={(e) => handleSlabChange(index, "price", e.target.value)}
              />
              <button type="button" onClick={() => removeSlab(index)}>
                ❌
              </button>
            </div>
          ))}
          <button type="button" onClick={addSlab}>
            ➕ Add Slab
          </button>
        </div>
      )}

      <hr />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default PricingForm;
