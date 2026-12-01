import React, { useState } from "react";
import type { Szorny } from "../types/monsterType";

export function AdminSzorny(props: {
    szorny: Szorny[],
    setSzornyek: (szornyek: Szorny[]) => void
}) {
    const [nev, setNev] = useState<string>("");
    const [szint, setSzint] = useState<number>(0);
    const [maxHp, setMaxHp] = useState<number>(0);
    const [baratsagosE, setBaratsagosE] = useState(true);
    const [krealasiIdo, setKrealasiIdo] = useState<Date>(new Date())
    const [editIndex, setEditIndex] = useState<number | null>(null)

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const newSzorny: Szorny = {
            nev: nev,
            szint: szint,
            maxHp: maxHp,
            baratsagosE: baratsagosE,
            krealasiIdo: krealasiIdo
        }

        if (editIndex === null) {
            props.setSzornyek([...props.szorny, newSzorny]);
        } else {
            const updatedSzornyek = props.szorny.map((szorny, index) =>
            index === editIndex ? newSzorny : szorny)
            props.setSzornyek(updatedSzornyek);
            setEditIndex(null);
        }

        setNev("");
        setSzint(0);
        setMaxHp(0);
        setBaratsagosE(true);
        setKrealasiIdo(new Date())
    }

    function handleEdit(index: number) {
        const szorny = props.szorny[index];

        setNev(szorny.nev);
        setSzint(szorny.szint);
        setMaxHp(szorny.maxHp);
        setBaratsagosE(szorny.baratsagosE);
        setKrealasiIdo(szorny.krealasiIdo);
        setEditIndex(index);
    }

    return (
        <>
        <div>
            <table className="table table-hover">
                <thead>
                    <tr>
                        <th>Név</th>
                        <th>Szint (1-10)</th>
                        <th>Max. HP (15-100)</th>
                        <th>Barátságos-e</th>
                        <th>Kreálás ideje</th>
                    </tr>
                </thead>
                <tbody>
                    {props.szorny.map((szornyek) => (
                        <tr>
                            <td>{szornyek.nev}</td>
                            <td>{szornyek.szint}</td>
                            <td>{szornyek.maxHp}</td>
                            <td>{szornyek.baratsagosE ? "Barátságos" : "Nem barátságos"}</td>
                            <td>{szornyek.krealasiIdo.toString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )
}



