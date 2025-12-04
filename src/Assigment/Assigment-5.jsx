import { useEffect, useState } from "react";

function Fetch() {

    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            fetch("https://jsonplaceholder.typicode.com/users")
                .then(res => res.json())
                .then(data => {
                    setUser(data);
                    setLoading(false);
                });
        }, 3000);

    }, []);

    if (loading) {
        return <p>Loading...</p>;
    }

    return (
        <ul>
            {user.map(u => (
                <li key={u.id}>
                    {u.name} - {u.email}
                </li>
            ))}
        </ul>
    );
}

export default Fetch
