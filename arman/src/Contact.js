
function Contact() {
    return (
        <div>
            <div className="header">
                <h1><b>Contact Us</b></h1>
                <h4>Corporate Training Excellence  Elevate Your Team's Performance with India's Leading<br></br> Corporate Training Programs. Get in touch with our experts today!</h4>
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6">
                        <div id="menu">
                            <h1>Send us a message</h1>
                            <form>
                                <label className="form label">First name*</label>
                                <input type="text" placeholder="Enter your first name" className="form-control"></input>
                                <label className="form label">Last name*</label>
                                <input type="text" placeholder="Enter your last name" className="form-control"></input>
                                <label className="fomr label">Email Address*</label>
                                <input type="Email" placeholder="Enter your email" className="form-control"></input>
                                <label className="form label">Phone  Number*</label>
                                <input type="text" placeholder="Enter your mobile number" className="form-control"></input>
                                <label className="form label">Company/Organization</label>
                                <input type="text" placeholder="Enter your Company Name" className="form-control"></input>
                                <label className="form label">Job Title</label>
                                <input type="text" placeholder="Ente your job title" className="form-control"></input>
                                <label className="form label">Training Program Interest*</label>
                                <select className="form-control">
                                    <option>Advanced Excel Mastery</option>
                                    <option>Power BI Professional</option>
                                    <option>MIS Reporting Excellence</option>
                                    <option> Bussiness Intelligence Suite</option>
                                    <option>Corporate Analytics Program</option>
                                </select><br></br>
                                <label className="form label">Preferred Training Mode</label>
                                <select className="form-control">
                                    <option>Select Training Mode</option>
                                    <option>Online</option>
                                    <option>Offline</option>
                                </select><br></br>
                                <label className="form label">Number of Participants</label>
                                <select className="form-control">
                                    <option>Select Number</option>
                                    <option>Individual(1)</option>
                                    <option>Small Group(2-5)</option>
                                    <option>Medium Group(6-15)</option>
                                    <option>Large Group(16+)</option>
                                </select><br></br>
                                <label className="form label">message</label>
                                <textarea name="" id="" placeholder="Enter your message" className="form-control"></textarea>
                                <input type="checkbox"></input><p>Subscribe to our newsletter for training updates and industry insights.</p><br></br>

                                <button id="btn">Send Message</button>
                            </form>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div id="main">
                            <h3>Get in Touch</h3>
                            <div id="aa">
                                <h6>Phone</h6>
                                <h6>+91 8802000175</h6>
                                <p>Mon-Fri: 9:00 AM - 6:00 PM</p>
                            </div>
                            <div id="bb">
                                <h6>Email</h6>
                                <h6>info@webjyoti.com</h6>
                                <p>Response within 24 hours</p>
                            </div>
                            <div id="cc">
                                <h6>Address</h6>
                                <p> M 24 Old DLF Colony<br></br>
                                    Sector 14, Gurugram<br></br>
                                    Haryana, India</p>
                            </div>
                            <div id="dd">
                                <h6>Business Hours</h6>
                                <p>Monday - Friday: 9:00 AM - 6:00 PM<br></br>
                                    Saturday: 10:00 AM - 4:00 PM<br></br>
                                    Sunday: Closed</p>
                            </div><br></br><br></br>
                            <h4>Find map</h4><br></br>
                            <img src="googleMapsTricksHero.jpg" className="img-fluid"></img>
                        </div>
                    </div>
                </div>
            </div><br></br><br></br>
            <div id="fott">
                <h1>Other Ways to Reach Us</h1>
                <div className="row">
                    <div className="col-lg-4">
                        <h4>Call Us</h4>
                        <p>Speak directly with our<br></br>
                            training consultants</p>
                        +91 8802000175<br></br>
                        mon-fri:9:00 AM - 6:00 PM
                    </div>
                    <div className="col-lg-4">
                        <h4>Email Us</h4>
                        <p>Send us your detailed<br></br>
                            requirements</p>
                        info@webjyoti.com<br></br>
                        Response within 24 hours
                    </div>
                    <div className="col-lg-4">
                        <h4>Live Chat</h4>
                        <p>Get instant answers to<br></br>
                            your questions</p>
                        <button>Start Chat</button>
                    </div>
                </div>
            </div>

        </div>
    )
};
export default Contact;