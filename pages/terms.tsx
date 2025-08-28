
import { GetStaticProps } from "next"
import Head from "next/head"
import { useRouter } from "next/router"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, FileText, Scale, AlertTriangle, CheckCircle } from "lucide-react"

interface TermsPageProps {
  seoData: {
    title: string
    description: string
    keywords: string
    canonicalUrl: string
    structuredData: any
  }
  lastUpdated: string
}

const TermsPage = ({ seoData, lastUpdated }: TermsPageProps) => {
  const router = useRouter()

  const termsSections = [
    {
      title: "Acceptance of Terms",
      icon: <CheckCircle className="h-5 w-5" />,
      content: `By accessing and using the Roar Realty Dubai website and services, you accept and agree to be bound by the terms and provision of this agreement. These terms apply to all visitors, users, and others who access or use the service.`
    },
    {
      title: "Use of Services",
      icon: <FileText className="h-5 w-5" />,
      content: `Our services are intended for individuals seeking to buy, sell, or rent real estate properties in Dubai, UAE. You agree to use our services only for lawful purposes and in accordance with these Terms of Service and all applicable laws and regulations.`
    },
    {
      title: "Property Information",
      icon: <AlertTriangle className="h-5 w-5" />,
      content: `While we strive to ensure the accuracy of property information displayed on our website, we cannot guarantee that all information is current, complete, or accurate. Property details, prices, and availability are subject to change without notice.`
    },
    {
      title: "Intellectual Property",
      icon: <Scale className="h-5 w-5" />,
      content: `The content, organization, graphics, design, compilation, magnetic translation, digital conversion, and other matters related to the site are protected under applicable copyrights, trademarks, and other proprietary rights.`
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
        
        {/* Terms-specific meta tags */}
        <meta name="document:type" content="terms-of-service" />
        <meta name="document:last-updated" content={lastUpdated} />
        <meta name="legal:jurisdiction" content="Dubai, UAE" />
        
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
                <Scale className="h-16 w-16 mx-auto mb-6 text-luxury" />
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Terms of <span className="bg-gradient-to-r from-luxury to-luxury-light bg-clip-text text-transparent">Service</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
                  These terms govern your use of Roar Realty Dubai services and website.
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

        {/* Terms Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Introduction */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="text-2xl">Agreement to Terms</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground leading-relaxed">
                  <p>
                    Welcome to Roar Realty Dubai. These Terms of Service ("Terms", "Terms of Service") 
                    govern your use of our website located at roarrealty.ae and our real estate services 
                    in Dubai, United Arab Emirates, operated by Roar Realty Dubai ("us", "we", or "our").
                  </p>
                  <p className="mt-4">
                    Our Privacy Policy also governs your use of the Service and explains how we collect, 
                    safeguard and disclose information that results from your use of our web pages.
                  </p>
                </CardContent>
              </Card>

              {/* Terms Sections */}
              <div className="space-y-6">
                {termsSections.map((section, index) => (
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
                    <CardTitle>User Accounts and Registration</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed space-y-4">
                    <p>
                      When you create an account with us, you must provide information that is accurate, 
                      complete, and current at all times. You are responsible for safeguarding the password 
                      and for all activities that occur under your account.
                    </p>
                    <p>
                      You agree not to disclose your password to any third party and to take sole responsibility 
                      for any unauthorized use of your account.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Real Estate Services</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed space-y-4">
                    <p>
                      Roar Realty Dubai provides real estate brokerage services in Dubai, UAE. Our services include:
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Property sales and purchases</li>
                      <li>Property rentals and leasing</li>
                      <li>Property management services</li>
                      <li>Real estate consultation and advice</li>
                      <li>Market analysis and property valuation</li>
                    </ul>
                    <p>
                      All real estate transactions are subject to Dubai Land Department regulations and UAE law.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Prohibited Uses</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed space-y-4">
                    <p>
                      You may not use our service:
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                      <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                      <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                      <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                      <li>To submit false or misleading information</li>
                      <li>To upload or transmit viruses or any other type of malicious code</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Limitation of Liability</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed space-y-4">
                    <p>
                      In no event shall Roar Realty Dubai, its officers, directors, employees, agents, and affiliates 
                      be liable for any indirect, incidental, punitive, consequential or special damages of any kind, 
                      whether based on breach of contract, tort, or otherwise.
                    </p>
                    <p>
                      Our total liability to you for any damages arising from or related to this agreement shall 
                      not exceed the amount you have paid to us in the twelve (12) months prior to the actions giving rise to liability.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Governing Law and Jurisdiction</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed">
                    <p>
                      These Terms shall be governed by and construed in accordance with the laws of the 
                      United Arab Emirates and the Emirate of Dubai, without regard to conflict of law provisions. 
                      Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the 
                      courts of Dubai, UAE.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Changes to Terms</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed">
                    <p>
                      We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                      If a revision is material, we will try to provide at least 30 days notice prior to any new 
                      terms taking effect. What constitutes a material change will be determined at our sole discretion.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground leading-relaxed">
                    <p className="mb-4">
                      If you have any questions about these Terms of Service, please contact us:
                    </p>
                    <div className="space-y-2">
                      <p><strong>Roar Realty Dubai</strong></p>
                      <p>Email: legal@roarrealty.ae</p>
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
                    <h3 className="text-2xl font-bold mb-4">Ready to Explore Dubai Properties?</h3>
                    <p className="text-muted-foreground mb-6">
                      Now that you understand our terms, start browsing our exclusive property listings.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button 
                        onClick={() => router.push('/properties')}
                        className="bg-gradient-to-r from-luxury to-luxury-light text-white hover:from-luxury-dark hover:to-luxury"
                      >
                        Browse Properties
                      </Button>
                      <Button variant="outline" onClick={() => router.push('/')}>
                        Back to Home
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
    title: "Terms of Service - Roar Realty Dubai | Legal Terms & Conditions",
    description: "Read the terms of service for Roar Realty Dubai real estate services. Comprehensive legal terms covering property transactions, user agreements, and service conditions in Dubai, UAE.",
    keywords: "terms of service, legal terms, conditions, Roar Realty Dubai, property terms, real estate agreement, Dubai property law, UAE real estate terms",
    canonicalUrl: `${siteUrl}/terms`,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Terms of Service",
      "description": "Terms of service for Roar Realty Dubai real estate services",
      "url": `${siteUrl}/terms`,
      "datePublished": "2024-01-01",
      "dateModified": lastUpdated,
      "publisher": {
        "@type": "RealEstateAgent",
        "name": "Roar Realty Dubai",
        "url": siteUrl
      },
      "mainEntity": {
        "@type": "Article",
        "headline": "Terms of Service - Roar Realty Dubai",
        "description": "Comprehensive terms of service covering real estate transactions and website usage",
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

export default TermsPage;
