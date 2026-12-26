import { numbers } from "@/data/home";
import Rich from "../Rich";

export default function Numbers() {
  return <dl className="numbers">{numbers.map(([value, label]) => <div key={label}><dt>{label}</dt><dd><Rich>{value}</Rich></dd></div>)}</dl>;
}
