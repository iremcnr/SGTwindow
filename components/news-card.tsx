import Image from "next/image"
import Link from "next/link"

interface NewsCardProps {
  image: string
  title: string
  description: string
  link: string
}

export function NewsCard({ image, title, description, link }: NewsCardProps) {
  return (
    <article className="group cursor-pointer">
      <Link href={link} className="block">
        <div className="relative overflow-hidden rounded-lg mb-4">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            width={600}
            height={400}
            className="w-full h-48 md:h-56 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
        </div>

        {description && <p className="text-gray-700 text-sm mb-3 leading-relaxed">{description}</p>}

        <div className="text-blue-500 text-sm font-medium hover:text-blue-600 transition-colors">Read More</div>
      </Link>
    </article>
  )
}
