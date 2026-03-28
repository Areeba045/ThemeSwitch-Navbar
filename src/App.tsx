import { useContext } from "react"
import { GlobalContext } from "./context";

export default function Theme(){
  const { theme , handleToggleTheme} = useContext(GlobalContext);
  return (
    <>
    <div className="h-30 p-4 flex justify-between   items-center font-bold bg-white text-black dark:bg-gray-900 dark:text-white">
      <div>my App</div>
      <div><ul className=" flex gap-4 p-2">
        <li>Home</li>
        <li>About</li>
        <li>Signup</li>
        <li>Login</li>
        </ul></div>
      <div><button onClick={handleToggleTheme}>  {theme === "dark" ? "☀️" : "🌙"}</button></div>

    </div>

    </>
  )
}