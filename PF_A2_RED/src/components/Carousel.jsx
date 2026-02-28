const slideGradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
];

const slideEmojis = ['🚀', '⚡', '🌟'];

function Carousel({ slides = [], carouselId = 'myCarousel' }) {
  const defaultSlides = [
    {
      headline: 'Welcome to Our Platform',
      description: 'Experience next-generation technology built for modern teams. Streamline your workflow and unlock your full potential.',
      buttonText: 'Get Started →',
      buttonHref: '#',
      badge: 'New'
    },
    {
      headline: 'Seamless Integration',
      description: 'Connect with your favorite tools in minutes. Our platform works with everything you already love and use daily.',
      buttonText: 'Explore Features →',
      buttonHref: '#',
      badge: 'Popular'
    },
    {
      headline: 'Built for Scale',
      description: 'Trusted by thousands of companies worldwide. Start your journey to productivity and business excellence today.',
      buttonText: 'See Case Studies →',
      buttonHref: '#',
      badge: 'Trusted'
    }
  ];

  const carouselSlides = slides.length > 0 ? slides : defaultSlides;

  return (
    <div id={carouselId} className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-indicators">
        {carouselSlides.map((_, index) => (
          <button
            key={index}
            type="button"
            data-bs-target={`#${carouselId}`}
            data-bs-slide-to={index}
            className={index === 0 ? 'active' : ''}
            aria-current={index === 0 ? 'true' : undefined}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>
      <div className="carousel-inner">
        {carouselSlides.map((slide, index) => (
          <div
            key={index}
            className={`carousel-item ${index === 0 ? 'active' : ''}`}
            style={{ background: slideGradients[index % slideGradients.length] }}
          >
            <div className="carousel-bg-pattern"></div>
            <div className="container h-100">
              <div className="carousel-caption text-start d-flex flex-column justify-content-center h-100">
                {slide.badge && (
                  <span className="carousel-badge">{slide.badge}</span>
                )}
                <div className="carousel-emoji">{slideEmojis[index % slideEmojis.length]}</div>
                <h1 className="carousel-headline">{slide.headline}</h1>
                <p className="carousel-desc">{slide.description}</p>
                <div className="carousel-actions">
                  <a className="btn btn-carousel-primary" href={slide.buttonHref}>
                    {slide.buttonText}
                  </a>
                  <a className="btn btn-carousel-ghost" href="#">
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target={`#${carouselId}`}
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target={`#${carouselId}`}
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}

export default Carousel;
