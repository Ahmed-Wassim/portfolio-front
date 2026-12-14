import { Hero } from "@/components/public/Hero"
import { WorkSection } from "@/components/public/WorkSection"
import { LogsSection } from "@/components/public/LogsSection"
import { AboutSection } from "@/components/public/AboutSection"
import { SkillsSection } from "@/components/public/SkillsSection"
import { ExperienceSection } from "@/components/public/ExperienceSection"
import { HireMeSection } from "@/components/public/HireMeSection"
import {
  listProjects,
  listArticles,
  getProfile,
  listAbout,
  listSkills,
  listExperiences,
} from "@/lib/api"
import { site } from "@/config/site"
import type { SkillCategory, Experience } from "@/types/api"

/**
 * Public content is revalidated on an interval rather than forced dynamic:
 * with `force-dynamic` every visitor triggered a fresh set of seven API calls.
 * A short window keeps admin edits visible within a minute at a fraction of the
 * request volume.
 */
export const revalidate = 60

export default async function Home() {
  // All fetches independent — one failure never blanks the whole poster.
  // request() never throws (network errors become failed ApiResults),
  // so Promise.all is safe here without allSettled.
  const [projectsRes, articlesRes, profileRes, aboutRes, skillsRes, experiencesRes] =
    await Promise.all([
      listProjects({ revalidate: 60 }),
      listArticles({ revalidate: 60 }),
      getProfile({ revalidate: 60 }),
      listAbout({ revalidate: 60 }),
      listSkills({ revalidate: 60 }),
      listExperiences({ revalidate: 60 }),
    ])

  const projects = projectsRes.ok ? projectsRes.data : null
  const projectsOffline = projects === null

  const articles = articlesRes.ok ? articlesRes.data : null
  const articlesOffline = articles === null

  const profileData = profileRes.ok ? profileRes.data : null
  const aboutData = aboutRes.ok ? aboutRes.data : null
  const aboutOffline = aboutData === null
  const skillsData = skillsRes.ok ? skillsRes.data : null
  const skillsOffline = skillsData === null
  const experiencesData = experiencesRes.ok ? experiencesRes.data : null
  const experiencesOffline = experiencesData === null

  const apiOnline = !projectsOffline && !articlesOffline

  // Fall back to site.ts when API unavailable or not yet seeded
  const tagline = profileData?.tagline ?? site.tagline
  const stack = profileData?.stack.length ? profileData.stack : [...site.stack]
  const aboutParagraphs = aboutData?.length ? aboutData.map((a) => a.content) : null
  const skillCategoryList: SkillCategory[] | null = skillsData?.length ? skillsData : null
  const experienceList: Experience[] | null = experiencesData?.length ? experiencesData : null

  const heroStats = {
    projects: projects ? projects.length : null,
    articles: articles ? articles.length : null,
    skillGroups: skillCategoryList ? skillCategoryList.length : null,
    experiences: experienceList ? experienceList.length : null,
  }

  return (
    <main id="main">
      <Hero apiOnline={apiOnline} tagline={tagline} stack={stack} stats={heroStats} />
      <WorkSection projects={projects} offline={projectsOffline} />
      <LogsSection articles={articles} offline={articlesOffline} />
      <AboutSection paragraphs={aboutParagraphs} offline={aboutOffline} stack={stack} />
      <SkillsSection categories={skillCategoryList} offline={skillsOffline} />
      <ExperienceSection experiences={experienceList} offline={experiencesOffline} />
      <HireMeSection />
    </main>
  )
}
