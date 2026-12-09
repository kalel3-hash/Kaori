import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  EmailIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/icons/ContactIcons";
import { site } from "@/data/site";
import { buildOpenGraph } from "@/lib/seo";

const description =
  "Consultanos sobre productos, disponibilidad, pagos o entregas.";

export const metadata: Metadata = {
  title: "Contacto",
  description,
  openGraph: buildOpenGraph({ title: "Contacto", description }),
};

const topics = [
  {
    title: "Pagos",
    text: "Transferencia, Mercado Pago o efectivo.",
  },
  {
    title: "Entregas",
    text: `Entrega personal o mensajería en ${site.location}. El costo depende de la zona.`,
  },
  {
    title: "Disponibilidad",
    text: "Si un producto figura como agotado, podés consultar cuándo vuelve a estar disponible.",
  },
];

export default function ContactoPage() {
  const whatsappHref = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
        "Hola! Quiero hacer una consulta."
      )}`
    : null;

  return (
    <>
      <Header />

      <main className="mx-auto max-w-5xl px-6 py-20">
        <section className="max-w-3xl">
          <h1 className="mb-6 text-5xl font-normal leading-tight">
            Contacto
          </h1>

          <p className="mb-10 text-base text-neutral-600">
            Consultanos sobre productos, disponibilidad, pagos o entregas.
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {whatsappHref ? (
              <Link
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="press flex min-h-24 items-center gap-3 rounded-xl bg-olive p-5 text-sm font-medium text-white"
              >
                <WhatsAppIcon className="h-6 w-6 shrink-0" />
                <span>Escribinos por WhatsApp</span>
              </Link>
            ) : (
              <div className="flex min-h-24 items-center rounded-xl bg-olive p-5 text-sm text-white">
                Muy pronto vas a poder escribirnos por WhatsApp desde esta
                página.
              </div>
            )}

            <a
              href={`mailto:${site.email}`}
              className="flex min-h-24 items-center gap-3 rounded-xl bg-[#efe7db] p-5 text-sm text-[#2d2d2d] transition-colors hover:bg-[#e6dccb]"
            >
              <EmailIcon className="h-6 w-6 shrink-0 text-olive" />
              <span className="min-w-0">
                <span className="mb-1 block text-xs text-[#8c8b88]">Email</span>
                <span className="break-all">{site.email}</span>
              </span>
            </a>

            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-24 items-center gap-3 rounded-xl bg-[#efe7db] p-5 text-sm text-[#2d2d2d] transition-colors hover:bg-[#e6dccb]"
            >
              <InstagramIcon className="h-6 w-6 shrink-0 text-olive" />
              <span>
                <span className="mb-1 block text-xs text-[#8c8b88]">
                  Instagram
                </span>
                @senderokaori
              </span>
            </a>
          </div>
        </section>

        <section className="mt-24">
          <h2 className="mb-8 text-4xl font-normal">Información útil</h2>

          <div className="grid gap-4 md:grid-cols-3">
            {topics.map((topic) => (
              <div
                key={topic.title}
                className="rounded-xl bg-[#efe7db] p-6"
              >
                <h3 className="mb-3 text-2xl font-normal">{topic.title}</h3>
                <p className="text-sm text-neutral-600">{topic.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 max-w-3xl">
          <h2 className="mb-6 text-4xl font-normal">
            ¿Todavía no sabés qué elegir?
          </h2>

          <Link
            href="/productos"
            className="press inline-block rounded-md border border-olive px-6 py-3 text-sm font-medium"
          >
            Ver productos
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
