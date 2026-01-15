import React, { createContext, useContext } from "react";

import { account } from "@/lib/appwrite";
import { ID, Models } from "react-native-appwrite";

type AuthContextType = {
  user: Models.User<Models.Preferences> | null
  signUp: (email: string, password: string) => Promise<string | null>;
  signIn: (email: string, password: string) => Promise<string | null>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Models.User<Models.Preferences> | null>()

  const signUp = async (email: string, password: string) => {
    try {
      // Using object parameter syntax (recommended over deprecated positional parameters)
      await account.create({ userId: ID.unique(), email, password });
      await signIn(email, password);
      return null;
    } catch (error) {
      if (error instanceof Error) {
        return error.message;
      }
      return "Something went wrong";
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      // Using object parameter syntax (recommended over deprecated positional parameters)
      await account.createEmailPasswordSession({ email, password });
      return null;
    } catch (error) {
      if (error instanceof Error) {
        return error.message;
      }

      return "An error occured during sign In";
    }
  };

  return (
    <AuthContext.Provider value={{ user, signUp, signIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
