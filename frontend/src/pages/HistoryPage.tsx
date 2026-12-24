import { useEffect, useState } from "react";
import { FileClock, Search, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import PageHeader from "../components/PageHeader";
import { Card, CardContent } from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Skeleton from "../components/ui/Skeleton";
import Button from "../components/ui/Button";
import { api, getApiErrorMessage } from "../services/api";

type HistoryItem = {
  id: string;
  originalFileName: string;
  overallScore: number | null;
  createdAt: string;
};

export default function HistoryPage() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    api
      .get<{ analyses: HistoryItem[] }>("/api/resumes")
      .then(({ data }) => setItems(data.analyses))
      .catch((error) => toast.error(getApiErrorMessage(error)))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const remove = async (id: string) => {
    if (!window.confirm("Delete this resume analysis?")) return;
    setDeletingId(id);
    try {
      await api.delete(`/api/resumes/${id}`);
      setItems((current) => current.filter((item) => item.id !== id));
      toast.success("Analysis deleted");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = items.filter((item) =>
    item.originalFileName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <PageHeader
        title="Analysis history"
        description="Search and review your previous resume analyses."
      />
      <Card>
        <CardContent>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search resume files"
              className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={<FileClock className="h-5 w-5" />}
              title={items.length ? "No matching analyses" : "No saved analyses"}
              description={
                items.length
                  ? "Try a different file-name search."
                  : "Completed resume analyses will be stored here."
              }
            />
          ) : (
            <div className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">
                      {item.originalFileName}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {new Date(item.createdAt).toLocaleDateString()}
                      {item.overallScore !== null
                        ? ` · ${item.overallScore}% match`
                        : " · Analysis pending"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link to={`/analysis/${item.id}`}>
                      <Button variant="secondary" size="sm">
                        View
                      </Button>
                    </Link>
                    <button
                      type="button"
                      aria-label={`Delete ${item.originalFileName}`}
                      disabled={deletingId === item.id}
                      onClick={() => remove(item.id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
