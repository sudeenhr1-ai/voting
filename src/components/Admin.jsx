import { useState } from 'react'
import { Plus, Trash2, Edit, Save, X } from 'lucide-react'

const Admin = ({ candidates, onUpdateCandidates }) => {
  const [editingIndex, setEditingIndex] = useState(null)
  const [newCandidate, setNewCandidate] = useState({ name: '', emoji: '' })

  const addCandidate = () => {
    if (newCandidate.name.trim()) {
      onUpdateCandidates([...candidates, { ...newCandidate, votes: 0 }])
      setNewCandidate({ name: '', emoji: '' })
    }
  }

  const removeCandidate = (index) => {
    const updated = candidates.filter((_, i) => i !== index)
    onUpdateCandidates(updated)
  }

  const startEditing = (index) => {
    setEditingIndex(index)
  }

  const saveEdit = (index, updatedCandidate) => {
    const updated = [...candidates]
    updated[index] = { ...updated[index], ...updatedCandidate }
    onUpdateCandidates(updated)
    setEditingIndex(null)
  }

  const cancelEdit = () => {
    setEditingIndex(null)
  }

  return (
    <div className="admin-container">
      <h1>Admin Panel</h1>

      <div className="add-candidate">
        <h3>Add New Candidate</h3>
        <div className="add-form">
          <input
            type="text"
            placeholder="Candidate Name"
            value={newCandidate.name}
            onChange={(e) => setNewCandidate({ ...newCandidate, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Emoji"
            value={newCandidate.emoji}
            onChange={(e) => setNewCandidate({ ...newCandidate, emoji: e.target.value })}
          />
          <button onClick={addCandidate} className="add-btn">
            <Plus size={20} />
            Add
          </button>
        </div>
      </div>

      <div className="candidates-list">
        <h3>Manage Candidates</h3>
        {candidates.map((candidate, index) => (
          <div key={index} className="candidate-item">
            {editingIndex === index ? (
              <EditForm
                candidate={candidate}
                onSave={(updated) => saveEdit(index, updated)}
                onCancel={cancelEdit}
              />
            ) : (
              <>
                <div className="candidate-info">
                  <span className="emoji">{candidate.emoji}</span>
                  <span className="name">{candidate.name}</span>
                  <span className="votes">Votes: {candidate.votes}</span>
                </div>
                <div className="candidate-actions">
                  <button onClick={() => startEditing(index)} className="edit-btn">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => removeCandidate(index)} className="delete-btn">
                    <Trash2 size={16} />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

const EditForm = ({ candidate, onSave, onCancel }) => {
  const [edited, setEdited] = useState({ ...candidate })

  const handleSave = () => {
    onSave(edited)
  }

  return (
    <div className="edit-form">
      <input
        type="text"
        value={edited.name}
        onChange={(e) => setEdited({ ...edited, name: e.target.value })}
      />
      <input
        type="text"
        value={edited.emoji}
        onChange={(e) => setEdited({ ...edited, emoji: e.target.value })}
      />
      <button onClick={handleSave} className="save-btn">
        <Save size={16} />
      </button>
      <button onClick={onCancel} className="cancel-btn">
        <X size={16} />
      </button>
    </div>
  )
}

export default Admin