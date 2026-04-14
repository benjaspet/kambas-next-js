"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FaPlus } from "react-icons/fa";

import * as client from "../client";
import PeopleTable, { type User } from "../../courses/[cid]/people/Table";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const { uid } = useParams<{ uid?: string }>();

  const fetchUsers = async () => {
    const fetchedUsers = await client.findAllUsers();
    setUsers(fetchedUsers);
    return fetchedUsers;
  };

  const loadUsers = async (selectedRole = role, selectedName = name) => {
    if (selectedRole && selectedName) {
      const [usersByRole, usersByName] = await Promise.all([
        client.findUsersByRole(selectedRole),
        client.findUsersByPartialName(selectedName),
      ]);
      const filteredUsers = usersByRole.filter((user: User) =>
        usersByName.some((matchingUser: User) => matchingUser._id === user._id),
      );
      setUsers(filteredUsers);
      return;
    }

    if (selectedRole) {
      setUsers(await client.findUsersByRole(selectedRole));
      return;
    }

    if (selectedName) {
      setUsers(await client.findUsersByPartialName(selectedName));
      return;
    }

    await fetchUsers();
  };

  const filterUsersByRole = async (selectedRole: string) => {
    setRole(selectedRole);
    try {
      await loadUsers(selectedRole, name);
    } catch (error) {
      console.error(error);
    }
  };

  const filterUsersByName = async (selectedName: string) => {
    setName(selectedName);
    try {
      await loadUsers(role, selectedName);
    } catch (error) {
      console.error(error);
    }
  };

  const createUser = async () => {
    try {
      const newUser = await client.createUser({
        firstName: "New",
        lastName: `User${users.length + 1}`,
        username: `newuser${Date.now()}`,
        loginId: `newuser${Date.now()}`,
        password: "password123",
        email: `email${users.length + 1}@neu.edu`,
        section: "S101",
        role: "STUDENT",
      });
      setUsers((prevUsers) => [...prevUsers, newUser]);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const loadUsers = async () => {
      try {
        await fetchUsers();
      } catch (error) {
        console.error(error);
      }
    };

    void loadUsers();
  }, [uid]);

  return (
    <div>
      <button onClick={createUser} className="float-end btn btn-danger wd-add-people">
        <FaPlus className="me-2" />
        Users
      </button>
      <h3>Users</h3>
      <div className="d-flex gap-2 mb-3">
        <input
          value={name}
          onChange={(e) => filterUsersByName(e.target.value)}
          placeholder="Search people"
          className="form-control w-25 wd-filter-by-name"
        />
        <select
          value={role}
          onChange={(e) => filterUsersByRole(e.target.value)}
          className="form-select w-25 wd-select-role"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      <PeopleTable users={users} fetchUsers={fetchUsers} />
    </div>
  );
}
