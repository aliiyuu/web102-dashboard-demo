function Card({ title, date, location, category, description, spots }) {
  return (
    <article className="card">
      <span className="card-category">{category}</span>
      <h3 className="card-title">{title}</h3>
      <p className="card-date">{date}</p>
      <p className="card-location">{location}</p>
      <p className="card-description">{description}</p>
      <div className="card-footer">
        <span className="card-spots">{spots} spots left</span>
        <button type="button" className="card-button">
          RSVP
        </button>
      </div>
    </article>
  )
}

export default Card
