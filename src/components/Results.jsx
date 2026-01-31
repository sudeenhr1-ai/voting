import { useState } from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Download, BarChart3, PieChart } from 'lucide-react'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const Results = ({ candidates, onReset }) => {
  const [chartType, setChartType] = useState('bar')

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0)

  const data = {
    labels: candidates.map(c => c.name),
    datasets: [
      {
        label: 'Votes',
        data: candidates.map(c => c.votes),
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 205, 86, 0.6)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 205, 86, 1)',
        ],
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Election Results',
      },
    },
  }

  const exportResults = () => {
    const results = {
      totalVotes,
      candidates: candidates.map(c => ({
        name: c.name,
        votes: c.votes,
        percentage: totalVotes > 0 ? (c.votes / totalVotes * 100).toFixed(1) : 0
      })),
      exportDate: new Date().toISOString()
    }

    const dataStr = JSON.stringify(results, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)

    const exportFileDefaultName = 'election_results.json'

    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const winner = candidates.reduce((prev, current) => (prev.votes > current.votes) ? prev : current)

  return (
    <div className="results-container">
      <div className="results-header">
        <h1><BarChart3 size={32} /> Election Results</h1>
        <button onClick={exportResults} className="export-btn">
          <Download size={20} />
          Export Results
        </button>
      </div>

      <div className="winner-announcement">
        <h2>🏆 Winner: {winner.name}</h2>
        <p>With {winner.votes} votes ({totalVotes > 0 ? (winner.votes / totalVotes * 100).toFixed(1) : 0}%)</p>
      </div>

      <div className="chart-container">
        <div className="chart-controls">
          <button
            className={`chart-toggle ${chartType === 'bar' ? 'active' : ''}`}
            onClick={() => setChartType('bar')}
          >
            <BarChart3 size={20} />
            Bar Chart
          </button>
        </div>
        <div className="chart-wrapper">
          <Bar data={data} options={options} />
        </div>
      </div>

      <div className="results-table">
        <h3>Detailed Results</h3>
        <table>
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Votes</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate, index) => (
              <tr key={index}>
                <td>{candidate.emoji} {candidate.name}</td>
                <td>{candidate.votes}</td>
                <td>{totalVotes > 0 ? (candidate.votes / totalVotes * 100).toFixed(1) : 0}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="results-actions">
        <button onClick={onReset} className="reset-btn">
          Reset Election
        </button>
      </div>
    </div>
  )
}

export default Results