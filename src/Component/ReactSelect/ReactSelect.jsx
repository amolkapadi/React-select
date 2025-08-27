import Select from "react-select";
import "./ReactSelect.css"; // import external CSS

const options = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "mango", label: "Mango" },
];

export default function ReactSelect() {
  return (
    <div className="container">
      <div className="card">
        <h2>Select a Fruit</h2>
        <Select options={options} placeholder="Choose fruit..." />
      </div>
    </div>
  );
}
