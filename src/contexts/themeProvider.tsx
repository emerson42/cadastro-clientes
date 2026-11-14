import {type ReactNode, useState} from 'react'
import { ThemeContext } from './themeContext'

interface ProviderProps {
    children: ReactNode
}

export default function ThemeProvider({children}:ProviderProps) {

    const [themeState, setThemeState] = useState<"light"|"dark">("light")
    return (
        <ThemeContext.Provider value={{theme: themeState, setState:setThemeState}}>
            {children}
        </ThemeContext.Provider>
    )
}