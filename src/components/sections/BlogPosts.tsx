import AnimatedSection from '../ui/AnimatedSection'
import BlogCard from '../ui/BlogCard'
import { blogPosts } from '../../data/blogPosts'

export default function BlogPosts() {
  return (
    <section className="bg-primary-50 px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Blog
          </span>
          <h2 className="font-heading text-3xl font-bold text-gray-900 lg:text-5xl">
            Últimas <span className="text-primary">postagens</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Fique por dentro das novidades do mercado de energia solar.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <BlogCard key={post.title} {...post} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
