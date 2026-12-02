export interface Blog {
  id: number,
  title: string,
  author: string,
  content: Array<string>,
  date: string,
  images: Array<BlogImage>,
  references: Array<BlogReference>,
}

interface BlogImage {
  afterIndex: number,
  src: string,
  alt: string,
  caption?: string,
}

interface BlogReference {
  author: string,
  title: string,
  details?: string,
  link: string,
}
