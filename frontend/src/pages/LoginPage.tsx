import { useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../services/api";
import Button from "../components/ui/Button";

type LoginFields = { email: string; password: string };

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { from?: string } | null;
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFields>();

  const onSubmit = async (values: LoginFields) => {
    setSubmitting(true);
    try {
      await login(values.email, values.password);
      toast.success("Welcome back");
      navigate(state?.from ?? "/dashboard", { replace: true });
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-card">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800">
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <h1 className="mt-6 text-2xl font-semibold text-slate-950">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-500">Log in to continue to your workspace.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              type="email"
              autoComplete="email"
              className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email.message}</span>}
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input
              type="password"
              autoComplete="current-password"
              className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && <span className="mt-1 block text-xs text-red-600">{errors.password.message}</span>}
          </label>
          <Button className="w-full" type="submit" disabled={submitting}>
            {submitting ? "Logging in..." : "Log in"}
          </Button>
          <p className="text-center text-sm text-slate-500">
            New here? <Link to="/register" className="font-semibold text-brand-600">Create an account</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
