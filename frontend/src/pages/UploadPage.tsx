import { useRef, useState, type DragEvent } from "react";
import { FileText, UploadCloud, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import PageHeader from "../components/PageHeader";
import { Card, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { api, getApiErrorMessage } from "../services/api";

export default function UploadPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [dragging, setDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const selectFile = (selected?: File) => {
    if (!selected) return;
    const validExtension = /\.(pdf|docx)$/i.test(selected.name);
    if (!validExtension) {
      toast.error("Only PDF and DOCX resume files are supported.");
      return;
    }
    if (selected.size > 4 * 1024 * 1024) {
      toast.error("Resume file must be 4 MB or smaller.");
      return;
    }
    setFile(selected);
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    selectFile(event.dataTransfer.files[0]);
  };

  const submit = async () => {
    if (!file) {
      toast.error("Select a PDF or DOCX resume first.");
      return;
    }
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);
      const { data } = await api.post<{ analysis: { id: string } }>(
        "/api/resumes/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      await api.post("/api/ai/analyze", { resumeId: data.analysis.id });
      toast.success("Resume analysis complete");
      navigate(`/analysis/${data.analysis.id}`);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Analyze a resume"
        description="Upload your resume and paste the target job description."
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_0.85fr]">
        <Card>
          <CardContent>
            <div
              onDragEnter={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragOver={(event) => event.preventDefault()}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={`flex min-h-72 flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 text-center transition ${
                dragging
                  ? "border-brand-400 bg-brand-50/50"
                  : "border-slate-200 bg-slate-50/60"
              }`}
            >
              <input
                ref={inputRef}
                className="sr-only"
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={(event) => selectFile(event.target.files?.[0])}
              />
              {file ? (
                <>
                  <div className="rounded-xl bg-white p-3 text-brand-600 shadow-sm">
                    <FileText className="h-6 w-6" />
                  </div>
                  <p className="mt-4 max-w-full truncate font-semibold text-slate-900">
                    {file.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {(file.size / 1024).toFixed(0)} KB
                  </p>
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-red-600"
                  >
                    <X className="h-4 w-4" />
                    Remove
                  </button>
                </>
              ) : (
                <>
                  <div className="rounded-xl bg-white p-3 text-brand-600 shadow-sm">
                    <UploadCloud className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-semibold text-slate-900">
                    Drag and drop a resume
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    PDF or DOCX · 4 MB maximum
                  </p>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="mt-4"
                    onClick={() => inputRef.current?.click()}
                  >
                    Browse files
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <label htmlFor="job-description" className="text-sm font-semibold text-slate-800">
              Job description
            </label>
            <textarea
              id="job-description"
              rows={12}
              value={jobDescription}
              onChange={(event) => setJobDescription(event.target.value)}
              maxLength={30000}
              className="mt-2 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none"
              placeholder="Paste the job description here..."
            />
            <Button
              className="mt-4 w-full"
              disabled={!file || !jobDescription.trim() || submitting}
              onClick={submit}
            >
              <FileText className="h-4 w-4" />
              {submitting ? "Processing resume..." : "Extract resume"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
