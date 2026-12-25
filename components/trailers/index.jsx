"use client";

import dynamic from "next/dynamic";

// The live components that run behind a title
const trailers = {
  seats: dynamic(() => import("./SeatsTrailer"), { ssr: false }),
  files: dynamic(() => import("./FilesTrailer"), { ssr: false }),
  govern: dynamic(() => import("./GovernTrailer"), { ssr: false }),
};

export default function Trailer({ name, ...props }) {
  const T = trailers[name];
  return T ? <T {...props} /> : null;
}
