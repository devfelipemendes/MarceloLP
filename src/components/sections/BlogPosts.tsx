import AnimatedSection from '../ui/AnimatedSection'
import BlogCard from '../ui/BlogCard'
import { blogPosts } from '../../data/blogPosts'

export default function BlogPosts() {
  return (
    <section className="bg-primary-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mx-auto mb-10 max-w-2xl text-center sm:mb-16">
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary sm:mb-4">
            Blog
          </span>
          <h2 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl lg:text-5xl">
            Últimas <span className="text-primary">postagens</span>
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:mt-4 sm:text-lg">
            Fique por dentro das novidades do mercado de energia solar.
          </p>
        </AnimatedSection>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <BlogCard key={post.title} {...post} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
