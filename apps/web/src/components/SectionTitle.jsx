export default function SectionTitle({ kicker, title, accent, copy, light = false, index }) {
  return (
    <div className={`section-title${light ? ' section-title--light' : ''}`}>
      <div className="section-title__main">
        {index && <span className="section-title__index">{index}</span>}
        <div>
          {kicker && <p className="eyebrow"><span className="eyebrow__line" />{kicker}</p>}
          <h2>{title}{accent && <> <em>{accent}</em></>}</h2>
        </div>
      </div>
      {copy && <p className="section-title__copy">{copy}</p>}
    </div>
  );
}
