export default function Split({ image, alt, tone = '', flip, children }) {
  return (
    <section className={`split ${tone} ${flip ? 'flip' : ''}`}>
      <div>{children}</div>
      <img src={image} alt={alt} />
    </section>
  )
}
