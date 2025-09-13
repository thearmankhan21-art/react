import Adnan from "./Adnan";
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Seedtoplant from "./Seedtoplant";
import Arkan from "./Arkan";
function Armnnn() {
    return (
        <div>
            <h1>ARMAN KHAN</h1>
            <Router>
                <nav>
                    <ul>
                        <li><Link to="/Adnan" title="JMI">Home</Link></li>
                        <li><Link to ="/Seedtoplant" title="Education platform">Education platform</Link></li>
                        <li><Link to="/Arkan" title="Enggineering and technology">Engg.</Link></li>
                    </ul>
                </nav>

                <Routes>
                    <Route path="/Adnan" element={<Adnan />} />
                    <Route path="/Seedtoplant" element={<Seedtoplant/>}/>
                    <Route path="/Arkan" element={<Arkan/>}/>
                </Routes>
            </Router>
        </div>
    );
}
export default Armnnn;