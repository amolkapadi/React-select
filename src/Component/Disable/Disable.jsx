// App.js
import React from "react";
import Select from "react-select";

const options = [
  { value: "india", label: "India" },
  { value: "usa", label: "USA", isDisabled: true },
  { value: "uk", label: "UK" },
];

export default function Disable() {
  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
      <h2>Disabled & Default Values</h2>

      <p>Default Value:</p>
      <Select options={options} defaultValue={options[0]} />

      <br />

      <p>Disabled Select:</p>
      <Select options={options} isDisabled />
    </div>
  );
}
