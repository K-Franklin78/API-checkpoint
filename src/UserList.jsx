import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "./UserCard.jsx";

export default function UserList() {
    const [listOfUser, setListOfUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError]   = useState(null);
    
    useEffect(() => {
        const source = axios.CancelToken.source();
        
        async function loadUsers() {
            try {
                const res = await axios.get(
                    "https://jsonplaceholder.typicode.com/users",
                    { cancelToken: source.token }
                );
                setListOfUser(res.data || []);
            } catch (err) {
                if (!axios.isCancel(err)) setError(err.message || "Unknown error");
            } finally {
                setLoading(false);
            }
        }
        
        loadUsers();
        return () => source.cancel();
    }, []);
    
    if (loading) return <p className="status">Loading users...</p>;
    if (error)   return <p className="status error">Error: {error}</p>;
    
    return (
        <ul className="grid">
            {listOfUser.map((u) => (
                <li key={u.id}>
                    <UserCard user={u} />
                </li>
            ))}
        </ul>
    );
}
