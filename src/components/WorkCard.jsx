function WorkCard({ title, category, image, desc, period, a = [] }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{category}</p>
      <p>{desc}</p>
      <p>{period}</p>

      <div className="work-links">
  {a.map((link, index) => (
    <a
      key={index}
      href={link.url}
      className="work-link"
      target="_blank"
      rel="noopener noreferrer"
    >
      {link.text}
    </a>
  ))}
</div>
    </div>
  );
}

export default WorkCard;
