import { useEffect, useState } from "react";

let data;
/** The small data file behind the trailers, fetched once */
export function useTrailer() {
  const [t, setT] = useState(null);
  useEffect(() => {
    let gone = false;
    (data ??= fetch("/trailers.json").then((r) => r.json())).then((d) => { if (!gone) setT(d); }).catch(() => {});
    return () => { gone = true; };
  }, []);
  return t;
}
