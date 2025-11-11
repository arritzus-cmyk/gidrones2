import { useRoute, Link } from "wouter";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blogPosts";
import { Calendar, User, Clock, ArrowLeft, Share2 } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";
import NewsletterForm from "@/components/NewsletterForm";
import { useEffect } from "react";

export default function BlogPost() {
  const [match, params] = useRoute("/blog/:slug");
  const { trackCTAClick } = useAnalytics();

  const post = blogPosts.find((p) => p.slug === params?.slug);

  useEffect(() => {
    if (post) {
      // Actualizar meta tags para SEO
      document.title = post.seoTitle;
      
      // Actualizar meta description
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute("content", post.seoDescription);
      }
    }
  }, [post]);

  if (!match || !post) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="container py-24 text-center">
          <h1 className="text-3xl font-bold mb-4">Artículo no encontrado</h1>
          <p className="text-muted-foreground mb-8">
            Lo sentimos, el artículo que buscas no existe.
          </p>
          <Link href="/blog">
            <Button>Volver al blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  const shareUrl = `${window.location.origin}/blog/${post.slug}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="py-12 md:py-16 border-b border-border">
        <div className="container">
          <Link href="/blog">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft size={16} className="mr-2" />
              Volver al blog
            </Button>
          </Link>

          <div className="max-w-3xl mx-auto">
            <div className="mb-6">
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>

            {/* Metadata */}
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                {new Date(post.date).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <div className="flex items-center gap-2">
                <User size={16} />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                {post.readTime} min de lectura
              </div>
            </div>

            {/* Imagen destacada */}
            <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden mb-12">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            {/* Contenido del artículo */}
            <div className="prose prose-invert max-w-none mb-12">
              {post.content.split("\n").map((paragraph, index) => {
                if (paragraph.startsWith("# ")) {
                  return (
                    <h1 key={index} className="text-3xl font-bold mt-8 mb-4">
                      {paragraph.replace("# ", "")}
                    </h1>
                  );
                } else if (paragraph.startsWith("## ")) {
                  return (
                    <h2 key={index} className="text-2xl font-bold mt-6 mb-3">
                      {paragraph.replace("## ", "")}
                    </h2>
                  );
                } else if (paragraph.startsWith("### ")) {
                  return (
                    <h3 key={index} className="text-xl font-bold mt-4 mb-2">
                      {paragraph.replace("### ", "")}
                    </h3>
                  );
                } else if (paragraph.startsWith("- ")) {
                  return (
                    <li key={index} className="ml-6 mb-2">
                      {paragraph.replace("- ", "")}
                    </li>
                  );
                } else if (paragraph.trim() === "") {
                  return null;
                } else {
                  return (
                    <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  );
                }
              })}
            </div>

            {/* Share Section */}
            <div className="border-t border-b border-border py-8 mb-12">
              <h3 className="font-semibold mb-4">Compartir artículo</h3>
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    trackCTAClick("compartir_articulo", "blog_post");
                    window.open(
                      `https://twitter.com/intent/tweet?url=${shareUrl}&text=${post.title}`,
                      "_blank"
                    );
                  }}
                >
                  <Share2 size={16} className="mr-2" />
                  Twitter
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    trackCTAClick("compartir_articulo", "blog_post");
                    window.open(
                      `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
                      "_blank"
                    );
                  }}
                >
                  <Share2 size={16} className="mr-2" />
                  Facebook
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    trackCTAClick("compartir_articulo", "blog_post");
                    navigator.clipboard.writeText(shareUrl);
                  }}
                >
                  <Share2 size={16} className="mr-2" />
                  Copiar enlace
                </Button>
              </div>
            </div>

            {/* Keywords */}
            <div className="mb-12">
              <h3 className="font-semibold mb-4">Palabras clave</h3>
              <div className="flex flex-wrap gap-2">
                {post.seoKeywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="bg-card border border-border px-3 py-1 rounded-full text-sm text-muted-foreground"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="mb-12">
              <NewsletterForm variant="compact" showTitle={true} showDescription={true} />
            </div>

            {/* CTA */}
            <div className="bg-card border border-border rounded-lg p-8 text-center mb-12">
              <h3 className="text-2xl font-bold mb-4">¿Necesitas nuestros servicios?</h3>
              <p className="text-muted-foreground mb-6">
                Contáctanos para discutir cómo podemos ayudarte con tus necesidades de drones.
              </p>
              <Link href="/">
                <Button
                  size="lg"
                  onClick={() => trackCTAClick("solicita_presupuesto", "blog_post_cta")}
                >
                  Solicita un presupuesto
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-12 md:py-16 bg-card border-t border-border">
          <div className="container">
            <h2 className="text-3xl font-bold mb-12">Artículos relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                  <div className="group cursor-pointer">
                    <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                      <img
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">Gipuzkoa Drones</h3>
              <p className="text-sm text-muted-foreground">
                Servicios profesionales de drones para inspecciones, audiovisuales y agricultura.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Enlaces</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/">Inicio</Link>
                </li>
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contacto</h3>
              <p className="text-sm text-muted-foreground">
                📧 info@gidrones.es
                <br />
                📱 +34 636 04 60 35
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Gipuzkoa Drones. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
