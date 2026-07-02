
import "../styles/globals.css";
import Headers from "../component/header/header";
import Foother from "../component/foother/Foother";
import OffCanvesMenu from "../component/offCanvesMenu/OffCanvesMenu";
import { createContext,useEffect,useState } from "react";
import { useRouter } from "next/router";

export const AppContext = createContext()

function App({ Component, pagePropd }) {

  const [showMenu, setShowMenu] = useState('cloes')

  const router = useRouter()

  useEffect(() =>{
    setShowMenu('cloes')
  },[router.asPath])

  return (
    <AppContext.Provider value={{showMenu,setShowMenu}}>
      <Headers />
      <Component {...pagePropd} />

      <Foother />

      {showMenu == 'open' && <OffCanvesMenu />}
    </AppContext.Provider>
  )
}

export default App