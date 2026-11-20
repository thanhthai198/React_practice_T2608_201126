function SubjectItem({ subject, active, onSelect }) {
  return (
    <button
      className={`subject-item ${active ? 'active' : ''}`}
      onClick={() => onSelect(subject.id)}
      title={subject.subject}
    >
      <span className="subject-logo">
        <img src={subject.image} alt={subject.subject} />
      </span>
      <span className="subject-name">{subject.subject}</span>
    </button>
  )
}

export default SubjectItem
