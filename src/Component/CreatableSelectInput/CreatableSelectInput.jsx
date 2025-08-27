// App.js
import React from "react";
import CreatableSelect from "react-select/creatable";

const options = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
];

export default function CreatableSelectInput() {
  const [selected, setSelected] = React.useState([]);

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Creatable Select Example</h2>
      <CreatableSelect
        isMulti
        options={options}
        value={selected}
        onChange={setSelected}
        placeholder="Select or create framework"
      />
      {selected.length > 0 && (
        <p>
          Selected:{" "}
          {selected.map((item) => item.label).join(", ")}
        </p>
      )}
    </div>
  );
}
