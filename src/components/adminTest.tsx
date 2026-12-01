import { useState, useEffect } from "react";
import type { Szorny } from "../types/monsterType";

const [szornyek, setSzorny] = useState<Szorny[]>([]);

const [nev, setNev] = useState<string>("");
const [szint, setSzint] = useState<number>(0);
const [maxHp, setMaxHp] = useState<number>(0);
const [baratsagosE, setBaratsagosE] = useState<string>("");
const [krealasiIdo, setKrealasiIdo] = useState<string>("");

async function szornyFelvetel(e: Event) {
  e.preventDefault();
  const ujSzorny = {
    nev: nev,
    szint: szint,
    maxHp: maxHp,
    baratsagosE: baratsagosE,
    krealasiIdo: krealasiIdo,
  };
  try {
    const response = await fetch("http://localhost:3000/szornyek", {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(ujSzorny),
    });
    if (!response.ok) {
      throw new Error("A felvétel nem sikerült.");
    }
    const szorny: Szorny = await response.json();
    setSzorny((elozo) => [...elozo, szorny]);
    setNev("");
    setSzint(0);
    setMaxHp(0);
    setBaratsagosE("");
    setKrealasiIdo("");
  } catch (error) {
    console.error("Hiba történt felvételnél: ", error);
  }
}

interface SzornyProps {
  szorny: Szorny[];
}

export function AdminSzornyLista({ szorny }: SzornyProps) {
  return (
    <>
      <h2>Szörny felvétele</h2>
      <form className="form form-control" onSubmit={() => {szornyFelvetel}}>
        <label htmlFor="input_nev" aria-placeholder="Név"></label>
        <input type="text" />


      </form>

      
    </>
  );
}

//https://github.com/Halasskaaa/jsonwebcrudReact/blob/main/src/App.tsx
//https://github.com/Halasskaaa/reactCrud/blob/main/src/components/AdminLaptop.tsx
//https://github.com/Halasskaaa/reactCrud/blob/main/src/App.tsx
