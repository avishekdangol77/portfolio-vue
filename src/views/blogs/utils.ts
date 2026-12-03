import type { Blog } from '@/constants/blog/types'

/** Rough reading time, at about 200 words a minute */
export const readingMinutes = (blog: Blog): number => {
  const words = blog.content.join(' ').split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

export interface Segment {
  text: string,
  /** Index into blog.references, when this segment is a citation like "(Chen, S., 2025)" */
  reference?: number,
}

// The year may carry a letter, e.g. "(IEA, 2025a)", to tell apart sources by the same author in the same year
const CITATION = /\([^()]*?\b(\d{4}[a-z]?)\)/g

/**
 * Split a paragraph into plain text and citations, linking each citation to its reference
 * by the first name in it and the year. Citations that match no reference, or more than one,
 * stay as plain text.
 */
export const linkCitations = (paragraph: string, blog: Blog): Segment[] => {
  const segments: Segment[] = []
  let last = 0
  Array.from(paragraph.matchAll(CITATION)).forEach(match => {
    const [citation, year] = match
    const name = citation.match(/[A-Z][\p{L}'’-]+/u)?.[0]
    const matches = name
      ? blog.references
        .map((reference, index) => ({ reference, index }))
        .filter(({ reference }) => reference.author.startsWith(name) && reference.author.includes(`(${year})`))
      : []
    if (matches.length !== 1) return
    const start = match.index ?? 0
    if (start > last) segments.push({ text: paragraph.slice(last, start) })
    segments.push({ text: citation, reference: matches[0].index })
    last = start + citation.length
  })
  if (last < paragraph.length) segments.push({ text: paragraph.slice(last) })
  return segments
}
