import React from 'react';
import { FooterOverlay, Newsletter } from '../../components';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi'
import './Footer.css';
import { images } from '../../constants';

const Footer = () => (
  <div className="app__footer section__padding">
    <FooterOverlay />
    <Newsletter />
    <div className="app__footer-links">
      <div className="app__footer-links_contact">
        <h1 className="app__footer-headtext">Contact Us</h1>
        <p className="p__opensans">
          Kokkari Estiatorio 200 Jason Street <br /> (At Front St.) San Francisco
        </p>
        <p className="p__opensans">
          Phone: +415 981 0983
          <p className="p__opensans">Fax: +415 981 0983</p>
        </p>
      </div>
      <div className="app__footer-links_logo">
        <img src={images.gericht} alt="footer_logo" />
        <p className="p__opensans">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam,
          excepturi facere qui quod earum deleniti!
        </p>
        <img
          src={images.spoon}
          alt="spoon"
          className="spoon__img"
          style={{ marginTop: 15 }}
        />
        <div className="app__footer-links_icons">
          <FiFacebook />
          <FiTwitter />
          <FiInstagram />
        </div>
      </div>
      <div className="app__footer-links_work">
        <h1 className="app__footer-headtext">Working Hours</h1>
        <p className="p__opensans">Monday- Friday</p>
        <p className="p__opensans">10:00 Am - 02:00 Am</p>
        <p className="p__opensans">Saturday - Sunday</p>
        <p className="p__opensans">10:00 Am - 03:00 Am</p>
      </div>
    </div>
    <div className="footer__copyright">
      <p className="p__opensans">2023 Ali Muhammad. All Right Reserved </p>
    </div>
  </div>
);

export default Footer;
