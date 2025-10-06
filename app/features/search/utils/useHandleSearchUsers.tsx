import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../../firebase";
import { User } from "../../../types/UserType";

export const useHandleSearchUsers = (searchText: string) => {
  const [searchResults, setSearchResults] = useState<User[]>([]);

  useEffect(() => {
    const sub = onSnapshot(
      query(
        collection(db, "users"),
        where("personalInfo.name", ">=", searchText),
        where("personalInfo.name", "<=", searchText + "\uf8ff")
      ),
      (snapshot) => {
        const users = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as User[];
        setSearchResults(users);
      }
    );

    return () => sub();
  }, [searchText]);

  return { searchResults };
};
