import Detail from './Detail';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

function Learn(){
    return(
        <div>
            <Router>
                <nav>
                    <ul>
                        <li><Link to="/Detail" title="See details">Detail</Link></li>
                    </ul>
                    <Routes>
                        <Route path="/Detail" element={<Detail/>}/>
                        
                    </Routes>
                </nav>
            </Router>
        </div>
    )
}
export default Learn;