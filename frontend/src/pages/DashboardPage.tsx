import { FileText, Gauge, TrendingUp, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";

export default function DashboardPage() {
  const stats = [
    { label: "Resumes analyzed", value: "0", icon: FileText },
    { label: "Average match", value: "--", icon: Gauge },
    { label: "Skills identified", value: "0", icon: TrendingUp },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Your resume analysis overview"
        action={
          <Link to="/analyze">
            <Button>
              <Upload className="h-4 w-4" />
              New analysis
            </Button>
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">
                  {stat.value}
                </p>
              </div>
              <div className="rounded-lg bg-brand-50 p-3 text-brand-600">
                <stat.icon className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-900">Recent analyses</h2>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<FileText className="h-5 w-5" />}
              title="No analyses yet"
              description="Upload a resume and add a job description to create your first analysis."
              action={
                <Link to="/analyze">
                  <Button size="sm">Analyze a resume</Button>
                </Link>
              }
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-900">Skills overview</h2>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<TrendingUp className="h-5 w-5" />}
              title="No skills identified"
              description="Skills from completed analyses will appear here."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
