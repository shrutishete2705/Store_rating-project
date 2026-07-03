import { Link } from "react-router-dom";

function Navbar() {

    const logout = () => {
        localStorage.clear();
        window.location.href = "/";
    };

    return (
        <nav className="navbar navbar-dark bg-dark">
            <div className="container">

                <Link to="/" className="navbar-brand">
                    Store Rating System
                </Link>

                <button
                    className="btn btn-danger"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>
        </nav>
    );
}

export default Navbar;