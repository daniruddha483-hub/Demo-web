import { Link } from 'react-router-dom'

export default function Card({ name, image, price, text }) {
  return (
    <article className="card">
      <div className="frame"><img src={image} alt={name} loading="lazy" /></div>
      <h3>{name}</h3>
      <p>{text}</p>
      <p className="price">{price ? `Starting at ${price}` : 'Price based on requirements'}</p>
      <Link to={`/contact?subject=${encodeURIComponent(name)}`}>Enquire Now</Link>
    </article>
  )
}
