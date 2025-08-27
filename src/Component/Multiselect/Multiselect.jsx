// App.js
import React from "react";
import Select from "react-select";

const options = [
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "js", label: "JavaScript" },
  { value: "react", label: "React" },
];

export default function Multiselect() {
  const [selectedOptions, setSelectedOptions] = React.useState([]);

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Multi Select Example</h2>
      <Select
        options={options}
        isMulti
        value={selectedOptions}
        onChange={setSelectedOptions}
        placeholder="Select skills"
      />
      {selectedOptions.length > 0 && (
        <p>
          Selected:{" "}
          {selectedOptions.map((item) => item.label).join(", ")}
        </p>
      )}
    </div>
  );
}
