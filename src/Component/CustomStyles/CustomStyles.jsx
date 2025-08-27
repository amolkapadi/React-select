// App.js
import React from "react";
import Select from "react-select";

const options = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "blue", label: "Blue" },
];

const customStyles = {
  control: (base) => ({
    ...base,
    borderColor: "blue",
    boxShadow: "none",
    "&:hover": { borderColor: "darkblue" },
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? "lightblue" : "white",
    color: state.isFocused ? "black" : "blue",
  }),
};

export default function CustomStyles() {
  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
      <h2>Custom Styles Example</h2>
      <Select options={options} styles={customStyles} placeholder="Choose theme" />
    </div>
  );
}
