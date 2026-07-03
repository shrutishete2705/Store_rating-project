import { useState } from "react";
import api from "../services/api";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        // Validation
        if (!email || !password) {
            alert("Please enter Email and Password");
            return;
        }

        try {

            const res = await api.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.user.role);

            alert("Login Successful");

            if (res.data.user.role === "ADMIN") {
                window.location.href = "/admin";
            }
            else if (res.data.user.role === "USER") {
                window.location.href = "/user";
            }
            else {
                window.location.href = "/owner";
            }

        }
        catch (err) {

            alert(err.response?.data?.message || "Login Failed");

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">Login</h2>

                        <input
                            type="email"
                            className="form-control mb-3"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            className="form-control mb-3"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            className="btn btn-primary w-100"
                            onClick={login}
                        >
                            Login
                        </button>

                        <p className="text-center mt-3">
                            Don't have an account?
                        </p>

                        <a
                            href="/signup"
                            className="btn btn-success w-100"
                        >
                            Signup
                        </a>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;