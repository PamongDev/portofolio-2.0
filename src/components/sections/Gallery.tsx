
import Image from "next/image";
import galleryData from "@/data/gallery.json";
import { ArrowUpRight } from "lucide-react";

export default function Gallery() {
  if (galleryData.length === 0) return null;

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-container">
        <div className="section-heading">
          <span className="section-eyebrow">BEHIND THE SCENES / 06</span>

          <h2>
            Beyond the <span>Code.</span>
          </h2>

          <p>
            A collection of moments, experiences, and milestones
            throughout my journey in technology.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryData.map((item, index) => (
            <article
              key={item.id}
              className={`gallery-card gallery-card-${index + 1}`}
            >
              <div className="gallery-image">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                <div className="gallery-image-overlay" />

                <div className="gallery-card-content">
                  <div>
                    <span className="gallery-category">
                      {item.category} / {item.year}
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight size={22} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
