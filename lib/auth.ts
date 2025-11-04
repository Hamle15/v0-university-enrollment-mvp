export type UserRole = "applicant" | "admissions" | "coordinator"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
}

export interface Application {
  id: string
  applicantId: string
  applicantName: string
  email: string
  phone: string
  dateOfBirth: string
  nationality: string
  status: ApplicationStatus
  submissionDate: string
  documents: Document[]
  rejectionReason?: string
  interviewDate?: string
  interviewTime?: string
}

export type ApplicationStatus =
  | "pending-review"
  | "needs-correction"
  | "approved-by-admissions"
  | "sent-to-coordinator"
  | "interview-scheduled"
  | "rejected"
  | "accepted"

export interface Document {
  id: string
  name: string
  type: string
  status: "pending" | "approved" | "rejected"
  rejectionReason?: string
}

export interface SurveyResponse {
  id: string
  applicantId: string
  applicantName: string
  submissionDate: string
  responses: {
    overallSatisfaction: number
    applicationProcess: number
    websiteUsability: number
    communicationClarity: number
    documentUpload: number
    timeToComplete: number
    wouldRecommend: number
    additionalComments: string
  }
}

let currentUser: User | null = null
const applications: Application[] = [
  {
    id: "1",
    applicantId: "1",
    applicantName: "John Doe",
    email: "student@example.com",
    phone: "+1-555-0123",
    dateOfBirth: "2000-05-15",
    nationality: "United States",
    status: "pending-review",
    submissionDate: "2024-01-15T10:30:00Z",
    documents: [
      {
        id: "1",
        name: "Passport Copy",
        type: "identification",
        status: "pending",
      },
      {
        id: "2",
        name: "High School Transcript",
        type: "academic",
        status: "pending",
      },
    ],
  },
  {
    id: "2",
    applicantId: "4",
    applicantName: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+1-555-0124",
    dateOfBirth: "1999-08-22",
    nationality: "Canada",
    status: "approved-by-admissions",
    submissionDate: "2024-01-10T14:20:00Z",
    documents: [
      {
        id: "3",
        name: "Driver License",
        type: "identification",
        status: "approved",
      },
      {
        id: "4",
        name: "University Transcript",
        type: "academic",
        status: "approved",
      },
    ],
  },
  {
    id: "3",
    applicantId: "5",
    applicantName: "Alex Chen",
    email: "alex.chen@email.com",
    phone: "+1-555-0125",
    dateOfBirth: "2001-03-10",
    nationality: "Singapore",
    status: "interview-scheduled",
    submissionDate: "2024-01-08T09:15:00Z",
    interviewDate: "2024-02-15",
    interviewTime: "14:00",
    documents: [
      {
        id: "5",
        name: "National ID",
        type: "identification",
        status: "approved",
      },
      {
        id: "6",
        name: "Diploma Certificate",
        type: "academic",
        status: "approved",
      },
    ],
  },
  {
    id: "4",
    applicantId: "6",
    applicantName: "Maria Garcia",
    email: "maria.garcia@email.com",
    phone: "+1-555-0126",
    dateOfBirth: "2000-11-30",
    nationality: "Mexico",
    status: "needs-correction",
    submissionDate: "2024-01-12T16:45:00Z",
    rejectionReason: "Birth certificate needs to be re-uploaded with better quality",
    documents: [
      {
        id: "7",
        name: "Birth Certificate",
        type: "identification",
        status: "rejected",
        rejectionReason: "Document is not clear, please upload a higher quality scan",
      },
      {
        id: "8",
        name: "Academic Records",
        type: "academic",
        status: "pending",
      },
    ],
  },
]

const users: User[] = [
  {
    id: "1",
    email: "student@example.com",
    name: "John Doe",
    role: "applicant",
  },
  {
    id: "2",
    email: "admissions@university.edu",
    name: "Sarah Johnson",
    role: "admissions",
  },
  {
    id: "3",
    email: "coordinator@university.edu",
    name: "Dr. Michael Smith",
    role: "coordinator",
  },
  {
    id: "4",
    email: "jane.smith@email.com",
    name: "Jane Smith",
    role: "applicant",
  },
  {
    id: "5",
    email: "alex.chen@email.com",
    name: "Alex Chen",
    role: "applicant",
  },
  {
    id: "6",
    email: "maria.garcia@email.com",
    name: "Maria Garcia",
    role: "applicant",
  },
]

const surveyResponses: SurveyResponse[] = [
  {
    id: "1",
    applicantId: "1",
    applicantName: "John Doe",
    submissionDate: "2024-01-16T15:30:00Z",
    responses: {
      overallSatisfaction: 4,
      applicationProcess: 4,
      websiteUsability: 5,
      communicationClarity: 3,
      documentUpload: 4,
      timeToComplete: 3,
      wouldRecommend: 4,
      additionalComments:
        "The process was mostly smooth, but I would appreciate clearer instructions for document requirements.",
    },
  },
  {
    id: "2",
    applicantId: "4",
    applicantName: "Jane Smith",
    submissionDate: "2024-01-11T10:15:00Z",
    responses: {
      overallSatisfaction: 5,
      applicationProcess: 5,
      websiteUsability: 5,
      communicationClarity: 5,
      documentUpload: 4,
      timeToComplete: 4,
      wouldRecommend: 5,
      additionalComments: "Excellent experience! The interface was intuitive and the status updates were very helpful.",
    },
  },
  {
    id: "3",
    applicantId: "5",
    applicantName: "Alex Chen",
    submissionDate: "2024-01-09T14:45:00Z",
    responses: {
      overallSatisfaction: 3,
      applicationProcess: 3,
      websiteUsability: 4,
      communicationClarity: 2,
      documentUpload: 3,
      timeToComplete: 2,
      wouldRecommend: 3,
      additionalComments:
        "The process took longer than expected and some communication could be clearer about next steps.",
    },
  },
]

export const auth = {
  getCurrentUser: () => currentUser,

  login: async (email: string, password: string): Promise<User | null> => {
    // Mock authentication - in real app, this would validate against backend
    const user = users.find((u) => u.email === email)
    if (user) {
      currentUser = user
      localStorage.setItem("currentUser", JSON.stringify(user))
      return user
    }
    return null
  },

  logout: () => {
    currentUser = null
    localStorage.removeItem("currentUser")
  },

  register: async (userData: Omit<User, "id">): Promise<User> => {
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
    }
    users.push(newUser)
    currentUser = newUser
    localStorage.setItem("currentUser", JSON.stringify(newUser))
    return newUser
  },

  initializeAuth: () => {
    const stored = localStorage.getItem("currentUser")
    if (stored) {
      currentUser = JSON.parse(stored)
    }
  },
}

export const applicationService = {
  getApplications: () => applications,

  getApplicationsByStatus: (status: ApplicationStatus) => applications.filter((app) => app.status === status),

  getApplicationById: (id: string) => applications.find((app) => app.id === id),

  createApplication: (applicationData: Omit<Application, "id" | "submissionDate" | "status">) => {
    const newApplication: Application = {
      ...applicationData,
      id: Date.now().toString(),
      submissionDate: new Date().toISOString(),
      status: "pending-review",
    }
    applications.push(newApplication)
    return newApplication
  },

  updateApplicationStatus: (id: string, status: ApplicationStatus, additionalData?: any) => {
    const app = applications.find((a) => a.id === id)
    if (app) {
      app.status = status
      if (additionalData) {
        Object.assign(app, additionalData)
      }
    }
    return app
  },

  getUserApplications: (userId: string) => applications.filter((app) => app.applicantId === userId),
}

export const surveyService = {
  getSurveyResponses: () => surveyResponses,

  getSurveyResponseById: (id: string) => surveyResponses.find((survey) => survey.id === id),

  getUserSurveyResponse: (userId: string) => surveyResponses.find((survey) => survey.applicantId === userId),

  createSurveyResponse: (surveyData: Omit<SurveyResponse, "id" | "submissionDate">) => {
    const newSurvey: SurveyResponse = {
      ...surveyData,
      id: Date.now().toString(),
      submissionDate: new Date().toISOString(),
    }
    surveyResponses.push(newSurvey)
    return newSurvey
  },

  getSurveyStats: () => {
    const total = surveyResponses.length
    if (total === 0) return { total: 0, averageRating: 0, recommendationRate: 0 }

    const averageRating = surveyResponses.reduce((sum, survey) => sum + survey.responses.overallSatisfaction, 0) / total
    const recommendationRate =
      (surveyResponses.filter((survey) => survey.responses.wouldRecommend >= 4).length / total) * 100

    return {
      total,
      averageRating: Math.round(averageRating * 10) / 10,
      recommendationRate: Math.round(recommendationRate),
    }
  },
}
