import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
export interface User {
    id: number;
    name: string;
    email: string;
    company: {
        name: string;
    };
}

interface UsersState {
    users: User[];
}

const initialState: UsersState = {
    users: [],
};

const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        setUsers(state, action: PayloadAction<User[]>) {
            state.users = action.payload;
        },
        addUser(state, action: PayloadAction<User>) {
            state.users.unshift(action.payload);
        },
        deleteUser(state, action: PayloadAction<number>) {
            state.users = state.users.filter(
                (user) => user.id !== action.payload
            );
        },
        updateUser(state, action: PayloadAction<User>) {
            const index = state.users.findIndex(
                (u) => u.id === action.payload.id
            );
            if (index !== -1) state.users[index] = action.payload;
        },
    },
});

export const { setUsers, addUser, deleteUser, updateUser } =
    usersSlice.actions;

export default usersSlice.reducer;