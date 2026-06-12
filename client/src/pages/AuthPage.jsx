import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { BrainCircuit } from "lucide-react";
import { Button } from "../components/Button.jsx";
import { Card } from "../components/Card.jsx";
import { Field, inputClass } from "../components/Field.jsx";
import { api } from "../services/api.js";
import { useAuthStore } from "../store/authStore.js";

export function AuthPage() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "Founder", email: "founder@example.com", password: "password" });
  const setAuth = useAuthStore((state) => state.setAuth);
  const mutation = useMutation({
    mutationFn: () => (mode === "login" ? api.login(form) : api.register(form)),
    onSuccess: setAuth
  });

  return (
    <main className="grid min-h-screen place-items-center bg-mist px-4">
      <Card className="w-full max-w-md">
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-md bg-ink text-white">
            <BrainCircuit size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold">AI Venture Studio</h1>
            <p className="text-sm text-stone-500">Build investor-ready startup blueprints.</p>
          </div>
        </div>
        <div className="mb-5 grid grid-cols-2 rounded-md bg-mist p-1">
          <button className={`rounded px-3 py-2 text-sm font-semibold ${mode === "login" ? "bg-white shadow-sm" : ""}`} onClick={() => setMode("login")}>
            Login
          </button>
          <button className={`rounded px-3 py-2 text-sm font-semibold ${mode === "register" ? "bg-white shadow-sm" : ""}`} onClick={() => setMode("register")}>
            Register
          </button>
        </div>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            mutation.mutate();
          }}
        >
          {mode === "register" && (
            <Field label="Name">
              <input className={inputClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </Field>
          )}
          <Field label="Email">
            <input className={inputClass} type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          </Field>
          <Field label="Password">
            <input className={inputClass} type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          </Field>
          {mutation.error && <p className="rounded-md bg-coral/10 px-3 py-2 text-sm text-coral">{mutation.error.message}</p>}
          <Button loading={mutation.isPending}>{mode === "login" ? "Login" : "Create Account"}</Button>
        </form>
      </Card>
    </main>
  );
}
