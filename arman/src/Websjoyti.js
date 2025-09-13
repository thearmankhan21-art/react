import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from './Home';
import About from './About';
import Location from './Location';
import Galler from './Galler';
import Testimonial from './Testimonial';
import Contact from './Contact';
import './Contact.css';
import './Testimonial.css';
import './Webs.css';
import './Location.css';
import './form.css';
import './Gallery.css';
function Websjoyti() {
    return (
        <div>
            <Router>
                <nav>
                    <ul>
                        <li><Link to="/Home" title="home">Home Us</Link></li>
                        <li><Link to="/About" title="About">About US</Link></li>
                        <li><Link to="/Location" title="Location">Location</Link></li>
                        <li><Link to="/Galler" title="Galle">Galler</Link></li>
                        <li><Link to="/Testimonial" title="Testimonial">Testimonial</Link></li>
                        <li><Link to="/Contact" title="Contact">Contact</Link></li>
                    </ul>
                </nav>
                <Routes>
                    <Route path="/Home" element={<Home/>}/>
                    <Route path= "/About" element ={<About/>}/>
                    <Route path= "/Location" element={<Location/>}/>
                    <Route path= "/Galler" element={<Galler/>}/>
                    <Route path= "/Testimonial" element={<Testimonial/>}/>
                    <Route path= "/Contact" element={<Contact/>}/>
                </Routes>
            </Router>
        </div>

    )
}
export default Websjoyti;