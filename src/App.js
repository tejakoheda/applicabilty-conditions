import React, { useState } from "react";

function CouponForm() {
  const [code, setCode] = useState("");
  const [type, setType] = useState("percent"); // 'percent' or 'flat'
  const [value, setValue] = useState("");
  const [maxUsage, setMaxUsage] = useState(1);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [active, setActive] = useState(true);

  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState("");

  const validate = () => {
    const errs = [];

    if (!code.trim()) errs.push("Coupon code is required.");
    if (!value || Number(value) <= 0) errs.push("Value must be greater than 0.");
    if (type === "percent" && Number(value) > 100)
      errs.push("Percent value cannot exceed 100%.");
    if (!Number.isInteger(Number(maxUsage)) || Number(maxUsage) < 1)
      errs.push("Max usage must be an integer ≥ 1.");
    if (!startDate) errs.push("Start date is required.");
    if (!endDate) errs.push("End date is required.");
    if (startDate && endDate && new Date(startDate) > new Date(endDate))
      errs.push("Start date cannot be after end date.");

    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors([]);
    setSuccess("");

    const errs = validate();
    if (errs.length > 0) {
      setErrors(errs);
      return;
    }

    // Build coupon object ready to send to API
    const coupon = {
      code: code.trim().toUpperCase(),
      type,
      value: Number(value),
      maxUsage: Number(maxUsage),
      startDate,
      endDate,
      active,
    };

    console.log("Coupon to send:", coupon);
    setSuccess("Coupon created (check console).");

    setCode("");
    setValue("");
    setMaxUsage(1);
    setStartDate("");
    setEndDate("");
    setActive(true);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>🏷️ Create Coupon (simple)</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Code: </label>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="WELCOME10" />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>Type: </label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="percent">Percent (%)</option>
            <option value="flat">Flat (₹)</option>
          </select>
        </div>

        <div style={{ marginTop: 8 }}>
          <label>Value: </label>
          <input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder={type === "percent" ? "10" : "100"} />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>Max Usage: </label>
          <input type="number" value={maxUsage} onChange={(e) => setMaxUsage(e.target.value)} min="1" />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>Start Date: </label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>End Date: </label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>
            <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Active
          </label>
        </div>

        <button style={{ marginTop: 12 }} type="submit">Create Coupon</button>
      </form>

      {errors.length > 0 && (
        <div style={{ marginTop: 12, color: "red" }}>
          <strong>Errors:</strong>
          <ul>
            {errors.map((er, i) => <li key={i}>{er}</li>)}
          </ul>
        </div>
      )}

      {success && <div style={{ marginTop: 12, color: "green" }}>{success}</div>}
    </div>
  );
}

export default CouponForm;
