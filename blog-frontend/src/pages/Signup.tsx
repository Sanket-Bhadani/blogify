import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { validateEmail, validatePassword } from "../utils/validators";
import api from "../api/axios";

export default function Signup() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState<{ email?: string; password?: string }>(
        {}
    );
    const [success, setSuccess] = useState("");

    // ✅ VALIDATE ON CHANGE
    const handleEmailChange = (value: string) => {
        setEmail(value);
        const error = validateEmail(value);
        setErrors((prev) => ({ ...prev, email: error || undefined }));
    };

    const handlePasswordChange = (value: string) => {
        setPassword(value);
        const error = validatePassword(value);
        setErrors((prev) => ({ ...prev, password: error || undefined }));
    };

    // ✅ SUBMIT STILL DOUBLE-CHECKS
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        console.log("🚀 Signup submit triggered");

        const emailError = validateEmail(email);
        const passwordError = validatePassword(password);

        if (emailError || passwordError) {
            setErrors({
                email: emailError || undefined,
                password: passwordError || undefined,
            });
            return;
        }

        try {
            setErrors({});
            setSuccess("");
            console.log("📤 Sending signup request", { email, password });
            await api.post("/auth/signup", {
                email,
                password,
            });

            setSuccess("Account created successfully! Redirecting to login...");

            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (err: any) {
            const message =
                err.response?.data?.error ||
                err.response?.data?.message ||
                "Signup failed";

            setErrors({ email: message });
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white border border-border rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6">Create an account</h2>

            {success && (
                <div className="mb-4 text-sm text-green-600">{success}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => handleEmailChange(e.target.value)}
                        className="w-full border border-border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.email && (
                        <p className="text-sm text-red-600 mt-1">
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* Password */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Password
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => handlePasswordChange(e.target.value)}
                        className="w-full border border-border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.password && (
                        <p className="text-sm text-red-600 mt-1">
                            {errors.password}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full bg-primary text-white py-2 rounded-md hover:bg-indigo-600 transition"
                >
                    Sign up
                </button>
            </form>

            <p className="text-sm text-muted mt-4">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:underline">
                    Login
                </Link>
            </p>
        </div>
    );
}
