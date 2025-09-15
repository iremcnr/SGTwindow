import { NewsCard } from "@/components/news-card"

export function NewsSection() {
  const newsItems = [
    {
      id: 1,
      image: "/smm-hamburg-2024-shipping-fair-exhibition.png",
      title: "We are at SMM Hamburg 2024",
      description: "We are at SMM Hamburg 2024, The world's largest shipping fair. Visit us...",
      link: "#",
    },
    {
      id: 2,
      image: "/marine-industry-news-update.png",
      title: "Industry Update",
      description: "",
      link: "#",
    },
    {
      id: 3,
      image: "/nor-shipping-2023-maritime-exhibition.png",
      title: "We are at Nor Shipping 2023",
      description: "",
      link: "#",
    },
  ]

  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <p className="text-gray-600 text-center mb-12 text-lg">Industry news from around the world, selected by us.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item) => (
            <NewsCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
