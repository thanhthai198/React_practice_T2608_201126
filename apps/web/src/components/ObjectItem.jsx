function ObjectItem({ object }) {
  return (
    <div className="object-card">
      <img src={object.image} alt={object.title} />
      <div className="object-body">
        <h3>{object.title}</h3>
        <p>{object.description}</p>
      </div>
    </div>
  )
}

export default ObjectItem
