
function Detail({ name, age, dept }) {

    const mysy = age > 35 ? 'orange' : 'green';

    const mystyle = {
        textTransform: "uppercase",
        fontSize: "40px",
        letterSpacing: "4px",
    }
    const mystyle1 = {
        color: "blue",
    }
    const mystyle22 = {
        color: "red",
    }
    return (
            <div>
                <h2 style={mystyle}>Name:{name}</h2>
                <h2 style={{ backgroundColor: mysy }}>Age:{age}</h2>
                <h2 style={mystyle22}>Dept:{dept}</h2>

            </div>
        
    )
}
export default Detail;