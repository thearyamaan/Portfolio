import Image from "next/image";
import { offDuty } from "@/data/home";
import Reel from "./Reel";

export default function OffDuty() {
  const [src, alt] = offDuty.photo;
  return (
    <Reel id="offduty" also={["bonus"]}>
      <div className="off">
        <Image src={src} alt={alt} width={1201} height={1600} sizes="(max-width: 480px) 90vw, 380px" />
        <div>
          <p className="kicker">Reel six {"\u00b7"} Behind the scenes</p>
          <h2 id="offduty-title">Off duty</h2>
          <p>{offDuty.text}</p>
          <ul className="chips">{offDuty.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <a className="link" href="#off-duty">More from off duty</a>
        </div>
      </div>
    </Reel>
  );
}
