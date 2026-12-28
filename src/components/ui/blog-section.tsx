import { CardBody, CardContainer, CardItem } from '@/components/ui/3d-card';

interface BlogPost {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'basmati-rice-demand',
    date: '12 Aug',
    title: 'Why Indian Basmati Rice is in Global Demand',
    excerpt:
      'Explore why Indian basmati rice dominates international markets due to its quality and aroma.',
    href: '#contact',
    imageSrc: '/basmati-rice-blog.jpeg',
    imageAlt: 'Basmati rice in a bowl and scoop',
  },
  {
    id: 'top-spices-exported',
    date: '05 Aug',
    title: 'Top Spices Exported from India',
    excerpt:
      'A complete guide to the most demanded spices exported worldwide.',
    href: '#contact',
    imageSrc: '/top-15-spices-plant-based-cooking-1024x536-blog.jpg',
    imageAlt: 'Colorful Indian spices in bowls',
  },
  {
    id: 'export-documentation',
    date: '28 Jul',
    title: 'Export Documentation Process Explained',
    excerpt:
      'Understand the key documents required for smooth international trade.',
    href: '#contact',
    imageSrc: '/export-software-blog.png',
    imageAlt: 'Export documentation and logistics overview',
  },
];

export function BlogSection() {
  return (
    <section id="blog" className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500 mb-2">
            FROM THE BLOG
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-950 tracking-tight">
            Latest News &amp; Articles
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Insights, updates, and export industry knowledge.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {BLOG_POSTS.map((post) => (
            <CardContainer key={post.id} containerClassName="py-0 w-full">
              <CardBody className="w-full h-auto bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden p-4 sm:p-5 flex flex-col transition-shadow duration-200">
                <CardItem
                  translateZ={40}
                  className="relative w-full rounded-xl overflow-hidden"
                >
                  <img
                    src={post.imageSrc}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="h-52 w-full object-cover rounded-xl"
                  />
                  <span className="absolute bottom-3 left-3 bg-amber-400 text-slate-900 font-semibold text-xs px-3 py-1 rounded-md shadow-sm">
                    {post.date}
                  </span>
                </CardItem>

                <div className="pt-5 flex flex-col flex-1">
                  <CardItem
                    as="h3"
                    translateZ={30}
                    className="text-lg font-bold text-slate-900 leading-snug"
                  >
                    <a className="hover:text-emerald-900" href={post.href}>
                      {post.title}
                    </a>
                  </CardItem>

                  <CardItem
                    as="p"
                    translateZ={20}
                    className="mt-2 text-sm text-slate-600 line-clamp-2"
                  >
                    {post.excerpt}
                  </CardItem>

                  <div className="mt-auto pt-4">
                    <CardItem
                      as="a"
                      href={post.href}
                      translateZ={25}
                      className="inline-flex items-center text-sm font-semibold text-emerald-900 hover:text-amber-600 transition-colors"
                    >
                      Read More →
                    </CardItem>
                  </div>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            className="inline-block bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold px-6 py-3 rounded-lg shadow-sm transition-colors"
            href="#contact"
          >
            View All Articles
          </a>
        </div>
      </div>
    </section>
  );
}
