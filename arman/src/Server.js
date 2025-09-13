function Server() {
    return (
        <div className="Server-container">
            <h1 className="text-success bg-danger">ARMAN KHAN</h1>


            <div className="Container">
                <div className="row">
                    <div className="col-lg-4">
                        <h1>Jamia Millia Islamia[6] is a public and research university located in Delhi, India. Originally established at Aligarh, United Provinces (present-day Uttar Pradesh, India) during the British Raj in 1920, it moved to its current location in Okhla in 1935.[7] It was given the deemed status by the University Grants Commission in 1962. Jamia Millia Islamia became a central university by an act of the Indian parliament which was passed on 26 December 1988.[8]</h1>
                    </div>
                    <div className="col-lg-4">
                        <h1>Jamia Millia Islamia[6] is a public and research university located in Delhi, India. Originally established at Aligarh, United Provinces (present-day Uttar Pradesh, India) during the British Raj in 1920, it moved to its current location in Okhla in 1935.[7] It was given the deemed status by the University Grants Commission in 1962. Jamia Millia Islamia became a central university by an act of the Indian parliament which was passed on 26 December 1988.[8]</h1>

                    </div>
                    <div className="col-lg-4">
                        <img src="Why Us.jpg"></img>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-4">
                        <form>
                            name<input type="text type" placeholder="enter your name"></input><br></br>
                            password<input type="password"></input><br></br>
                            email<input type="email"></input><br></br>
                            <button className="btn btn-info">submit</button><br></br>
                        </form>
                    </div>
                    <div className="col-lg-3">
                        <input type="time"></input><br></br>
                        <input type="range"></input>
                        <input type="color"></input><br></br>
                    </div>
                    <div className="col-lg-3">
                        <gender>
                            <input type="radio" name="gender"></input>male
                            <input type="radio" name="gender"></input>female<br></br>
                        </gender>
                        <button className="btn btn-secondry">Submit</button>
                    </div>
                    <hobby>
                        hobby:<br></br>
                        <input type="checkbox"></input>cricket<br></br>
                        <input type="checkbox"></input>hockey<br></br>
                    </hobby>



                    <ol type="1">
                        <li>HTML</li>
                        <li>CSS</li>
                        <li>BOOTSTRAP</li>
                        <li>JAVASCRIPT</li>
                        <li>REACT JS</li>
                    </ol>
                </div>

            </div>

        </div >

    );

}
export default Server;