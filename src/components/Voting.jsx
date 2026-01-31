import { useState } from 'react'
import { CheckCircle, Users, Trophy } from 'lucide-react'

const Voting = ({ candidates, onVote, user, hasVoted }) => {
  const [voted, setVoted] = useState(false)
  const [lastVoted, setLastVoted] = useState('')

  const handleVote = (index) => {
    if (hasVoted) return
    onVote(index)
    setVoted(true)
    setLastVoted(candidates[index].name)
    setTimeout(() => setVoted(false), 3000)
  }

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0)

  return (
    <div className="voting-container">
      <div className="voting-header">
        <h1><Users size={32} /> Election Voting</h1>
        <div className="user-info">
          <span>Welcome, {user.name}</span>
          {hasVoted && <CheckCircle color="green" size={20} />}
        </div>
      </div>

      {voted && (
        <div className="vote-notification success">
          <CheckCircle size={24} />
          <p>Thank you for voting for {lastVoted}!</p>
        </div>
      )}

      {hasVoted && (
        <div className="vote-notification info">
          <Trophy size={24} />
          <p>You have already cast your vote. Check the results below!</p>
        </div>
      )}

      <div className="candidates-grid">
        {candidates.map((candidate, index) => {
          const percentage = totalVotes > 0 ? (candidate.votes / totalVotes * 100).toFixed(1) : 0
          return (
            <div key={index} className="candidate-card">
              <div className="candidate-avatar">
                <span className="emoji">{candidate.emoji}</span>
              </div>
              <h3>{candidate.name}</h3>
              <div className="candidate-stats">
                <div className="stat">
                  <span className="stat-label">Votes:</span>
                  <span className="stat-value">{candidate.votes}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Percentage:</span>
                  <span className="stat-value">{percentage}%</span>
                </div>
              </div>
              <div className="progress-container">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
              <button
                className={`vote-btn ${hasVoted ? 'disabled' : ''}`}
                onClick={() => handleVote(index)}
                disabled={hasVoted}
              >
                {hasVoted ? 'Already Voted' : 'Vote'}
              </button>
            </div>
          )
        })}
      </div>

      <div className="voting-summary">
        <h2>Total Votes Cast: {totalVotes}</h2>
      </div>
    </div>
  )
}

export default Voting