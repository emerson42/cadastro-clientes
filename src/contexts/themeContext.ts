import {createContext} from 'react'

interface Props {
    theme: "light" | "dark",
    setState: React.Dispatch<React.SetStateAction<"light" | "dark">>
}

export const ThemeContext = createContext<Props>({theme: "light",setState: () => {}})