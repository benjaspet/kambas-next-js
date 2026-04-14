"use client";

import * as client from "./account/client";
import { useEffect, useState } from "react";
import { setCurrentUser } from "./account/reducer";
import { useDispatch } from "react-redux";
export default function Session({ children }: { children: any }) {
  const [pending, setPending] = useState(true);
  const dispatch = useDispatch();
  const fetchProfile = async () => {
    try {
      const currentUser = await client.profile();
      dispatch(setCurrentUser(currentUser ?? null));
    } catch (err: any) {
      console.error("Failed to fetch profile", err);
    }
    setPending(false);
  };
  useEffect(() => {
    fetchProfile();
  }, []);
  if (!pending) {
    return children;
  }
  return null;
}
