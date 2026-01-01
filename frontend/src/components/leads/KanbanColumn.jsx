import LeadCard from './LeadCard'

const KanbanColumn = ({ status, leads, onEdit, onDelete }) => {
  const getColumnColor = (status) => {
    switch (status) {
      case 'New':
        return 'primary'
      case 'Contacted':
        return 'info'
      case 'Qualified':
        return 'warning'
      case 'Won':
        return 'success'
      case 'Lost':
        return 'danger'
      default:
        return 'secondary'
    }
  }

  return (
    <div className="col">
      <div className={`card border-${getColumnColor(status)}`}>
        <div className={`card-header bg-${getColumnColor(status)} text-white`}>
          <h5 className="mb-0">
            {status} <span className="badge bg-light text-dark">{leads.length}</span>
          </h5>
        </div>
        <div className="card-body" style={{ minHeight: '500px', maxHeight: '70vh', overflowY: 'auto' }}>
          {leads.length === 0 ? (
            <p className="text-muted text-center mt-4">No leads</p>
          ) : (
            leads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default KanbanColumn