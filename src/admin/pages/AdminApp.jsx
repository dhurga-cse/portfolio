import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import AdminLogin from '../components/AdminLogin'
import AdminLayout from '../components/AdminLayout'
import Dashboard from './Dashboard'
import ProjectsAdmin from './ProjectsAdmin'
import SkillsAdmin from './SkillsAdmin'
import AchievementsAdmin from './AchievementsAdmin'
import CertificationsAdmin from './CertificationsAdmin'
import MessagesAdmin from './MessagesAdmin'

const pages = {
  dashboard:      <Dashboard />,
  projects:       <ProjectsAdmin />,
  skills:         <SkillsAdmin />,
  achievements:   <AchievementsAdmin />,
  certifications: <CertificationsAdmin />,
  messages:       <MessagesAdmin />,
}

export default function AdminApp() {
  const { isAdmin, loading } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!isAdmin) return <AdminLogin />

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {pages[activeTab] || <Dashboard />}
    </AdminLayout>
  )
}
