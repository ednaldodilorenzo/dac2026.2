import { Link } from "react-router";

export default function Main() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-100">
            <h1 className="text-4xl font-bold underline">Main Page</h1>
            <h1>Menu</h1>
            <ul>
                <li><Link to="/private/chamados">Chamados</Link></li>
            </ul>
        </div>
    );
}