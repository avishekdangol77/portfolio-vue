interface BlogImage {
  afterIndex: number,
  src: string,
  alt: string,
  caption?: string,
}

interface BlogHighlight {
  value: string,
  label: string,
  source?: string,
}

interface BlogReference {
  author: string,
  title: string,
  details?: string,
  link: string,
}

export interface Blog {
  id: number,
  /** Readable address: /blogs/<slug> */
  slug: string,
  title: string,
  author: string,
  content: Array<string>,
  date: string,
  images: Array<BlogImage>,
  highlights?: {
    afterIndex: number, // After which paragraph the row is shown
    items: Array<BlogHighlight>,
  },
  references: Array<BlogReference>,
}
