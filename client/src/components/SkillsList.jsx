export default function SkillsList({ title, skills, variant }) {
  return (
    <div className={`skills-list card variant-${variant}`}>
      <h3>{title}</h3>
      {skills?.length > 0 ? (
        <ul className="skill-tags">
          {skills.map((skill) => (
            <li key={skill} className="skill-tag">{skill}</li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">
          {variant === 'missing' ? 'No significant gaps detected.' : 'No matches found yet.'}
        </p>
      )}
    </div>
  );
}
