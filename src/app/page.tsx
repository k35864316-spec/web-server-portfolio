import About from "@/components/About";
import Main from "@/components/Main";
import Project from "@/components/Project";
import ProjectLocked from "@/components/ProjectLocked";
import Sidebar from "@/components/Sidebar";
import Stack from "@/components/Stack";
import { getCurrentUser } from "@/lib/auth";
import { getProfile, getStackUsage } from "@/lib/profile";
import { S } from "@/lib/theme";

// MongoDB 의 내용을 읽으므로 요청마다 서버에서 그린다.
export const dynamic = "force-dynamic";

export default async function Home() {
  // 로그인 여부는 서버에서 확인한다. 로그인하지 않으면 프로젝트 내용을 HTML 에 아예 넣지 않는다.
  const user = await getCurrentUser();
  const { data, fromDb } = await getProfile();
  // 사용 빈도 그래프: DB 에 저장된 모든 프로젝트의 stack 을 집계한다.
  const { usage } = await getStackUsage(data);
  // MongoDB 에서 실제로 읽어 왔을 때만 "MongoDB 연동" 항목을 완료로 표시한다.
  const p = fromDb
    ? {
        ...data,
        projects: data.projects.map((pr) => ({
          ...pr,
          points: pr.points.map((x) => (x.text === "MongoDB 연동" ? { ...x, done: true } : x)),
        })),
      }
    : data;
  return (
    <>
      <Sidebar name={p.name} userName={user?.name ?? null} />
      <main style={S.content}>
        <Main p={p} />
        <Stack p={p} usage={usage} />
        {user ? <Project p={p} /> : <ProjectLocked />}
        <About p={p} db={fromDb} loggedIn={!!user} />
      </main>
    </>
  );
}
