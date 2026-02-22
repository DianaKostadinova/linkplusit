import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "./store";
import {
    setUsers,
    addUser,
    deleteUser,
    updateUser,
} from "./usersSlice";
import type { User } from "./usersSlice";

import {
    Container,
    Typography,
    TextField,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Stack,
    Select,
    MenuItem,
} from "@mui/material";

function UsersPage() {
    const dispatch = useAppDispatch();
    const users = useAppSelector((state) => state.users.users);

    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [sortField, setSortField] = useState<"name" | "email">("name");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [company, setCompany] = useState("");
    const [editId, setEditId] = useState<number | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            const res = await fetch(
                "https://jsonplaceholder.typicode.com/users"
            );
            const data: User[] = await res.json();
            dispatch(setUsers(data));
            setLoading(false);
        };

        fetchUsers();
    }, [dispatch]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !email.trim()) return;

        const user: User = {
            id: editId ?? Date.now(),
            name,
            email,
            company: { name: company || "N/A" },
        };

        if (editId) {
            dispatch(updateUser(user));
            setEditId(null);
        } else {
            dispatch(addUser(user));
        }

        setName("");
        setEmail("");
        setCompany("");
    };

    const handleEdit = (user: User) => {
        setEditId(user.id);
        setName(user.name);
        setEmail(user.email);
        setCompany(user.company.name);
    };

    const filtered = users.filter(
        (u) =>
            u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase())
    );

    const sorted = [...filtered].sort((a, b) => {
        const aVal = sortField === "name" ? a.name : a.email;
        const bVal = sortField === "name" ? b.name : b.email;

        if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
        if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
        return 0;
    });

    if (loading) return <Typography>Loading...</Typography>;

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                Users Management
            </Typography>

            <Paper sx={{ p: 3, mb: 3 }}>
                <form onSubmit={handleSubmit}>
                    <Stack spacing={2} direction={{ xs: "column", sm: "row" }}>
                        <TextField
                            label="Name *"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            fullWidth
                        />
                        <TextField
                            label="Email *"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            fullWidth
                        />
                        <TextField
                            label="Company"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            fullWidth
                        />
                        <Button type="submit" variant="contained">
                            {editId ? "Update" : "Add"}
                        </Button>
                    </Stack>
                </form>
            </Paper>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ mb: 2 }}
            >
                <TextField
                    label="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    fullWidth
                />

                <Select
                    value={sortField}
                    onChange={(e) =>
                        setSortField(e.target.value as "name" | "email")
                    }
                >
                    <MenuItem value="name">Sort by Name</MenuItem>
                    <MenuItem value="email">Sort by Email</MenuItem>
                </Select>

                <Button
                    variant="outlined"
                    onClick={() =>
                        setSortOrder((prev) =>
                            prev === "asc" ? "desc" : "asc"
                        )
                    }
                >
                    {sortOrder === "asc" ? "Asc" : "Desc"}
                </Button>
            </Stack>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Company</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sorted.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{user.company.name}</TableCell>
                                <TableCell>
                                    <Button
                                        size="small"
                                        onClick={() => handleEdit(user)}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        size="small"
                                        color="error"
                                        onClick={() =>
                                            dispatch(deleteUser(user.id))
                                        }
                                    >
                                        Delete
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
}

export default UsersPage;