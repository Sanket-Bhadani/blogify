import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, logout } from "../utils/auth";

export default function Navbar() {
    const navigate = useNavigate();
    const loggedIn = isLoggedIn();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-border">
            <div className="max-w-5xl mx-auto h-16 px-4 flex items-center justify-between">
                {/* Brand */}
                <Link
                    to="/"
                    className="text-xl font-extrabold tracking-tight text-primary"
                >
                    Blogify
                </Link>

                {/* Right side */}
                <div className="flex items-center gap-4 text-sm">
                    {!loggedIn ? (
                        <>
                            <Link
                                to="/login"
                                className="px-3 py-1.5 rounded-md border border-border hover:bg-gray-50"
                            >
                                Login
                            </Link>
                            <Link
                                to="/signup"
                                className="px-3 py-1.5 rounded-md bg-primary text-white hover:bg-indigo-600"
                            >
                                Signup
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/profile"
                                className="px-3 py-1.5 rounded-md hover:bg-gray-50"
                            >
                                Profile
                            </Link>
                            <Link
                                to="/create"
                                className="px-3 py-1.5 rounded-md hover:bg-gray-50"
                            >
                                Create
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="px-3 py-1.5 rounded-md text-red-600 hover:bg-red-50"
                            >
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
