import { UserRound } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { Card, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Profile settings"
        description="Manage your account and password."
      />
      <Card className="max-w-2xl">
        <CardContent>
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <UserRound className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">User profile</p>
              <p className="text-sm text-slate-500">Account details</p>
            </div>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Name
              <input
                disabled
                className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3"
                placeholder="Your name"
              />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Email
              <input
                disabled
                type="email"
                className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3"
                placeholder="you@example.com"
              />
            </label>
          </div>
          <Button className="mt-5" disabled>Save changes</Button>
        </CardContent>
      </Card>
    </div>
  );
}
