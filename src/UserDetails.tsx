import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface UserDetailsType {
    id: number;
    name: string;
    email: string;
    phone: string;
    website: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
    };
}

function UserDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState<UserDetailsType | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            const res = await fetch(
                `https://jsonplaceholder.typicode.com/users/${id}`
            );
            const data: UserDetailsType = await res.json();
            setUser(data);
        };

        fetchUser();
    }, [id]);

    if (!user) return <div>Loading...</div>;

    return (
        <div style={{ padding: 20 }}>
            <button onClick={() => navigate("/")}>⬅ Back</button>

            <h2>{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Website:</strong> {user.website}</p>

            <h3>Address</h3>
            <p>
                {user.address.street}, {user.address.suite}
            </p>
            <p>
                {user.address.city}, {user.address.zipcode}
            </p>
        </div>
    );
}

export default UserDetails;