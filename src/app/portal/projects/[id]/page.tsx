import ProjectDetailClient from "./ProjectDetailClient";

export function generateStaticParams() {
  return [{ id: "proj_001" }, { id: "proj_002" }, { id: "proj_003" }];
}

export default function ProjectDetailPage() {
  return <ProjectDetailClient />;
}
