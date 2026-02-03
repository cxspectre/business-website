const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tanjadrefkeconsult.com"

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tanja Drefke Consult",
  url: siteUrl,
  description:
    "Enterprise transformation consulting. From strategy to AI-enabled go-live. Master complexity, accelerate value, scale with confidence.",
  foundingDate: "2024",
  sameAs: [],
}

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema),
      }}
    />
  )
}
