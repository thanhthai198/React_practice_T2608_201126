import { useState } from "react";
import subjects from "@fpt/shared/data/subjects.json";
import SubjectItem from "./SubjectItem.jsx";

function SubjectList() {
  const [selectedId, setSelectedId] = useState(subjects[0].id);
  const selected = subjects.find((s) => s.id === selectedId);

  return (
    <section className="section container">
      <h2 className="section-title">What is the course program?</h2>
      <div className="subject-row">
        {subjects.map((subject) => (
          <SubjectItem
            key={subject.id}
            subject={subject}
            active={subject.id === selectedId}
            onSelect={setSelectedId}
          />
        ))}
      </div>
      <p className="subject-desc">{selected.description}</p>
    </section>
  );
}

export default SubjectList;
