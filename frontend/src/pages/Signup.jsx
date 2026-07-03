import { useState } from "react";
import api from "../services/api";

function Signup() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        address: ""
    });

    const signup = async () => {

        const name = form.name.trim();
        const email = form.email.trim();
        const password = form.password;
        const address = form.address.trim();

        // Name Validation
        if (name.length < 20 || name.length > 60) {
            alert("Name must be between 20 and 60 characters.");
            return;
        }

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            alert("Please enter a valid email.");
            return;
        }

        // Password Validation
        const passwordRegex =
            /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;

        if (!passwordRegex.test(password)) {
            alert(
                "Password must be 8-16 characters and include at least one uppercase letter and one special character."
            );
            return;
        }

        // Address Validation
        if (address.length === 0) {
            alert("Address is required.");
            return;
        }

        if (address.length > 400) {
            alert("Address cannot exceed 400 characters.");
            return;
        }

        try {

            await api.post("/auth/signup", {
                name,
                email,
                password,
                address
            });

            alert("Registration Successful");

            window.location.href = "/";

        } catch (err) {

            alert(err.response?.data?.message || "Registration Failed");

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">Signup</h2>

                        <input
                            className="form-control mb-3"
                            placeholder="Full Name"
                            value={form.name}
                            onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                            }
                        />

                        <input
                            type="email"
                            className="form-control mb-3"
                            placeholder="Email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                        />

                        <input
                            type="password"
                            className="form-control mb-3"
                            placeholder="Password"
                            value={form.password}
                            onChange={(e) =>
                                setForm({ ...form, password: e.target.value })
                            }
                        />

                        <textarea
                            className="form-control mb-3"
                            placeholder="Address"
                            rows="3"
                            value={form.address}
                            onChange={(e) =>
                                setForm({ ...form, address: e.target.value })
                            }
                        />

                        <button
                            className="btn btn-success w-100"
                            onClick={signup}
                        >
                            Signup
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Signup;