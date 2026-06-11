const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const getToken = () => localStorage.getItem('admin_token')

const headers = (auth = false) => ({
  'Content-Type': 'application/json',
  ...(auth && getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
})

const req = async (method, path, body, auth = false) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: headers(auth),
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'API Error')
  return data
}

// Auth
export const loginAdmin = (body) => req('POST', '/auth/login', body)
export const verifyAdmin = () => req('GET', '/auth/verify', null, true)

// Projects
export const fetchProjects = (params = '') => req('GET', `/projects${params}`)
export const createProject = (body) => req('POST', '/projects', body, true)
export const updateProject = (id, body) => req('PUT', `/projects/${id}`, body, true)
export const deleteProject = (id) => req('DELETE', `/projects/${id}`, null, true)

// Skills
export const fetchSkills = () => req('GET', '/skills')
export const createSkill = (body) => req('POST', '/skills', body, true)
export const updateSkill = (id, body) => req('PUT', `/skills/${id}`, body, true)
export const deleteSkill = (id) => req('DELETE', `/skills/${id}`, null, true)

// Achievements
export const fetchAchievements = () => req('GET', '/achievements')
export const createAchievement = (body) => req('POST', '/achievements', body, true)
export const updateAchievement = (id, body) => req('PUT', `/achievements/${id}`, body, true)
export const deleteAchievement = (id) => req('DELETE', `/achievements/${id}`, null, true)

// Certifications
export const fetchCertifications = () => req('GET', '/certifications')
export const createCertification = (body) => req('POST', '/certifications', body, true)
export const updateCertification = (id, body) => req('PUT', `/certifications/${id}`, body, true)
export const deleteCertification = (id) => req('DELETE', `/certifications/${id}`, null, true)

// Contact
export const sendContact = (body) => req('POST', '/contact', body)
export const fetchMessages = () => req('GET', '/contact', null, true)
export const markMessageRead = (id) => req('PUT', `/contact/${id}/read`, null, true)
export const deleteMessage = (id) => req('DELETE', `/contact/${id}`, null, true)

// Analytics
export const trackVisit = () => req('POST', '/analytics/track')
export const fetchAnalytics = () => req('GET', '/analytics', null, true)
