
import { asBool, asNumber, asRecord, asString, asTagNames, pick } from "@/lib/coerce"
import type {
  AboutItem,
  Article,
  CV,
  Experience,
  Message,
  Profile,
  Project,
  Skill,
  SkillCategory,
  Social,
  Tag,
  Visit,
  VisitBucket,
  VisitDayPoint,
  VisitPage,
  VisitStats,
} from "@/types/api"

export function normalizeProject(raw: unknown): Project {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    title: asString(pick(r, "title")),
    description: asString(pick(r, "description")),
    image: asString(pick(r, "image")),
    link: asString(pick(r, "link")),
    github: asString(pick(r, "github")),
    tags: asTagNames(pick(r, "tags")),
    featured: asBool(pick(r, "featured")),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
    updated_at: asString(pick(r, "updated_at", "UpdatedAt")),
  }
}

export function normalizeArticle(raw: unknown): Article {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    title: asString(pick(r, "title")),
    slug: asString(pick(r, "slug")),
    content: asString(pick(r, "content")),
    image: asString(pick(r, "image")),
    tags: asTagNames(pick(r, "tags")),
    published: asBool(pick(r, "published")),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
    updated_at: asString(pick(r, "updated_at", "UpdatedAt")),
  }
}

export function normalizeMessage(raw: unknown): Message {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    name: asString(pick(r, "name")),
    email: asString(pick(r, "email")),
    subject: asString(pick(r, "subject")),
    body: asString(pick(r, "body")),
    is_read: asBool(pick(r, "is_read")),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
  }
}

export function normalizeTag(raw: unknown): Tag {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    name: asString(pick(r, "name")),
    article_count: asNumber(pick(r, "article_count")),
    project_count: asNumber(pick(r, "project_count")),
  }
}

export function normalizeProfile(raw: unknown): Profile {
  const r = asRecord(raw)
  const stack = Array.isArray(r.stack) ? r.stack.map(asString) : []
  return {
    id: asNumber(pick(r, "id", "ID")),
    tagline: asString(pick(r, "tagline")),
    stack,
    created_at: asString(pick(r, "created_at", "CreatedAt")),
    updated_at: asString(pick(r, "updated_at", "UpdatedAt")),
  }
}

export function normalizeAboutItem(raw: unknown): AboutItem {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    title: asString(pick(r, "title")),
    content: asString(pick(r, "content")),
    sort: asNumber(pick(r, "sort")),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
    updated_at: asString(pick(r, "updated_at", "UpdatedAt")),
  }
}

export function normalizeSkill(raw: unknown): Skill {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    name: asString(pick(r, "name")),
    category_id: asNumber(pick(r, "category_id")),
    sort: asNumber(pick(r, "sort")),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
    updated_at: asString(pick(r, "updated_at", "UpdatedAt")),
  }
}

export function normalizeSkillCategory(raw: unknown): SkillCategory {
  const r = asRecord(raw)
  const skills = Array.isArray(r.skills) ? r.skills : []
  return {
    id: asNumber(pick(r, "id", "ID")),
    name: asString(pick(r, "name")),
    sort: asNumber(pick(r, "sort")),
    skills: skills.map(normalizeSkill),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
    updated_at: asString(pick(r, "updated_at", "UpdatedAt")),
  }
}

export function normalizeExperience(raw: unknown): Experience {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    company: asString(pick(r, "company")),
    role: asString(pick(r, "role")),
    period: asString(pick(r, "period")),
    description: asString(pick(r, "description")),
    sort_order: asNumber(pick(r, "sort_order")),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
    updated_at: asString(pick(r, "updated_at", "UpdatedAt")),
  }
}

export function normalizeSocial(raw: unknown): Social {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    platform: asString(pick(r, "platform")),
    url: asString(pick(r, "url")),
    icon: asString(pick(r, "icon")),
    sort_order: asNumber(pick(r, "sort_order")),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
    updated_at: asString(pick(r, "updated_at", "UpdatedAt")),
  }
}

export function normalizeCV(raw: unknown): CV {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    file_name: asString(pick(r, "file_name", "FileName")),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
    updated_at: asString(pick(r, "updated_at", "UpdatedAt")),
  }
}

export function normalizeVisitBucket(raw: unknown): VisitBucket {
  const r = asRecord(raw)
  return {
    key: asString(pick(r, "key")),
    views: asNumber(pick(r, "views")),
  }
}

export function normalizeVisitDayPoint(raw: unknown): VisitDayPoint {
  const r = asRecord(raw)
  return {
    date: asString(pick(r, "date")),
    views: asNumber(pick(r, "views")),
    unique: asNumber(pick(r, "unique")),
  }
}

export function normalizeVisitStats(raw: unknown): VisitStats {
  const r = asRecord(raw)
  const asBuckets = (value: unknown) =>
    Array.isArray(value) ? value.map(normalizeVisitBucket) : []
  const asDays = (value: unknown) =>
    Array.isArray(value) ? value.map(normalizeVisitDayPoint) : []

  return {
    days: asNumber(pick(r, "days")),
    views_total: asNumber(pick(r, "views_total")),
    unique_sessions: asNumber(pick(r, "unique_sessions")),
    views_today: asNumber(pick(r, "views_today")),
    unique_today: asNumber(pick(r, "unique_today")),
    per_day: asDays(pick(r, "per_day")),
    top_paths: asBuckets(pick(r, "top_paths")),
    top_referrers: asBuckets(pick(r, "top_referrers")),
    by_country: asBuckets(pick(r, "by_country")),
    by_device: asBuckets(pick(r, "by_device")),
  }
}

export function normalizeVisit(raw: unknown): Visit {
  const r = asRecord(raw)
  return {
    id: asNumber(pick(r, "id", "ID")),
    path: asString(pick(r, "path")),
    referrer_host: asString(pick(r, "referrer_host")),
    country: asString(pick(r, "country")),
    device: asString(pick(r, "device")),
    browser: asString(pick(r, "browser")),
    os: asString(pick(r, "os")),
    session_id: asString(pick(r, "session_id")),
    created_at: asString(pick(r, "created_at", "CreatedAt")),
  }
}

export function normalizeVisitPage(raw: unknown): VisitPage {
  const r = asRecord(raw)
  const visits = Array.isArray(r.visits) ? r.visits.map(normalizeVisit) : []
  return {
    visits,
    total: asNumber(pick(r, "total")),
    page: asNumber(pick(r, "page")),
    page_size: asNumber(pick(r, "page_size")),
  }
}
