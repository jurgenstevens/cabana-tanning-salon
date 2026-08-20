import { SocialIcon } from 'react-social-icons';
import "./Info.css";

export default function Info() {
  return (
    <footer id="info" className="info">
      <div className="info-inner">
        <div className="info-col">
          <h2>Contact</h2>
          <p><a href="tel:+13128426243">(312) 842-6243</a></p>
          <div className="social-icons">
            <SocialIcon url="https://www.facebook.com/" target="_blank" style={{ height: 34, width: 34, marginRight: '0.5rem' }} />
            <SocialIcon url="https://www.instagram.com/" target="_blank" style={{ height: 34, width: 34 }} />
          </div>
        </div>
        <div className="info-col">
          <h2>Visit</h2>
          <address>2828 S Wallace St<br />Chicago, IL 60616</address>
        </div>
        <div className="info-col">
          <h2>Rating</h2>
          <p>4.9 out of 5 &#8226; 49 Google reviews</p>
        </div>
      </div>
      <p className="credit">Mockup by Jurgen Stevens</p>
    </footer>
  );
}
