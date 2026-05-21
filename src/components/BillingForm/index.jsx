import { useState } from "react";
import InputField from "../InputField";
import SelectField from "../SelectedField";

import "./index.css";

function BillingForm() {

  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [gst, setGst] = useState("");
  const [pan, setPan] = useState("");
  const [house, setHouse] = useState("");
  const [street, setStreet] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("India");
  const [pinCode, setPinCode] = useState("");

  function handleSave() {
    alert("Details Saved Successfully");
  }

  return (
    <div className="billing-form">

      <p className="back-text">
        ← Back to plans
      </p>

      <h1 className="title">
        Review your details
      </h1>

      <h2 className="billing-title">
        Billing Information
      </h2>

      <div className="form-grid">

        <InputField
          label="Company Name"
          placeholder="Enter company name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />

        <InputField
          label="Email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          label="GST Number"
          placeholder="Enter GST Number"
          value={gst}
          onChange={(e) => setGst(e.target.value)}
        />

        <InputField
          label="PAN Number"
          placeholder="Enter PAN Number"
          value={pan}
          onChange={(e) => setPan(e.target.value)}
        />

        <InputField
          label="House Number"
          placeholder="Enter house number"
          value={house}
          onChange={(e) => setHouse(e.target.value)}
        />

        <InputField
          label="Street"
          placeholder="Enter street"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
        />

        <SelectField
          label="State"
          placeholder="Select State"
          options={["Telangana", "Andhra Pradesh"]}
          value={state}
          onChange={(e) => setState(e.target.value)}
        />

        <SelectField
          label="City"
          placeholder="Select City"
          options={["Hyderabad", "Warangal"]}
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <InputField
          label="Country"
          placeholder="Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />

        <InputField
          label="Pin Code"
          placeholder="Enter pin code"
          value={pinCode}
          onChange={(e) => setPinCode(e.target.value)}
        />

      </div>

      <div className="button-section">

        <button className="cancel-btn">
          Cancel
        </button>

        <button
          className="save-btn"
          onClick={handleSave}
        >
          Save Details
        </button>

      </div>

    </div>
  );
}

export default BillingForm;