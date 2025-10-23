import './Home.css'
import { useState, useRef, useEffect } from 'react'

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState(0);
  const [currentTranslate, setCurrentTranslate] = useState(0);
  const [prevTranslate, setPrevTranslate] = useState(0);
  const [modelIndex, setModelIndex] = useState(0);
  const sliderRef = useRef(null);

  const handleShopClick = () => {
    window.location.href = '#shop';
  };

  const products = [
    {
      id: 1,
      name: "FOLK INDEX MEN'S LEATHER JACKET",
      price: "₱4,990.00",
      image: "/asset/tape.png"
    },
    {
      id: 2,
      name: "FOLK INDEX WOMEN'S LEATHER JACKET",
      price: "₱4,990.00",
      image: "/asset/slap.png"
    },
    {
      id: 3,
      name: "FOLK INDEX CROPPED LEATHER JACKET 02",
      price: "₱4,990.00",
      image: "/asset/tape.png"
    },
    {
      id: 4,
      name: "FOLK INDEX CROPPED LEATHER JACKET 01",
      price: "₱4,990.00",
      image: "/asset/slap.png"
    },
    {
      id: 5,
      name: "FOLK INDEX BOMBER JACKET",
      price: "₱4,990.00",
      image: "/asset/product1.png"
    },
    {
      id: 6,
      name: "FOLK INDEX DENIM JACKET",
      price: "₱4,990.00",
      image: "/asset/product2.png"
    },
    {
      id: 7,
      name: "FOLK INDEX VARSITY JACKET",
      price: "₱4,990.00",
      image: "/asset/product3.png"
    },
    {
      id: 8,
      name: "FOLK INDEX WINDBREAKER",
      price: "₱4,990.00",
      image: "/asset/product4.png"
    }
  ];

  const modelImages = [
    {
      id: 1,
      image: "/asset/model.png",
      alt: "Model wearing Hiraya Collection - Slap Design"
    },
    {
      id: 2,
      image: "/asset/tape.png",
      alt: "Model wearing Hiraya Collection - Tape Design"
    },
    {
      id: 3,
      image: "/asset/slap.png",
      alt: "Model wearing Hiraya Collection - Slap Design"
    },
    {
      id: 4,
      image: "/asset/tape.png",
      alt: "Model wearing Hiraya Collection - Tape Design"
    }
  ];

  const features = [
    {
      id: 1,
      logo: "/asset/mega.svg",
      description: "“Your products are so worth it.“"
    },
    {
      id: 2,
      logo: "/asset/APH_LOGO_black.svg",
      description: "“I try to develop a culture wherein we pull each other up instead of down, and in our community with our customers as well“"
    },
    {
      id: 3,
      logo: "/asset/candy.png",
      description: "“To spearhead my own growing business makes me feel like a proud mother who sees her baby grow, blossom, and make an impact on the community“"
    },
    
  ];

  const itemsPerPage = 4;
  const maxIndex = Math.ceil(products.length / itemsPerPage) - 1;

  // Auto-slide for model images
  useEffect(() => {
    const interval = setInterval(() => {
      setModelIndex((prevIndex) => 
        prevIndex === modelImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [modelImages.length]);

  const handleNext = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartPos(e.type.includes('mouse') ? e.pageX : e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const currentPosition = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
    const diff = currentPosition - startPos;
    setCurrentTranslate(prevTranslate + diff);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    const movedBy = currentTranslate - prevTranslate;

    if (movedBy < -100 && currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }

    if (movedBy > 100 && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }

    setPrevTranslate(currentIndex * -100);
    setCurrentTranslate(currentIndex * -100);
  };

  return (
    <div className="home">
      <main className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h2 className="large-text">
              <span className="solid-text">hiraya</span>
              {' '}
              <span className="outline-text">pilipina</span>
            </h2>
          </div>
          
          <div className="hero-image-container">
            <img 
              src="/asset/nobg1.png" 
              alt="Fashion Model" 
              className="hero-model-image-large"
              onError={(e) => {
                console.log('Image failed to load:', e.target.src);
                e.target.src = 'https://via.placeholder.com/400x500?text=Image+Not+Found';
              }}
            />
          </div>

          <p className="description">
            Experience the perfect blend of Filipino heritage and modern streetwear. 
            Each piece tells a story of culture, comfort, and contemporary style.
          </p>

          <button className="cta-button" onClick={handleShopClick}>
            SHOP NOW
          </button>

          <div className="side-element">
            <div className="circular-text">
              <div className="circle-badge">
                <span className="circle-text">GIVE NEXT LEVEL COMFORT</span>
                <button className="arrow" onClick={handleShopClick}>
                  →
                </button>
              </div>
            </div>
            <div className="side-image">
              <img 
                src="/asset/NOBGG.png" 
                alt="Side Model" 
                className="side-model-image"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Product Showcase Section */}
      <section className="product-showcase">
        <div className="product-carousel">
          <button 
            className="carousel-nav prev" 
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            ←
          </button>
          
          <div className="product-slider-container">
            <div 
              className="product-grid"
              ref={sliderRef}
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
                transition: isDragging ? 'none' : 'transform 0.5s ease-in-out'
              }}
              onMouseDown={handleTouchStart}
              onMouseMove={handleTouchMove}
              onMouseUp={handleTouchEnd}
              onMouseLeave={() => isDragging && handleTouchEnd()}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image-wrapper">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-image"
                      draggable="false"
                    />
                  </div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">{product.price}</p>
                </div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="carousel-progress">
              <div className="progress-bar-container">
                {[...Array(maxIndex + 1)].map((_, index) => (
                  <div
                    key={index}
                    className={`progress-segment ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          <button 
            className="carousel-nav next" 
            onClick={handleNext}
            disabled={currentIndex === maxIndex}
          >
            →
          </button>
        </div>
      </section>

      {/* Model Slideshow Section */}
      <section className="model-slideshow">
        <div className="slideshow-container">
          {modelImages.map((model, index) => (
            <div
              key={model.id}
              className={`slide ${index === modelIndex ? 'active' : ''} ${
                index === (modelIndex - 1 + modelImages.length) % modelImages.length ? 'prev' : ''
              }`}
            >
              <img 
                src={model.image} 
                alt={model.alt}
                className="model-slide-image"
              />
            </div>
          ))}
          
          {/* Slide Indicators */}
          <div className="slide-indicators">
            {modelImages.map((_, index) => (
              <div
                key={index}
                className={`indicator ${index === modelIndex ? 'active' : ''}`}
                onClick={() => setModelIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Scrolling Text Banner */}
      <section className="scrolling-banner">
        <div className="scrolling-text" aria-hidden="true">
          <span>EMPOWER WOMEN TO EXPRESS THEIR TRUEST SELVES</span>
          <span>EMPOWER WOMEN TO EXPRESS THEIR TRUEST SELVES</span>
          <span>EMPOWER WOMEN TO EXPRESS THEIR TRUEST SELVES</span>
          <span>EMPOWER WOMEN TO EXPRESS THEIR TRUEST SELVES</span>
          <span>EMPOWER WOMEN TO EXPRESS THEIR TRUEST SELVES</span>
        </div>
      </section>

      {/* Full Width Image Section */}
      <section className="full-width-image">
        <img 
          src="/asset/girlss.png" 
          alt="Hiraya Collection Banner"
          className="banner-image"
        />
      </section>

      {/* Product Features Section */}
      <section className="product-features">
        <div className="features-container">
          {features.map((feature) => (
            <div key={feature.id} className="feature-item">
              <img 
                src={feature.logo} 
                alt={`Feature ${feature.id}`}
                className="feature-logo"
              />
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home