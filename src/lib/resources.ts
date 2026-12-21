
import { asNumber, asRecord, pick } from "@/lib/coerce"
import { ok, request, unwrapList, unwrapOne } from "@/lib/http"
import {
  normalizeAboutItem,
  normalizeArticle,
  normalizeCV,
  normalizeExperience,
  normalizeMessage,
  normalizeProfile,
  normalizeProject,
  normalizeSkill,
  normalizeSkillCategory,
  normalizeSocial,
  normalizeTag,
  normalizeVisitPage,
  normalizeVisitStats,
} from "@/lib/normalize"
import { ApiError } from "@/types/api"
import type {
  AboutInput,
  AboutItem,
  Article,
  ArticleInput,
  CV,
  Experience,
  ExperienceInput,
  Message,
  Profile,
  ProfileInput,
  Project,
  ProjectInput,
  Skill,
  SkillCategory,
  SkillCategoryInput,
  SkillInput,
  Social,
  SocialInput,
  Tag,
} from "@/types/api"
import type { ApiResult } from "@/types/api"

type BareResource<T> = {
  list: string
  item: string
  normalize: (raw: unknown) => T
  singleton?: boolean
}

function resource<T>(
  list: string,
  item: string,
  normalize: (raw: unknown) => T,
  singleton = false,
): BareResource<T> {
  return { list, item, normalize, singleton }
}

const READS = {
  projects: resource<Project>("projects", "project", normalizeProject),
  articles: resource<Article>("articles", "article", normalizeArticle),
  messages: resource<Message>("messages", "message", normalizeMessage),
  tags: resource<Tag>("tags", "tag", normalizeTag),
  profile: resource<Profile>("profile", "profile", normalizeProfile, true),
  about: resource<AboutItem>("about", "about", normalizeAboutItem),
  skillCategories: resource<SkillCategory>(
    "skill_categories",
    "skill_category",
    normalizeSkillCategory,
  ),
  skills: resource<Skill>("skills", "skill", normalizeSkill),
  experiences: resource<Experience>("experiences", "experience", normalizeExperience),
  socials: resource<Social>("socials", "social", normalizeSocial),
  cv: resource<CV>("cv", "cv", normalizeCV, true),
} as const

export type ResourceName = keyof typeof READS


export const ADMIN_PROJECTS_KEY = "/api/admin/projects"
export const ADMIN_ARTICLES_KEY = "/api/admin/articles"
export const ADMIN_MESSAGES_KEY = "/api/admin/messages"
export const ADMIN_TAGS_KEY = "/api/admin/tags"
export const ADMIN_PROFILE_KEY = "/api/admin/profile"
export const ADMIN_ABOUT_KEY = "/api/admin/about"
export const ADMIN_SKILL_CATEGORIES_KEY = "/api/admin/skill-categories"
export const ADMIN_SKILLS_KEY = "/api/admin/skills"
export const ADMIN_EXPERIENCES_KEY = "/api/admin/experiences"
export const ADMIN_SOCIALS_KEY = "/api/admin/socials"
export const ADMIN_CV_KEY = "/api/admin/cv"
export const ADMIN_VISITS_KEY = "/api/admin/visits"
export const ADMIN_VISIT_STATS_KEY = "/api/admin/visits/stats"
export const DASHBOARD_KEY = "/api/admin/dashboard"

export function adminVisitStatsKey(days: number) {
  return `${ADMIN_VISIT_STATS_KEY}?days=${days}`
}

export function adminVisitsKey(page = 1, pageSize = 10) {
  return `${ADMIN_VISITS_KEY}?page=${page}&page_size=${pageSize}`
}

export const PUBLIC_PROJECTS_KEY = "/api/projects"
export const PUBLIC_ARTICLES_KEY = "/api/articles"

export const TAG_DEPENDENT_KEYS = [ADMIN_ARTICLES_KEY, ADMIN_PROJECTS_KEY] as const

export function adminProjectKey(id: number | string) {
  return `${ADMIN_PROJECTS_KEY}/${id}`
}

export function adminArticleKey(id: number | string) {
  return `${ADMIN_ARTICLES_KEY}/${id}`
}

export function adminAboutKey(id: number | string) {
  return `${ADMIN_ABOUT_KEY}/${id}`
}

export function adminExperienceKey(id: number | string) {
  return `${ADMIN_EXPERIENCES_KEY}/${id}`
}

export function adminSocialKey(id: number | string) {
  return `${ADMIN_SOCIALS_KEY}/${id}`
}


type Route = readonly [base: string, descriptor: BareResource<never>]

const ROUTES: Route[] = ([
  [ADMIN_SKILL_CATEGORIES_KEY, READS.skillCategories as BareResource<never>],
  [ADMIN_ABOUT_KEY, READS.about as BareResource<never>],
  [ADMIN_EXPERIENCES_KEY, READS.experiences as BareResource<never>],
  [ADMIN_PROJECTS_KEY, READS.projects as BareResource<never>],
  [ADMIN_ARTICLES_KEY, READS.articles as BareResource<never>],
  [ADMIN_MESSAGES_KEY, READS.messages as BareResource<never>],
  [ADMIN_PROFILE_KEY, READS.profile as BareResource<never>],
  [ADMIN_SKILLS_KEY, READS.skills as BareResource<never>],
  [ADMIN_SOCIALS_KEY, READS.socials as BareResource<never>],
  [ADMIN_TAGS_KEY, READS.tags as BareResource<never>],
  [PUBLIC_PROJECTS_KEY, READS.projects as BareResource<never>],
  [PUBLIC_ARTICLES_KEY, READS.articles as BareResource<never>],
  [ADMIN_CV_KEY, READS.cv as BareResource<never>],
] as Route[]).sort((a, b) => b[0].length - a[0].length)

export function resolveRoute(path: string): {
  descriptor: BareResource<unknown>
  isItem: boolean
} | null {
  const match = ROUTES.find(
    ([base]) => path === base || path.startsWith(`${base}/`),
  )
  if (!match) return null

  const [base, descriptor] = match
  return {
    descriptor: descriptor as BareResource<unknown>,
    isItem: descriptor.singleton === true || path !== base,
  }
}

export function isAdminKey(path: string) {
  return path.startsWith("/api/admin/")
}

function normalizeDashboard(payload: unknown) {
  const raw = asRecord(payload)
  return {
    projects: asNumber(pick(raw, "projects")),
    articles: asNumber(pick(raw, "articles")),
    unread_messages: asNumber(pick(raw, "unread_messages")),
    visits_today: asNumber(pick(raw, "visits_today")),
    unique_today: asNumber(pick(raw, "unique_today")),
  }
}

export async function swrFetcher<T = unknown>(key: string): Promise<T> {
  const path = key
  const res = await request<unknown>(path, { auth: isAdminKey(path) })

  if (!res.ok) throw new ApiError(res.error, res.status)

  if (path === DASHBOARD_KEY) return normalizeDashboard(res.data) as T

  if (path.startsWith(ADMIN_VISIT_STATS_KEY)) return normalizeVisitStats(res.data) as T
  if (path.startsWith(ADMIN_VISITS_KEY)) return normalizeVisitPage(res.data) as T

  const route = resolveRoute(path)
  if (!route) return res.data as T

  const { descriptor, isItem } = route
  return (isItem
    ? descriptor.normalize(unwrapOne(res.data, descriptor.item))
    : unwrapList(res.data, descriptor.list).map(descriptor.normalize)) as T
}


type FetchOptions = { revalidate?: number }

async function readList<T>(
  path: string,
  descriptor: BareResource<T>,
  options: FetchOptions = {},
) {
  const res = await request<unknown>(path, { revalidate: options.revalidate })
  if (!res.ok) return res
  return { ...res, data: unwrapList(res.data, descriptor.list).map(descriptor.normalize) }
}

async function readOne<T>(
  path: string,
  descriptor: BareResource<T>,
  options: FetchOptions = {},
) {
  const res = await request<unknown>(path, { revalidate: options.revalidate })
  if (!res.ok) return res
  return { ...res, data: descriptor.normalize(unwrapOne(res.data, descriptor.item)) }
}

export const listProjects = (o?: FetchOptions) =>
  readList(PUBLIC_PROJECTS_KEY, READS.projects, o)

export const getProject = (id: number | string, o?: FetchOptions) =>
  readOne(`${PUBLIC_PROJECTS_KEY}/${id}`, READS.projects, o)

export const listArticles = (o?: FetchOptions) =>
  readList(PUBLIC_ARTICLES_KEY, READS.articles, o)

export const getArticleBySlug = (slug: string, o?: FetchOptions) =>
  readOne(`${PUBLIC_ARTICLES_KEY}/${encodeURIComponent(slug)}`, READS.articles, o)

export const listAbout = (o?: FetchOptions) => readList("/api/about", READS.about, o)

export const getProfile = (o?: FetchOptions) => readOne("/api/profile", READS.profile, o)

export const listSkills = (o?: FetchOptions) =>
  readList("/api/skills", READS.skillCategories, o)

export const listExperiences = (o?: FetchOptions) =>
  readList("/api/experiences", READS.experiences, o)

export const listSocials = (o?: FetchOptions) => readList("/api/socials", READS.socials, o)


type Mutation = { method: string; body?: BodyInit | null; json?: unknown }

export async function mutateResource<T>(
  path: string,
  descriptor: BareResource<T>,
  options: Mutation,
): Promise<ApiResult<T>> {
  const res = await request<unknown>(path, {
    method: options.method,
    auth: true,
    body: options.body,
    json: options.json,
  })
  if (!res.ok) return res
  return ok(descriptor.normalize(unwrapOne(res.data, descriptor.item)), res.status)
}

export async function mutateResourceList<T>(
  path: string,
  descriptor: BareResource<T>,
  options: Mutation,
): Promise<ApiResult<T[]>> {
  const res = await request<unknown>(path, {
    method: options.method,
    auth: true,
    body: options.body,
    json: options.json,
  })
  if (!res.ok) return res
  return ok(unwrapList<T>(res.data, descriptor.list).map(descriptor.normalize), res.status)
}

export const createProject = (input: ProjectInput) =>
  mutateResource(ADMIN_PROJECTS_KEY, READS.projects, {
    method: "POST",
    body: projectFormData(input),
  })

export const updateProject = (id: number | string, input: ProjectInput) =>
  mutateResource(adminProjectKey(id), READS.projects, {
    method: "PUT",
    body: projectFormData(input),
  })

export const deleteProject = (id: number | string) =>
  request<unknown>(adminProjectKey(id), { method: "DELETE", auth: true })

export const createArticle = (input: ArticleInput) =>
  mutateResource(ADMIN_ARTICLES_KEY, READS.articles, {
    method: "POST",
    body: articleFormData(input),
  })

export const updateArticle = (id: number | string, input: ArticleInput) =>
  mutateResource(adminArticleKey(id), READS.articles, {
    method: "PUT",
    body: articleFormData(input),
  })

export const deleteArticle = (id: number | string) =>
  request<unknown>(adminArticleKey(id), { method: "DELETE", auth: true })

export const createAboutItem = (input: AboutInput) =>
  mutateResource(ADMIN_ABOUT_KEY, READS.about, { method: "POST", json: input })

export const createAboutItems = (inputs: AboutInput[]) =>
  mutateResourceList(`${ADMIN_ABOUT_KEY}/bulk`, READS.about, {
    method: "POST",
    json: { items: inputs },
  })

export const updateAboutItem = (id: number | string, input: AboutInput) =>
  mutateResource(adminAboutKey(id), READS.about, { method: "PUT", json: input })

export const deleteAboutItem = (id: number | string) =>
  request<unknown>(adminAboutKey(id), { method: "DELETE", auth: true })

export const createExperience = (input: ExperienceInput) =>
  mutateResource(ADMIN_EXPERIENCES_KEY, READS.experiences, {
    method: "POST",
    json: input,
  })

export const updateExperience = (id: number | string, input: ExperienceInput) =>
  mutateResource(adminExperienceKey(id), READS.experiences, {
    method: "PUT",
    json: input,
  })

export const deleteExperience = (id: number | string) =>
  request<unknown>(adminExperienceKey(id), { method: "DELETE", auth: true })

export const createSocial = (input: SocialInput) =>
  mutateResource(ADMIN_SOCIALS_KEY, READS.socials, { method: "POST", json: input })

export const updateSocial = (id: number | string, input: SocialInput) =>
  mutateResource(adminSocialKey(id), READS.socials, { method: "PUT", json: input })

export const deleteSocial = (id: number | string) =>
  request<unknown>(adminSocialKey(id), { method: "DELETE", auth: true })

export const createSkillCategory = (input: SkillCategoryInput) =>
  mutateResource(ADMIN_SKILL_CATEGORIES_KEY, READS.skillCategories, {
    method: "POST",
    json: input,
  })

export const updateSkillCategory = (
  id: number | string,
  input: SkillCategoryInput,
) =>
  mutateResource(`${ADMIN_SKILL_CATEGORIES_KEY}/${id}`, READS.skillCategories, {
    method: "PUT",
    json: input,
  })

export const deleteSkillCategory = (id: number | string) =>
  request<unknown>(`${ADMIN_SKILL_CATEGORIES_KEY}/${id}`, {
    method: "DELETE",
    auth: true,
  })

export const createSkill = (input: SkillInput) =>
  mutateResource(ADMIN_SKILLS_KEY, READS.skills, { method: "POST", json: input })

export const updateSkill = (id: number | string, input: SkillInput) =>
  mutateResource(`${ADMIN_SKILLS_KEY}/${id}`, READS.skills, {
    method: "PUT",
    json: input,
  })

export const deleteSkill = (id: number | string) =>
  request<unknown>(`${ADMIN_SKILLS_KEY}/${id}`, { method: "DELETE", auth: true })

export const markMessageRead = (id: number | string) =>
  mutateResource(`${ADMIN_MESSAGES_KEY}/${id}`, READS.messages, { method: "PATCH" })

export const updateProfile = (input: ProfileInput) =>
  mutateResource(ADMIN_PROFILE_KEY, READS.profile, { method: "PUT", json: input })


export function renameTag(id: number | string, name: string) {
  const body = new FormData()
  body.append("name", name)
  return mutateResource(`${ADMIN_TAGS_KEY}/${id}`, READS.tags, { method: "PATCH", body })
}

export const deleteTag = (id: number | string) =>
  request<unknown>(`${ADMIN_TAGS_KEY}/${id}`, { method: "DELETE", auth: true })


export function projectFormData(input: {
  title: string
  description: string
  link?: string
  github?: string
  tags?: string[]
  featured: boolean
  image?: File | null
}) {
  const data = new FormData()
  data.append("title", input.title)
  data.append("description", input.description)
  data.append("link", input.link ?? "")
  data.append("github", input.github ?? "")
  data.append("featured", input.featured ? "true" : "false")
  for (const tag of input.tags ?? []) data.append("tags", tag)
  if (input.image) data.append("image", input.image)
  return data
}

export function articleFormData(input: {
  title: string
  slug: string
  content?: string
  tags?: string[]
  published: boolean
  image?: File | null
}) {
  const data = new FormData()
  data.append("title", input.title)
  data.append("slug", input.slug)
  data.append("content", input.content ?? "")
  data.append("published", input.published ? "true" : "false")
  for (const tag of input.tags ?? []) data.append("tags", tag)
  if (input.image) data.append("image", input.image)
  return data
}
