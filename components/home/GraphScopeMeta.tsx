import { CHART_SCOPE_LINE } from "@/lib/chartScopeLine";

export function GraphScopeMeta({ line = CHART_SCOPE_LINE }: { line?: string }) {
  return <p className="v4-fleet-graph-meta num">{line}</p>;
}
