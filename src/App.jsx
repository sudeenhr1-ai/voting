import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { Moon, Sun, Home, BarChart3, Settings, LogOut } from 'lucide-react'
import Login from './components/Login'
import Voting from './components/Voting'
import Results from './components/Results'
import Admin from './components/Admin'
import LoadingSpinner from './components/LoadingSpinner'
import './App.css'

function AppContent() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? JSON.parse(saved) : false
  })
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('votingUsers')
    return saved ? JSON.parse(saved) : []
  })
  const [candidates, setCandidates] = useState(() => {
    const saved = localStorage.getItem('votingCandidates')
    return saved ? JSON.parse(saved) : [
      { name: 'Shreyas', votes: 0, emoji: '👨‍💻' },
      { name: 'Shrujan', votes: 0, emoji: '🎨' },
      { name: 'Nayaz', votes: 0, emoji: '🚀' },
    ]
  })
  const [votedUsers, setVotedUsers] = useState(() => {
    const saved = localStorage.getItem('votedUsers')
    return saved ? JSON.parse(saved) : []
  })
  const [isLoading, setIsLoading] = useState(true)
  const [authLoading, setAuthLoading] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    // Check for existing session on app load
    const checkSession = async () => {
      setIsLoading(true)
      // Simulate checking session
      await new Promise(resolve => setTimeout(resolve, 500))
      setIsLoading(false)
    }
    checkSession()
  }, [])

  useEffect(() => {
    localStorage.setItem('votingUsers', JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem('votingCandidates', JSON.stringify(candidates))
  }, [candidates])

  useEffect(() => {
    localStorage.setItem('votedUsers', JSON.stringify(votedUsers))
  }, [votedUsers])

  useEffect(() => {
    localStorage.setItem('theme', JSON.stringify(isDarkMode))
  }, [isDarkMode])

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  const handleLogin = async (email, password) => {
    setAuthLoading(true)
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const user = users.find(u => u.email === email && u.password === password)
    if (user) {
      setCurrentUser(user)
      navigate('/')
    } else {
      alert('Invalid credentials')
    }
    setAuthLoading(false)
  }

  const handleRegister = async (userData) => {
    setAuthLoading(true)
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const existingUser = users.find(u => u.email === userData.email)
    if (existingUser) {
      alert('User already exists')
      setAuthLoading(false)
      return
    }
    const newUser = { ...userData, id: Date.now() }
    setUsers([...users, newUser])
    setCurrentUser(newUser)
    navigate('/')
    setAuthLoading(false)
  }

  const handleVote = (candidateIndex) => {
    if (votedUsers.includes(currentUser.id)) {
      alert('You have already voted!')
      return
    }

    const updatedCandidates = [...candidates]
    updatedCandidates[candidateIndex].votes += 1
    setCandidates(updatedCandidates)
    setVotedUsers([...votedUsers, currentUser.id])
  }

  const handleReset = () => {
    setCandidates(candidates.map(c => ({ ...c, votes: 0 })))
    setVotedUsers([])
  }

  const handleUpdateCandidates = (newCandidates) => {
    setCandidates(newCandidates)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    navigate('/login')
  }

  const hasVoted = currentUser && votedUsers.includes(currentUser.id)

  if (isLoading) {
    return (
      <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
        <LoadingSpinner message="Initializing Election System..." />
      </div>
    )
  }

  if (!currentUser) {
    return (
      <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
        <div className="theme-toggle">
          <button onClick={toggleDarkMode}>
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
        <Login onLogin={handleLogin} onRegister={handleRegister} isLoading={authLoading} />
      </div>
    )
  }

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <nav className="navbar">
        <div className="nav-brand">
          <h2>Election System</h2>
        </div>
        <div className="nav-links">
          <button onClick={() => navigate('/')} className="nav-link">
            <Home size={20} />
            Vote
          </button>
          <button onClick={() => navigate('/results')} className="nav-link">
            <BarChart3 size={20} />
            Results
          </button>
          {currentUser.email === 'admin@admin.com' && (
            <button onClick={() => navigate('/admin')} className="nav-link">
              <Settings size={20} />
              Admin
            </button>
          )}
        </div>
        <div className="nav-actions">
          <button onClick={toggleDarkMode} className="theme-btn">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Voting
                candidates={candidates}
                onVote={handleVote}
                user={currentUser}
                hasVoted={hasVoted}
              />
            }
          />
          <Route
            path="/results"
            element={<Results candidates={candidates} onReset={handleReset} />}
          />
          {currentUser.email === 'admin@admin.com' && (
            <Route
              path="/admin"
              element={
                <Admin
                  candidates={candidates}
                  onUpdateCandidates={handleUpdateCandidates}
                />
              }
            />
          )}
          <Route path="/login" element={<Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
