"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";

import * as client from "../../client";
import PeopleTable, { type User } from "./Table";

export default function PeoplePage() {
  const { cid } = useParams();
  const courseId = Array.isArray(cid) ? cid[0] : cid;
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = useCallback(async () => {
    if (!courseId) {
      setUsers([]);
      return [];
    }
    const foundUsers = await client.findUsersForCourse(courseId);
    const normalizedUsers = Array.isArray(foundUsers)
      ? foundUsers
      : ((foundUsers as { users?: User[] })?.users ?? []);
    setUsers(normalizedUsers);
    return normalizedUsers;
  }, [courseId]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        await fetchUsers();
      } catch (error) {
        console.error("Failed to load users for course", error);
        setUsers([]);
      }
    };

    void loadUsers();
  }, [fetchUsers]);

  return <PeopleTable users={users} fetchUsers={fetchUsers} />;
}
