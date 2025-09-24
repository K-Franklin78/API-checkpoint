import React from "react";
import UserList from "./UserList.jsx";

export default function App() {
  return (
    <main className="container">
      <header className="header">
        <h1>Users Directory</h1>
        <p className="subtitle">Fetched with Axios. Rendered with React. Powered by Vite.</p>
      </header>
      <UserList />
    </main>
  );
}
