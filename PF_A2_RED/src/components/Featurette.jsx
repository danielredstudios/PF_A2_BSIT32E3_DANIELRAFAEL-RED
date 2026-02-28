const featuretteIcons = ['🚀', '📈', '💡', '⚙️', '🎨', '🔐'];
const featuretteColors = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
];

function Featurette({
  heading,
  subheading,
  description,
  imagePosition = 'right',
  iconIndex = 0
}) {
  const isImageRight = imagePosition === 'right';
  const icon = featuretteIcons[iconIndex % featuretteIcons.length];
  const gradient = featuretteColors[iconIndex % featuretteColors.length];

  return (
    <>
      <hr className="featurette-divider" />
      <div className="row featurette align-items-center">
        <div className={`col-md-7 ${!isImageRight ? 'order-md-2' : ''}`}>
          <span className="featurette-label">{subheading}</span>
          <h2 className="featurette-heading">{heading}</h2>
          <p className="lead">{description}</p>
          <a href="#" className="btn btn-featurette">Learn more →</a>
        </div>
        <div className={`col-md-5 ${!isImageRight ? 'order-md-1' : ''}`}>
          <div className="featurette-visual" style={{ background: gradient }}>
            <span className="featurette-visual-icon">{icon}</span>
            <div className="featurette-visual-dots">
              {[...Array(6)].map((_, i) => <span key={i} className="dot"></span>)}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Featurette;
