import * as firebase from "firebase/auth";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { auth } from "../../firebaseConfig";

type AuthContextProps = {
  createAccount: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  user?: firebase.User;
};

const AuthContext = createContext<AuthContextProps>({} as AuthContextProps);

const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<firebase.User>();

  const createAccount = async (email: string, password: string) => {
    await firebase.createUserWithEmailAndPassword(auth, email, password);
  };

  const login = async (email: string, password: string) => {
    await firebase.signInWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await firebase.signOut(auth);
  };

  useEffect(() => {
    const subscriber = firebase.onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(undefined);
      }
    });
    return subscriber;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        createAccount,
        login,
        logout,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
};

export { AuthContext, AuthProvider, useAuth };
