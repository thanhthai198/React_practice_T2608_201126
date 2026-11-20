import objects from '@fpt/shared/data/objects.json'
import ObjectItem from './ObjectItem.jsx'

function ObjectList() {
  return (
    <section className="section container">
      <h2 className="section-title">Should who learn programing in FPT Aptech?</h2>
      <div className="object-grid">
        {objects.map((object) => (
          <ObjectItem key={object.id} object={object} />
        ))}
      </div>
    </section>
  )
}

export default ObjectList
