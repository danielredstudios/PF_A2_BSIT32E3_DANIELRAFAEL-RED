const marketingIcons = ['⚡', '🔗', '🔒', '📊', '🚀', '🎯'];

function MarketingColumn({
  heading = 'Heading',
  description = 'Some representative placeholder content.',
  buttonText = 'View details',
  buttonHref = '#',
  iconIndex = 0
}) {
  const icon = marketingIcons[iconIndex % marketingIcons.length];
  return (
    <div className="col-lg-4">
      <div className="marketing-card">
        <div className="marketing-icon-wrap">
          <span className="marketing-icon">{icon}</span>
        </div>
        <h2 className="marketing-heading">{heading}</h2>
        <p className="marketing-desc">{description}</p>
        <a className="btn btn-marketing" href={buttonHref}>
          {buttonText} <span className="btn-arrow">→</span>
        </a>
      </div>
    </div>
  );
}

export default MarketingColumn;
