import { useState, useEffect, createContext, type ReactNode } from "react";
type Theme = "light" | "dark";


type globalContextType = {
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
  handleToggleTheme: () => void;
};


export const GlobalContext = createContext<globalContextType>({
  theme: "light",
  setTheme: () => {},
  handleToggleTheme: () => {},
});


type globalStateProp = {
  children : ReactNode;
}

export default function GlobalStateProvider({ children }: globalStateProp) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saveTheme = JSON.parse(localStorage.getItem("Theme") || "null");
    console.log(saveTheme)
    if(saveTheme === "light" || saveTheme === "dark"){
      return saveTheme
    }
    return "dark"
  });

  // console.log(theme);
  function handleToggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    localStorage.setItem("Theme" , JSON.stringify(theme))
  } , [theme])

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
  }, [theme]);
  return (
    <GlobalContext.Provider value={{ theme, setTheme, handleToggleTheme }}>
      {children}
    </GlobalContext.Provider>
  );
}
