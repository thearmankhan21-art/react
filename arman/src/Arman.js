import Home from "./home.css";
function Arman() {
    return (
        <div className="container">
            <div className="header">
                <div className='nav'>

                    <div className="logo">
                        <img src="nkkeelogo.png" className="logo-img" alt="logo"></img>
                    </div>
                    <ul>
                        <li><a href="#">Menu</a></li>
                        <li><a href="#">location</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                    <button className="button">Login</button>
                </div>
            </div>
            <div className='section'>
                <div className="hero-content">
                    <h1>YOUR FEET DESERVE THE BEST</h1>
                    <p>YOUR FEET DESERVE THE BEST AND WE'RE HERE TO<br></br> HELP YOU WITH
                        OUR SHOES.YOUR FEET
                        DESERVE<br></br>THE BEST AND WE'RE HERE TO HELP
                        TO HELP YOU WITH OUR<br></br> SHOES.
                    </p>
                    <div className="hero-btn">
                        <button className="btn-danger">Shop Now</button>
                        <button className="btn-white">Category</button>
                    </div>
                    <div className="shopping">
                        <p>Also Available On</p>
                        <img src="amazoneflip.png" className="shop"></img>
                    </div>
                </div>
                <div className="hero">
                    <div className="nike-shoes">
                        <img src="nikeshoes.jpg" className="logo-shoes"></img>
                    </div>
                </div>
            </div>
        </div>


    );
}
export default Arman;
