
import { GetStaticProps } from "next"
import Head from "next/head"
import { useRouter } from "next/router"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Shield, Eye, Lock, FileText } from "lucide-react"

interface PrivacyPageProps {
  seoData: {
    title: string
    description: string
    keywords: string
    canonicalUrl: string
    structuredData: any
  }
  lastUpdated: string
}

const PrivacyPage = ({ seoData, lastUpdated }: PrivacyPageProps) => {
  const router = useRouter()

  const privacySections = [
    {
      title: "Information We Collect",
      icon: <FileText className="h-5 w-5" />,
      content: `We collect information you provide directly to us, such as when you create an account, contact us, or use our services. This may include your name, email address, phone number, and property preferences. We also collect information automatically when you use our website, including your IP address, browser type, and usage patterns.`
    },
    {
      title: "How We Use Your Information",
      icon: <Eye className="h-5 w-5" />,
      content: `We use the information we collect to provide, maintain, and improve our services, communicate with you about properties and services, personalize your experience, comply with legal obligations, and protect our rights and the rights of others.`
    },
    {
      title: "Information Sharing",
      icon: <Shield className="h-5 w-5" />,
      content: `We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share information with trusted service providers who assist us in operating our website and conducting business, as long as they agree to keep this information confidential.`
    },
    {
      title: "Data Security",
      icon: <Lock className="h-5 w-5" />,
      content: `We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes internal reviews of our data collection, storage, and processing practices, as well as physical security measures.`
    }
  ]

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={seoData.canonicalUrl} />
        <meta property="og:site_name" content="Roar Realty Dubai" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <link rel="canonical" href={seoData.canonicalUrl} />
        <meta name="robots" content="index, follow" />
        
        {/* Privacy-specific meta tags */}
        <meta name="document:type" content="privacy-policy" />
        <meta name="document:last-updated" content={lastUpdated} />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(seoData.structuredData)
          }}
        />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Header Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Button
                variant="ghost"
                onClick={() => router.back()}
                className="mb-6 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>

              <div className="text-center">
                <Shield className="h-16 w-16 mx-auto mb-6 text-luxury" />
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Privacy <span className="bg-gradient-to-r from-luxury to-luxury-light bg-clip-text text-transparent">Policy</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
                  Your privacy is important to us. This policy explains how we collect, use, and protect your information.
                </p>
                <p className="text-sm text-muted-foreground">
                  Last updated: {new Date(lastUpdated).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Introduction */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="text-2xl">Introduction</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground leading-relaxed">
                  <p>
                    Roar Realty Dubai ("we," "our," or "us") respects your privacy and is committed to protecting your personal information. 
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website 
                    or use our services related to real estate in Dubai, United Arab Emirates.
                  </p>
                </CardContent>
              </Card>

              {/* Privacy Sections */}
              <div className="space-y-6">
                {privacySections.map((section, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <span className="text-luxury">{section.icon}</span>
                        {section.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {section.content}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Separator className="my-8" />

              {/* Additional Sections */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Cookies and Tracking Technologies</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed space-y-4">
                    <p>
                      We use cookies and similar tracking technologies to enhance your browsing experience, 
                      analyze website traffic, and personalize content. Cookies are small data files stored 
                      on your device when you visit our website.
                    </p>
                    <p>
                      You can control cookies through your browser settings. However, disabling cookies 
                      may limit your ability to use certain features of our website.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Your Rights and Choices</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed space-y-4">
                    <p>
                      You have certain rights regarding your personal information, including:
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>The right to access and obtain a copy of your personal information</li>
                      <li>The right to rectify inaccurate or incomplete information</li>
                      <li>The right to request deletion of your personal information</li>
                      <li>The right to restrict or object to certain processing</li>
                      <li>The right to data portability</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>International Data Transfers</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed">
                    <p>
                      As we operate in Dubai, UAE, your information may be transferred to and processed in 
                      countries other than your own. We ensure that such transfers are made in accordance 
                      with applicable data protection laws and with appropriate safeguards in place.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Changes to This Policy</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed">
                    <p>
                      We may update this Privacy Policy from time to time to reflect changes in our practices 
                      or applicable laws. We will notify you of any material changes by posting the updated 
                      policy on our website and updating the "Last Updated" date.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed">
                    <p className="mb-4">
                      If you have any questions about this Privacy Policy or our privacy practices, 
                      please contact us:
                    </p>
                    <div className="space-y-2">
                      <p><strong>Roar Realty Dubai</strong></p>
                      <p>Email: privacy@roarrealty.ae</p>
                      <p>Phone: +971 58 500 5438</p>
                      <p>Address: Dubai, United Arab Emirates</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Call to Action */}
              <div className="mt-12 text-center">
                <Card className="bg-gradient-to-r from-luxury/5 to-luxury-light/5 border-luxury/20">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold mb-4">Questions About Your Privacy?</h3>
                    <p className="text-muted-foreground mb-6">
                      Our team is here to help you understand how we protect your information.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button className="bg-gradient-to-r from-luxury to-luxury-light text-white hover:from-luxury-dark hover:to-luxury">
                        Contact Us
                      </Button>
                      <Button variant="outline" onClick={() => router.push('/properties')}>
                        Browse Properties
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://roarrealty.ae'
  const lastUpdated = new Date().toISOString()

  const seoData = {
    title: "Privacy Policy - Roar Realty Dubai | Data Protection & Privacy Rights",
    description: "Learn how Roar Realty Dubai protects your privacy and personal information. Our comprehensive privacy policy covers data collection, usage, and your rights regarding Dubai real estate services.",
    keywords: "privacy policy, data protection, personal information, Roar Realty Dubai, privacy rights, data security, UAE privacy laws",
    canonicalUrl: `${siteUrl}/privacy`,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Privacy Policy",
      "description": "Privacy policy for Roar Realty Dubai real estate services",
      "url": `${siteUrl}/privacy`,
      "datePublished": "2024-01-01",
      "dateModified": lastUpdated,
      "publisher": {
        "@type": "RealEstateAgent",
        "name": "Roar Realty Dubai",
        "url": siteUrl
      },
      "mainEntity": {
        "@type": "Article",
        "headline": "Privacy Policy - Roar Realty Dubai",
        "description": "Comprehensive privacy policy covering data collection, usage, and protection practices",
        "author": {
          "@type": "RealEstateAgent",
          "name": "Roar Realty Dubai"
        },
        "publisher": {
          "@type": "RealEstateAgent",
          "name": "Roar Realty Dubai",
          "url": siteUrl
        },
        "datePublished": "2024-01-01",
        "dateModified": lastUpdated
      }
    }
  }

  return {
    props: {
      seoData,
      lastUpdated
    },
    revalidate: 86400 // Revalidate once per day
  }
}

export default PrivacyPage;
