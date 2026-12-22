import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Pagination } from '@/components/Pagination'
import { PostCard } from '@/components/PostCard'
import { findMany, getPluginSettings } from '@/lib/data'
import { notFound } from 'next/navigation'

/** Generic blog index: all posts, or the posts of one category. Paginated at "Posts per page" (Settings). */
export async function PostIndex({ page, term, basePath, title = 'Blog' }: { page: number; term?: any; basePath: string; title?: string }) {
  const per = Math.max(1, Number((await getPluginSettings())?.postsPerPage) || 9)
  const where = term ? { categories: { in: [term.id] } } : undefined
  const res = await findMany('posts', { where, limit: per, page, depth: 1 } as any)
  if (page > 1 && res.docs.length === 0) notFound()
  return (
    <div className="container sec cms">
      {term && <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }, { name: term.name, path: basePath }]} />}
      <h1>{term ? term.name : title}</h1>
      {term?.description && <p className="lead">{term.description}</p>}
      <div className="grid g3">
        {res.docs.map((d: any) => <PostCard key={d.id} doc={d} collection="posts" />)}
      </div>
      {res.docs.length === 0 && <p>No posts yet.</p>}
      <Pagination page={res.page || 1} totalPages={res.totalPages} basePath={basePath} />
    </div>
  )
}
