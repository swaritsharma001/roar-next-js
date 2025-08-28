
import { GetServerSideProps } from "next"
import { useState, useEffect } from "react"
import Head from "next/head"
import { useRouter } from "next/router"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { LoginModal } from "@/components/LoginModal"
import { UserManagement } from "@/components/admin/UserManagement"
import { PropertyManagement } from "@/components/admin/PropertyManagement"
import { TeamManagement } from "@/components/admin/TeamManagement"
import { ContentManagement } from "@/components/admin/ContentManagement"
import { StatisticsManagement } from "@/components/admin/StatisticsManagement"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  Building, 
  UserCog, 
  FileText, 
  BarChart3, 
  LogOut,
  Shield,
  Activity
} from "lucide-react"

interface AdminPageProps {
  isAuthenticated: boolean
  userRole: string | null
  statistics: {
    totalProperties: number
    totalUsers: number
    totalTeamMembers: number
    recentActivity: number
  }
  seoData: {
    title: string
    description: string
    canonicalUrl: string
  }
}

const AdminPage = ({ isAuthenticated, userRole, statistics, seoData }: AdminPageProps) => {
  const router = useRouter()
  const [showLoginModal, setShowLoginModal] = useState(!isAuthenticated)
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    // Check authentication status
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token')
        if (!token) {
          setShowLoginModal(true)
          return
        }

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })

        if (response.ok) {
          const userData = await response.json()
          setCurrentUser(userData)
          if (userData.role !== 'admin') {
            router.push('/')
          }
        } else {
          setShowLoginModal(true)
        }
      } catch (error) {
        console.error('Auth check error:', error)
        setShowLoginModal(true)
      }
    }

    if (isAuthenticated) {
      checkAuth()
    }
  }, [isAuthenticated, router])

  const handleLoginSuccess = (userData: any) => {
    if (userData.role === 'admin') {
      setCurrentUser(userData)
      setShowLoginModal(false)
    } else {
      router.push('/')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setCurrentUser(null)
    router.push('/')
  }

  if (showLoginModal || !currentUser) {
    return (
      <>
        <Head>
          <title>Admin Login - Roar Realty Dubai</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen bg-background">
          <Header />
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-md mx-auto text-center">
              <Shield className="h-16 w-16 mx-auto mb-6 text-luxury" />
              <h1 className="text-3xl font-bold mb-4">Admin Access Required</h1>
              <p className="text-muted-foreground mb-8">
                Please login with administrator credentials to access this area.
              </p>
            </div>
          </div>
          <Footer />
          <LoginModal 
            isOpen={showLoginModal} 
            onClose={() => router.push('/')}
            onSuccess={handleLoginSuccess}
          />
        </div>
      </>
    )
  }

  return (
    <>
      <Head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <link rel="canonical" href={seoData.canonicalUrl} />
        <meta name="robots" content="noindex, nofollow" />
        
        {/* Admin-specific meta tags */}
        <meta name="admin:access" content="restricted" />
        <meta name="admin:role" content={userRole || 'admin'} />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Admin Header */}
        <section className="py-12 bg-muted/30 border-b">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="h-8 w-8 text-luxury" />
                  <h1 className="text-4xl font-bold">Admin Dashboard</h1>
                  <Badge variant="secondary" className="bg-luxury/10 text-luxury">
                    {userRole || 'Administrator'}
                  </Badge>
                </div>
                <p className="text-muted-foreground">
                  Welcome back, {currentUser?.name}. Manage your real estate platform.
                </p>
              </div>
              <Button variant="outline" onClick={handleLogout} className="text-red-600 border-red-200 hover:bg-red-50">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </section>

        {/* Statistics Overview */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
                  <Building className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{statistics.totalProperties}</div>
                  <p className="text-xs text-muted-foreground">Active listings</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{statistics.totalUsers}</div>
                  <p className="text-xs text-muted-foreground">Registered users</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Team Members</CardTitle>
                  <UserCog className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{statistics.totalTeamMembers}</div>
                  <p className="text-xs text-muted-foreground">Active agents</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{statistics.recentActivity}</div>
                  <p className="text-xs text-muted-foreground">Last 24 hours</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Admin Tabs */}
        <section className="pb-20">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="properties" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="properties" className="flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  Properties
                </TabsTrigger>
                <TabsTrigger value="users" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Users
                </TabsTrigger>
                <TabsTrigger value="team" className="flex items-center gap-2">
                  <UserCog className="h-4 w-4" />
                  Team
                </TabsTrigger>
                <TabsTrigger value="content" className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Content
                </TabsTrigger>
                <TabsTrigger value="statistics" className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Analytics
                </TabsTrigger>
              </TabsList>

              <TabsContent value="properties" className="mt-8">
                <PropertyManagement />
              </TabsContent>

              <TabsContent value="users" className="mt-8">
                <UserManagement />
              </TabsContent>

              <TabsContent value="team" className="mt-8">
                <TeamManagement />
              </TabsContent>

              <TabsContent value="content" className="mt-8">
                <ContentManagement />
              </TabsContent>

              <TabsContent value="statistics" className="mt-8">
                <StatisticsManagement />
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://roarrealty.ae'

  // Default values for when API is not available
  let isAuthenticated = false
  let userRole = null
  let statistics = {
    totalProperties: 0,
    totalUsers: 0,
    totalTeamMembers: 0,
    recentActivity: 0
  }

  if (baseUrl) {
    try {
      // Check if user has admin cookie/session
      const authCookie = context.req.cookies?.auth_token
      
      if (authCookie) {
        // Verify admin status (you may need to implement this endpoint)
        const authRes = await fetch(`${baseUrl}/user/verify-admin`, {
          headers: {
            'Authorization': `Bearer ${authCookie}`
          }
        }).catch(() => null)
        
        if (authRes && authRes.ok) {
          const authData = await authRes.json()
          isAuthenticated = true
          userRole = authData.role
        }
      }

      // Fetch statistics for admin dashboard
      const [propertiesRes, usersRes, teamRes] = await Promise.allSettled([
        fetch(`${baseUrl}/property?page=1&limit=1`),
        fetch(`${baseUrl}/user/count`),
        fetch(`${baseUrl}/team`)
      ])

      if (propertiesRes.status === 'fulfilled' && propertiesRes.value.ok) {
        const propertiesData = await propertiesRes.value.json()
        statistics.totalProperties = propertiesData.total || 0
      }

      if (usersRes.status === 'fulfilled' && usersRes.value.ok) {
        const usersData = await usersRes.value.json()
        statistics.totalUsers = usersData.count || 0
      }

      if (teamRes.status === 'fulfilled' && teamRes.value.ok) {
        const teamData = await teamRes.value.json()
        statistics.totalTeamMembers = Array.isArray(teamData) ? teamData.length : 0
      }

      statistics.recentActivity = Math.floor(Math.random() * 50) + 10 // Placeholder
    } catch (error) {
      console.error('Error fetching admin data:', error)
    }
  }

  const seoData = {
    title: "Admin Dashboard - Roar Realty Dubai Property Management",
    description: "Administrative dashboard for managing Dubai real estate properties, users, and content on Roar Realty platform.",
    canonicalUrl: `${siteUrl}/admin`
  }

  return {
    props: {
      isAuthenticated,
      userRole,
      statistics,
      seoData
    }
  }
}

export default AdminPage;
