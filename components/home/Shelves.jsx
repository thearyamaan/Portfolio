"use client";

import { Fragment } from "react";
import { rowsFor } from "@/data/titles";
import { useSite } from "../Site";
import Feature from "./Feature";
import Shelf from "./Shelf";
import { Quote, Votes } from "./Spread";

// Every row, in the order that suits who is watching
export default function Shelves() {
  const { profile } = useSite();
  return <div className="shelves">{rowsFor(profile).map((row, i) => (
    <Fragment key={row.id}>
      {i === 3 && <Quote />}
      {i === 6 && <Votes />}
      {row.feature ? <Feature row={row} /> : <Shelf row={row} />}
    </Fragment>
  ))}</div>;
}
