import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellendus voluptatem culpa quidem eaque provident at, qui aspernatur repellat explicabo perspiciatis enim delectus unde! Sequi alias mollitia est harum facere nobis?</p>
            <dic className="footer-social-icon">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
                </dic>           
            </div>
            <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+880-1580873872</li>
                    <li>conatact@tomato.com</li>
                </ul>

            </div>
        </div>
            <hr/>
         <p className="footer-copyright">
            Copyright 2025 © Tomato.com -All Right Reserve.
         </p>

    </div>
  )
}

export default Footer