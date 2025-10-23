import './Topbar.css';
import { useState, useEffect } from 'react';

const Topbar = () => {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`top-bar ${isHidden ? 'hidden' : ''}`}>
      <div className="marquee">
        <div className="marquee-content">
          <span>FREE SHIPPING ON ORDERS OVER ₱1,500 • 30-DAY RETURN POLICY • EXCLUSIVE ONLINE DEALS</span>
          <span>FREE SHIPPING ON ORDERS OVER ₱1,500 • 30-DAY RETURN POLICY • EXCLUSIVE ONLINE DEALS</span>
          <span>FREE SHIPPING ON ORDERS OVER ₱1,500 • 30-DAY RETURN POLICY • EXCLUSIVE ONLINE DEALS</span>
          <span>FREE SHIPPING ON ORDERS OVER ₱1,500 • 30-DAY RETURN POLICY • EXCLUSIVE ONLINE DEALS</span>
        </div>
      </div>
    </div>
  )
}

export default Topbar
