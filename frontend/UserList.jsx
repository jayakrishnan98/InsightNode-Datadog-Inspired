"use client";

import { useEffect, useState } from "react";

export default function UserList({ query }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(`/api/users?q=${query}`)
      .then((res) => res.json())
      .then(setUsers);
  }, []);

  return (
    <ul>
      {users.map((u) => (
        <li onClick={() => alert(u.email)}>{u.name}</li>
      ))}
    </ul>
  );
}
