import React, { createContext, useContext, useEffect, useState } from "react";

import { account } from "@/lib/appwrite";
import { ID, Models } from "react-native-appwrite";

type AuthContextType = {
  user: Models.User<Models.Preferences> | null;
  isLoadingUser: boolean;
  signUp: (email: string, password: string) => Promise<string | null>;
  signIn: (email: string, password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] =
    useState<Models.User<Models.Preferences> | null>(null);

  const [isLoadingUser, setIsLoadingUser] = useState<boolean>(true);

  useEffect(() => {
    getUser();
  }, []);

  // ✅ Get current logged-in user
  const getUser = async () => {
    try {
      const user = await account.get();
      setUser(user);
    } catch (error: any) {
      // If guest / not logged in
      if (error?.code !== 401) {
        console.log("getUser error:", error);
      }

      setUser(null);
    } finally {
      setIsLoadingUser(false);
    }
  };

  // ✅ Sign up
  const signUp = async (email: string, password: string) => {
    try {
      await account.deleteSessions().catch(() => {});

      await account.create(ID.unique(), email, password);

      await signIn(email, password);

      return null;
    } catch (error) {
      if (error instanceof Error) {
        return error.message;
      }

      return "Something went wrong";
    }
  };

  // ✅ Sign in
  const signIn = async (email: string, password: string) => {
    try {
      await account.deleteSessions().catch(() => {});

      await account.createEmailPasswordSession(email, password);

      const session = await account.get();
      setUser(session);

      return null;
    } catch (error) {
      if (error instanceof Error) {
        return error.message;
      }

      return "An error occurred during sign in";
    }
  };

  // ✅ Sign out
  const signOut = async () => {
    try {
      await account.deleteSessions();
    } catch (error: any) {
      if (error?.code !== 401) {
        console.log("Logout error:", error);
      }
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, signOut, isLoadingUser, signUp, signIn }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ✅ Hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
