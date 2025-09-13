import About from './About';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Services from './Services';
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Seedtoplant() {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);
    return (
        <div>
            <div className="container">
                <h1>WHAT WE DO?</h1>
                <div className="row">
                    <div className="col-lg-6" data-aos="fade-right">
                        <img src="Activity Picture.png" className="img-fluid"></img>
                        <br></br>
                        <br></br>
                    </div>
                    <div className="col-lg-6" data-aos="fade-left">
                        <br></br>
                        <br></br>
                        <p className="lead">We Seed to Plant believe that every child needs a vibrant and motivating environment and we need to empower parents and teachers to provide such an experience.

                            As an education content company we focus on creating meaningful learning experiences presented in the form of study materials for students and facilitators. We also provide training and support to teachers for its successful implementation.</p>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-6" data-aos="fade-right">

                        <h4>Understanding Thematic Integrated Learning:</h4>
                        <ul className="lead">
                            <li>Designing and implementing integrated thematic units for young
                                children is a developmentally appropriate practice which is supported
                                by both brain research and the psychology of learning.</li>
                            <li>Thematic units greatly enhance learning because they integrate different intelligences and topics into a single lesson which mirrors how young children actually learn.</li>
                            <li>Finally, integrated thematic units make learning and teaching a lot of fun for teachers and children!</li>
                        </ul>
                    </div>
                    <div className="col-lg-6" data-aos="fade-left">
                        <img src="about.jpg" className="img-fluid"></img>
                    </div>
                </div>

            </div>
            <br></br>
            <div className="bg-warning pt-5">
                <div className="row">
                    <div className="col-lg-2"></div>

                    <div className="col-lg-3" data-aos="fade-right">
                        <img src="Unique Features.png"></img>
                    </div>

                    <div className="col-lg-7" data-aos="fade-left">
                        <h3>UNIQUE FEATURES</h3>
                        <ol>
                            <li>Focus on reading and writing readiness</li>
                            <li>Importance to play</li>
                            <li>Emphasis on creative thinking</li>
                            <li>Focus on self expression</li>
                            <li>Differentiated Learning</li>
                            <li>Skill based, Thematic and Integrated</li>
                            <li> Divided into parts to reduce bag load</li>
                        </ol>
                    </div>
                    <div className="col-lg-2"></div>

                </div>
            </div>
            <div className="container">
                <h2 className="text-danger">WHY USE?</h2>
                <div className="row">
                    <div className="col-lg-6 "data-aos="fade-right">
                        <div className="lead">
                            <ol>
                                <li>A 360 degree support by our expert team for a smooth implementation</li>
                                <li>Detailed planners and facilitators manuals  for facilitation.</li>
                                <li>24x7 online support for facilitators</li>
                                <li>6 days training support for professional development of facilitators</li>
                            </ol>
                            <h5>We provide an unmatched quality of curriculum for your school:</h5>
                            <ol>
                                <li>High quality research-based integrated content based on NEP that gives you a competitive advantage.</li>
                                <li>Focus on language development through a story-based approach</li>
                                <li>Catering to different learning styles</li>
                                <li>Emphasis on creative and critical thinking</li>
                                <li>Development of emotional intelligence</li>
                                <li>Opportunities for self-exploration</li>
                                <li>Emphasis on reducing the load of school bag</li>
                            </ol>
                        </div>
                    </div>


                    <div className="col-lg-6" data-aos="fade-left">
                        <img src="Why Us.jpg" className="img-fluid"></img>
                    </div>
                </div>
            </div><br></br><br></br>
            <div className="container">
                <div className="row">
                    <div className="col-lg-4" data-aos="fade-up">
                        <h5 className="bg-warning"> SEED (8 BOOKS+FINE MOTOR ACTIVITY KIT)</h5>
                        <ul>
                            <li>Pre-Nursery</li>
                            <li>2 Story books</li>
                            <li> 2 Theme books</li>
                            <li> 1 Write and Wipe book</li>
                            <li> 1 Book for Creative Expression</li>
                            <li>1 Beej Akshar ke</li>
                            <li>1 My First Writing Book</li>
                        </ul>
                        FINE MOTOR ACTIVITY KIT
                        <h5 className="bg-warning">EEDLING (8 Books)</h5>
                        <li>Pre Primary 1</li>
                        <li>4 Theme Books</li>
                        <li>2 Fun Books for Home</li>
                        <li>1 Pattern Book</li>
                        <li>1 Book for Creative Expression</li>
                        <h5 className="bg-warning">SAPLING (13 Books)</h5>
                        <li>Pre Primary 2</li>
                        <li>4 Theme Books</li>
                        <li>4 Introduction Books for Hindi</li>
                        <li>2 Fun Books for Home</li>
                        <li>1 Pattern Book</li>
                        <li>1 Book for Self Expression</li>
                        <li>1 Book for Creative Expression</li>
                        <img src="Seedling.png" className="img-fluid" width={250}></img>
                    </div>
                    <div className="col-lg-4" data-aos="fade-up">
                        <ol>
                            <h5 className="bg-warning">TINKERBUDS (16 Books)</h5>
                            <li>Class 1</li>
                            <li>TinkerBuds Gear Up</li>
                            <li>2 Story Books</li>
                            <li>2 Theme Books-English and EVS integrated</li>
                            <li>2 TinkerBuds Workbooks</li>
                            <li>2 Hindi Books Guncha Par1 and 2</li>
                            <li>2 Tinker Maths books-1 and 2</li>
                            <li>Excel with Practice-English</li>
                            <li>Excel with Practice-Maths</li>
                            <li>Excel with Practice-Hindi</li>
                            <li>TinkerBuds Writing Journal</li>
                            <li>TinkerBuds Explore Each Day</li>
                        </ol>
                        <img src="Tinker Blooms copy.png" className="img-fluid"></img>
                    </div>
                    <div className="col-lg-4" data-aos="fade-up">
                        <h5 className="bg-warning">TINKERLOOMS (17 BOOKS)</h5>
                        <ol>
                            <li>Class 2</li>
                            <li>TinkerBlooms Gear Up</li>
                            <li>2 Story Books</li>
                            <li>2 Theme Books-English and EVS integrated</li>
                            <li>2 TinkerBlooms Workbooks</li>
                            <li>2 Hindi Books Guncha Par1 and 2</li>
                            <li>2 Tinker Maths books-1 and 2</li>
                            <li>Excel with Practice-English</li>
                            <li>Excel with Practice-Maths</li>
                            <li>Excel with Practice-Hindi</li>
                            <li>TinkerBlooms Writing Journal</li>
                            <li>TinkerBlooms Explore Each Day</li>
                            <li>TinkerBlooms First Word Dictionary</li>
                        </ol>
                        <img src="Boy copy.png" className="img-fluid"></img>
                    </div>
                </div>
            </div>
            <div className="container">
                <h3 className="text-danger">HAPPY PARTNERS</h3>

                <div className="row">
                    <div className="col-lg-3">
                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <img src="Aaron.jpg" className="img-fluid" alt="Aaron" ></img>
                                    <br></br>
                                    <i class="fa-brands fa-linkedin"></i> </div>

                                <div class="flip-card-back">
                                    <p>Aaron Eden has been transforming education since way back when he hacked his own high school experience. He has been designing and facilitating novel learning experiences for and with others ever since. In addition to being a leading voice in equity- based<a href="">Read more</a></p>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <img src="sanne.jpg" alt="sanne" className="img-fluid"></img>
                                    <br></br>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                                <div class="flip-card-back">
                                    <p>After working as a senior lecturer at the University of Applied Sciences, and as a Research Fellow at the Amsterdam Creative Industries Centre of Expertise, Sanne Van Oort’s focus on Education for Sustainability led her to become Teacher Development <a href="">Read more..</a></p>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-3"><br></br><br></br>
                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <img src="Anuradha Sinha.jpg" alt="Anuradha" className="img-fluid"></img>
                                    <br></br>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                                <div class="flip-card-back">
                                    <p>A dedicated, hard-working, and committed educationist and individual - is how one can aptly describe Anuradha Sinha. A beloved teacher to many, she has been associated with the field of education for over three decades. During this period she has worn several hats<a href="">Read more...</a></p>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3"><br></br><br></br>
                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <img src="Priya Jain.jpg" alt="Priya" className="img-fluid"></img>
                                    <br></br>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                                <div class="flip-card-back">
                                    <p>She has over a decade of experience in R&D in curriculum design and content development of over 400 children books successfully being taught by schools in India. Currently, based out of New Delhi, Priya Jain, is a B.Sc with PGD in Journalism and Mass communication from Xavier Institute of Communications<a href="">Read more...</a></p>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3"><br></br><br></br><br></br>
                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <img src="shakeel.jpg" alt="shakeel" className="img-fluid"></img>
                                    <br></br>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                                <div class="flip-card-back">
                                    <p>With an experience of over 9 years in the education sector, Shakeel Co-founded his first venture in his early twenties named as Mind Mingle in 2014- which offers professional development programs to school leaders and teachers and has a network of over 4000 private schools<a href="">Read more...</a></p>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3"><br></br><br></br><br></br>
                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <img src="Naveen Sharma.jpg" alt="Naveen" className="img-fluid"></img>
                                    <br></br>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                                <div class="flip-card-back">
                                    <p>Naveen is an MBA-Marketing topper born in 1990 in a small town of Haryana. He started his career as a marketing manager at a publishing house. An Edupreneur since his early 20s, Naveen has now spent over six years researching and creating solutions<a href="">Read more...</a></p>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-3"><br></br><br></br>
                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <img src="Kiran Uppal.jpg" alt="kiran" className="img-fluid"></img>
                                    <br></br>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                                <div class="flip-card-back">
                                    <p>Kiran Uppal has taught English for more than 10 years and thereafter, worked as a Senior Researcher in educational organisations of repute. A postgraduate in English literature, she has always been enthusiastic about developing innovative learning for young<a href="">Read more...</a></p>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3"><br></br><br></br>
                        <div class="flip-card">
                            <div class="flip-card-inner">
                                <div class="flip-card-front">
                                    <img src="SUdhanshu Jain.jpg" alt="Sudhanshu" className="img-fluid"></img>
                                    <br></br>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                                <div class="flip-card-back">
                                    <p>Sudhanshu Jain has two decades of vast experience in designing children books, book covers and magazines. He has worked with a wide range of reputed organisations in India. His ability to translate the project needs with his creativity and meticulous understanding<a href="">Read more...</a></p>
                                    <i class="fa-brands fa-linkedin"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div><br></br><br></br>
                <div className="row">
                    <div className="col-lg-6">
                        <div className="row">
                            <div className="col-md-12">

                                <div className="card">

                                    <div className="card-tile">
                                        <i class="fa-solid fa-location-dot"></i>
                                        <h2>Our Address</h2>
                                        <p>Rattle to Rocket Education Private Ltd<br></br>
                                            Seed to Plant<br></br>
                                            Plot No. 32, Chandan Hola Ext, Main Chattarpur Road,<br></br>
                                            Chattarpur, Delhi 110074</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6"><br></br>
                                <div className="card">
                                    <div className="card-title">
                                        <i class="fa-solid fa-envelope"></i>
                                        <h4>Email Us</h4>
                                        <p>seedtoplantinfo@gmail.com</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6"><br></br>
                                <div className="card">
                                    <div className="card-title">
                                        <i class="fa-solid fa-phone"></i>
                                        <h4>Call Us</h4>
                                        +91-7982510152<br></br>
                                        Whatsapp:+91-7982510152
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <form>
                            <label className="form-label">
                                <input type="text" placeholder="Your Name" className="form-control"></input></label>
                            <label className="form-label">
                                <input type="email" placeholder="Your Email" className="form-control"></input></label><br></br>
                            <label className="form-label">
                                <input type="text" placeholder="Subject" className="form-control"></input></label>
                            <textarea name="" id="" placeholder="Message" className="form-control">
                            </textarea><br></br>
                            <input type="submit"></input>

                        </form>
                    </div>
                </div>


            </div>




        </div>
    )

}
export default Seedtoplant;