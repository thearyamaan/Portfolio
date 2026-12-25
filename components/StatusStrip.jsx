import status from "@/public/data/status.json";

export default function StatusStrip() {
  return (
    <div className="strip">
      <div className="wrap">
        <span>Studying <b>{status.studying}</b></span>
        <span><b>{status.semester}</b></span>
      </div>
    </div>
  );
}
