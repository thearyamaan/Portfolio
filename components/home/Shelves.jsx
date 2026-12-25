"use client";

import { rowsFor } from "@/data/titles";
import { useSite } from "../Site";
import Feature from "./Feature";
import Shelf from "./Shelf";

// Every row, in the order that suits who is watching
export default function Shelves() {
  const { profile } = useSite();
  return <div className="shelves">{rowsFor(profile).map((row) => (row.feature ? <Feature key={row.id} row={row} /> : <Shelf key={row.id} row={row} />))}</div>;
}
