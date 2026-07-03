import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function ChangePassword() {

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const changePassword = async () => {

        try {

            const token = localStorage.getItem("token");

            await api.put(
                "/user/change-password",
                {
                    oldPassword,
                    newPassword
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Password Changed Successfully");

            setOldPassword("");
            setNewPassword("");

        }

        catch (err) {

            alert(err.response?.data?.message || "Error");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <h2>Change Password</h2>

                <input
                    type="password"
                    className="form-control mt-3"
                    placeholder="Old Password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                />

                <input
                    type="password"
                    className="form-control mt-3"
                    placeholder="New Password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />

                <button
                    className="btn btn-primary mt-3"
                    onClick={changePassword}
                >
                    Change Password
                </button>

            </div>
        </>

    );

}

export default ChangePassword;