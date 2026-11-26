import { Button, Input } from "../components/ui";
import { useNavigate } from "react-router";

export default function Login() {
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    localStorage.setItem("token", "qualquer coisa");
    navigate("/private/main");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <h1 className="text-4xl font-bold underline">Login Page</h1>
      <form onSubmit={handleSubmit} className="mt-4">
        <div className="mb-4">
          <Input label="Email" type="email" />
        </div>
        <div className="mb-4">
          <Input label="Password" type="password" />
        </div>
        <div className="mb-4">
          <Button type="submit">Login</Button>
        </div>
      </form>
    </div>
  );
}
