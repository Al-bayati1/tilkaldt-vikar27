import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-page px-4 text-center">
      <div>
        <h1 className="font-display text-[42px] font-semibold tracking-[-0.035em]">Siden findes ikke</h1>
        <p className="mb-6 mt-2 text-[17px] text-lead">Adressen passer ikke til nogen af prototypens sider.</p>
        <Link to="/bemanding" className="rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">
          Gå til Bemanding
        </Link>
      </div>
    </div>
  );
}
