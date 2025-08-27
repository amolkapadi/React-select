import React from "react";
import AsyncSelect from "react-select/async";

// fetch all users once
const fetchUsers = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  return data.map((user) => ({
    label: user.name,
    value: user.id,
  }));
};

// filter users by input value
const loadOptions = async (inputValue) => {
  const users = await fetchUsers();
  return users.filter((user) =>
    user.label.toLowerCase().includes(inputValue.toLowerCase())
  );
};

export default function AsyncSelectInput() {
  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Async Select (JSONPlaceholder Users)</h2>
      <AsyncSelect
        cacheOptions
        loadOptions={loadOptions}
        defaultOptions
        placeholder="Search users..."
      />
    </div>
  );
}
