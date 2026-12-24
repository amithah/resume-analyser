import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import PageHeader from "../components/PageHeader";
import EmptyState from "../components/ui/EmptyState";
import { Card, CardContent } from "../components/ui/Card";
import Skeleton from "../components/ui/Skeleton";
import { api, getApiErrorMessage } from "../services/api";

type Analysis = {
  id: string;
  originalFileName: string;
  jobDescription: string;
  analysisResult: AiResult | null;
  overallScore: number | null;
  createdAt: string;
};
type AiResult = {
  overallScore: number;
  skillsMatch: number;
  experienceMatch: number;
  educationMatch: number;
  matchedSkills: string[];
  missingSkills: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  improvedProfessionalSummary: string;
  evidence: {
    matches: string[];
    missingInformation: string[];
  };
};

export default function AnalysisPage() {
  const { id } = useParams();
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    api
      .get<{ analysis: Analysis }>(`/api/resumes/${id}`)
      .then(({ data }) => setAnalysis(data.analysis))
      .catch((error) => toast.error(getApiErrorMessage(error)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Analysis details"
        description={id ? `Analysis ${id}` : undefined}
      />
      {analysis ? (
        analysis.analysisResult ? (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ["Overall match", analysis.analysisResult.overallScore],
                ["Skills match", analysis.analysisResult.skillsMatch],
                ["Experience", analysis.analysisResult.experienceMatch],
                ["Education", analysis.analysisResult.educationMatch],
              ].map(([label, value]) => (
                <Card key={String(label)}>
                  <CardContent>
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-2 text-3xl font-semibold text-slate-950">
                      {value}
                      <span className="text-base text-slate-400">%</span>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-xs text-slate-400">
              Scores reflect evidence in the resume and job description. They are
              not an employer or actual ATS score.
            </p>
            <div className="grid gap-5 xl:grid-cols-2">
              {[
                ["Matched skills", analysis.analysisResult.matchedSkills],
                ["Missing skills", analysis.analysisResult.missingSkills],
                ["Matched keywords", analysis.analysisResult.matchedKeywords],
                ["Missing keywords", analysis.analysisResult.missingKeywords],
              ].map(([title, values]) => (
                <Card key={String(title)}>
                  <CardContent>
                    <h2 className="font-semibold text-slate-900">{title}</h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(values as string[]).map((value) => (
                        <span
                          key={value}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                        >
                          {value}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid gap-5 xl:grid-cols-2">
              {[
                ["Strengths", analysis.analysisResult.strengths],
                ["Weaknesses", analysis.analysisResult.weaknesses],
                ["Recommendations", analysis.analysisResult.recommendations],
              ].map(([title, values]) => (
                <Card key={String(title)}>
                  <CardContent>
                    <h2 className="font-semibold text-slate-900">{title}</h2>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                      {(values as string[]).map((value) => (
                        <li key={value}>• {value}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
              <Card>
                <CardContent>
                  <h2 className="font-semibold text-slate-900">
                    Evidence and missing information
                  </h2>
                  <div className="mt-3 space-y-3 text-sm text-slate-600">
                    {analysis.analysisResult.evidence.matches.map((value) => (
                      <p key={value}>Matched evidence: {value}</p>
                    ))}
                    {analysis.analysisResult.evidence.missingInformation.map(
                      (value) => (
                        <p key={value}>Missing information: {value}</p>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardContent>
                <p className="text-sm font-semibold text-slate-900">
                  Improved professional summary
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {analysis.analysisResult.improvedProfessionalSummary}
                </p>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardContent>
              <EmptyState
                title="AI analysis pending"
                description="This resume has been extracted but has not received AI analysis yet."
              />
            </CardContent>
          </Card>
        )
      ) : (
        <Card>
          <CardContent>
            <EmptyState
              title="Analysis unavailable"
              description="The requested resume analysis could not be found."
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
