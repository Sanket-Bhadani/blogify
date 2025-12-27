import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Container from "./components/Container";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoutes";
import Profile from "./pages/Profile";
import EditPost from "./pages/EditPost";
import CreatePost from "./pages/CreatePost";

export default function App() {
    return (
        <HashRouter>
            <div className="min-h-screen bg-background text-foreground">
                <Navbar />
                <Container>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route
                            path="/profile"
                            element={
                                <ProtectedRoute>
                                    <Profile />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/edit/:postId"
                            element={
                                <ProtectedRoute>
                                    <EditPost />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/create"
                            element={
                                <ProtectedRoute>
                                    <CreatePost />
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </Container>
            </div>
        </HashRouter>
    );
}
