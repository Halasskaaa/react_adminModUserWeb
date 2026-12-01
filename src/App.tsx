import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import type { Szorny } from "./types/monsterType";
import { UserSzornyLista } from "./components/user";
import Fejlec from "./components/fejlec";
import Lablec from "./components/lablec";
import { AdminSzorny } from "./components/admin";

function App() {
  const [menu, setMenu] = useState("index");
  const [szornyek, setSzorny] = useState<Szorny[]>([]);

  useEffect(() => {
    async function fetchSzornyek() {
      try {
        const response = await fetch("http://localhost:3000/szornyek");
        const data: Szorny[] = await response.json();
        setSzorny(data);
      } catch (error) {
        console.error("Hiba történt: " + error);
      }
    }
    fetchSzornyek();
  }, []);

  return (
    <>
    <Fejlec setMenu={setMenu}/>

      <main>
        {menu === "index" && (
          <div className="row">
            <UserSzornyLista szorny={szornyek}/>
          </div>
        )}

        {menu === "moderator" && (
          <div className="row">
            
          </div>
        )}


        {menu === "admin" && (
          <div className="row">
            <AdminSzorny szorny={szornyek} setSzornyek={setSzorny}/>
          </div>
        )}
      </main>

      <Lablec/>
    </>
  );
}

export default App;
