import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import jsPDF from "jspdf";
import "bootstrap-icons/font/bootstrap-icons.css";
import emailjs from "emailjs-com";
import { FaUser, FaEnvelope, FaTag, FaCommentDots } from "react-icons/fa";
import {
  FaReact,
  FaPython,
  FaNodeJs,
  FaDatabase,
  FaJs,
  FaServer,
  FaBrain,
  FaLaptopCode,
  FaJava,
  FaPhp,
  FaHtml5,
  FaCss3Alt,
  FaInfoCircle,
  FaUserCircle,
  FaPlayCircle,
} from "react-icons/fa";
import { SiMongodb, SiDjango, SiCplusplus, SiTypescript } from "react-icons/si";

import image from "./assets/e.webp";
import image1 from "./assets/elearn.jpg";
import image2 from "./assets/tech.jpg";
import image3 from "./assets/bg.jpg";

export default function App() {
  const [page, setPage] = useState("login");
  const [courses, setCourses] = useState([]);
  const [user, setUser] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [category, setCategory] = useState("All");

  const iconComponents = {
    react: <FaReact className="fs-1 mb-3" />,
    python: <FaPython className="fs-1 mb-3" />,
    node: <FaNodeJs className="fs-1 mb-3" />,
    javascript: <FaJs className="fs-1 mb-3" />,
    typescript: <SiTypescript className="fs-1 mb-3" />,
    java: <FaJava className="fs-1 mb-3" />,
    php: <FaPhp className="fs-1 mb-3" />,
    html: <FaHtml5 className="fs-1 mb-3" />,
    css: <FaCss3Alt className="fs-1 mb-3" />,
    cpp: <SiCplusplus className="fs-1 mb-3" />,
    database: <FaDatabase className="fs-1 mb-3" />,
    mongodb: <SiMongodb className="fs-1 mb-3" />,
    django: <SiDjango className="fs-1 mb-3" />,
    ai: <FaBrain className="fs-1 mb-3" />,
    server: <FaServer className="fs-1 mb-3" />,
    laptop: <FaLaptopCode className="fs-1 mb-3" />,
  };

  const renderIconForCategory = (categoryStr) => {
    if (!categoryStr) return <i className="bi bi-book-fill text-primary fs-1 mb-3"></i>;
    const cat = String(categoryStr).toLowerCase();
    if (iconComponents[cat]) return React.cloneElement(iconComponents[cat], { className: (iconComponents[cat].props.className || "") + " text-primary" });
    const keys = Object.keys(iconComponents);
    for (const k of keys) {
      if (cat.includes(k)) return React.cloneElement(iconComponents[k], { className: (iconComponents[k].props.className || "") + " text-primary" });
    }
    const parts = cat.split(/[\s\-_,]+/);
    for (const p of parts) {
      if (iconComponents[p]) return React.cloneElement(iconComponents[p], { className: (iconComponents[p].props.className || "") + " text-primary" });
    }
    return <i className="bi bi-book-fill text-primary fs-1 mb-3"></i>;
  };

  useEffect(() => {
    fetch("https://mocki.io/v1/11902176-8c17-43af-a1de-db43eb21767c")
      .then((res) => res.json())
      .then((data) => setCourses(data || []))
      .catch((err) => console.error(err));
  }, []);

  const downloadCertificate = (courseTitle) => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Certificate of Completion", 60, 40);
    doc.setFontSize(14);
    doc.setFont("helvetica", "normal");
    doc.text(`This is to certify that ${user?.name} (${user?.email})`, 20, 70);
    doc.text(`has successfully completed the course:`, 20, 85);
    doc.setFont("helvetica", "bold");
    doc.text(courseTitle, 20, 100);
    doc.setFont("helvetica", "normal");
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 120);
    doc.save(`${courseTitle}_Certificate.pdf`);
  };
const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && storedUser.email === email && storedUser.password === password) {
      setUser(storedUser);
      setPage("home");
    } else {
      alert("Invalid credentials or account not found. Please sign up.");
    }
  };

  // Signup handler
  const handleSignup = (e) => {
    e.preventDefault();
    if (name && email && password) {
      const newUser = { name, email, password };
      localStorage.setItem("user", JSON.stringify(newUser));
      setUser(newUser);
      setPage("profile");
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #3354a5, #3f51b5)",
      }}
    >
      <div
        className="card shadow-lg p-4 border-0"
        style={{
          width: "380px",
          borderRadius: "12px",
        }}
      >
        <h3 className="text-center fw-bold mb-4 text-primary">
          {isSignup ? "CREATE ACCOUNT" : "LOGIN"}
        </h3>

        <form onSubmit={isSignup ? handleSignup : handleLogin}>
          {isSignup && (
            <div className="mb-3">
              <label className="form-label fw-bold">
                Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label fw-bold">
              Email <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Password <span className="text-danger">*</span>
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {!isSignup && (
            <div className="mb-3 text-end">
              <a href="#" className="text-decoration-none">
                Forgot your password?
              </a>
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100 fw-bold">
            {isSignup ? "Create Account" : "Sign In"}
          </button>
        </form>

        <div className="text-center mt-4">
          <small>
            {isSignup ? (
              <>
                Already have an account?{" "}
                <span
                  className="text-decoration-none text-primary fw-bold"
                  style={{ cursor: "pointer" }}
                  onClick={() => setIsSignup(false)}
                >
                  Login
                </span>
              </>
            ) : (
              <>
                New user?{" "}
                <span
                  className="text-decoration-none text-primary fw-bold"
                  style={{ cursor: "pointer" }}
                  onClick={() => setIsSignup(true)}
                >
                  Create your free account now!
                </span>
              </>
            )}
          </small>
        </div>
      </div>
    </div>
  );
};


  const Navbar = () => (
    <nav className="navbar navbar-expand-lg navbar-light shadow-sm fixed-top" style={{ background: "linear-gradient(to right, #89f7fe, #66a6ff)" }}>
      <div className="container">
        <a className="navbar-brand fw-bold text-white" href="#">🎓 My Courses</a>
        <div>
          {["home", "courses", "about", "contact", "profile"].map((p) => (
            <button key={p} className="btn btn-outline-light mx-2 fw-bold" onClick={() => setPage(p)}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );

  const BackButton = () => page !== "home" && page !== "login" && (
    <button className="btn btn-secondary position-fixed" style={{ top: "80px", left: "20px", zIndex: 1000 }} onClick={() => setPage("home")}>⬅ Back</button>
  );

  const Home = () => (
    <div
  style={{
    backgroundImage: `url(${image3})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100%",       // changed from 100vw
    minHeight: "100vh",  // changed height to minHeight
    position: "relative",
    overflowX: "hidden", // prevent horizontal scroll
    marginTop: "56px"
  }}
>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", zIndex: 0 }} />
      <div className="container py-5" style={{ position: "relative", zIndex: 1 }}>
        <h1 className="text-center mb-4 text-white fw-bold">Welcome to My Courses</h1>
        <div className="hero-card mb-4 position-relative mx-auto" style={{ maxWidth: 1000 }}>
          <div className="hero-gradient" />
          <div className="hero-content p-5 text-blue text-center">
            <h2 className="fw-bold display-6">📘 Learn, Grow, and Achieve!</h2>
            <p className="mt-3 lead">Top-quality courses to sharpen your skills and boost your career. Start learning today — small daily progress wins big results. 🚀</p>
            <div className="d-flex justify-content-center mt-4 gap-3">
              <button className="btn btn-light fw-bold" onClick={() => setPage("courses")}>Browse Courses</button>
              <button className="btn btn-outline-light fw-bold" onClick={() => setPage("profile")}>My Profile</button>
            </div>
            <div className="floating-cards mt-4 d-flex justify-content-center gap-3">
              {[image, image1, image2].map((img, i) => (
                <div key={i} className={`float-card float-${i}`}><img src={img} alt={`f${i}`} style={{ width: "200px", height: "120px", objectFit: "cover", borderRadius: 10, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }} /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .hero-card { border-radius: 15px; overflow: hidden; }
        .hero-gradient { position:absolute; inset:0; background: linear-gradient(135deg, rgba(50, 127, 235, 0.9), rgba(219, 213, 229, 0.85)); mix-blend-mode: multiply; filter: saturate(120%); z-index:0; }
        .hero-content { position: relative; z-index: 2; }
        .floating-cards { z-index:3; }
        .float-card { transform: translateY(0); animation: floatY 6s ease-in-out infinite; }
        .float-0 { animation-delay: 0s; }
        .float-1 { animation-delay: 1s; }
        .float-2 { animation-delay: 2s; }
        @keyframes floatY { 0% { transform: translateY(0);} 50% { transform: translateY(-12px);} 100% { transform: translateY(0);} }
      `}</style>
    </div>
  );

  const Courses = () => {
    const categories = ["All", ...new Set(courses.map((c) => c.category))];
    const filteredCourses = category === "All" ? courses : courses.filter((c) => c.category === category);

    return (
      <div className="container py-5">
        <h2 className="mb-4 text-primary fw-bold">📚 Available Courses</h2>
        <div className="mb-4">
          <select className="form-select w-50 mx-auto" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((cat, idx) => (<option key={idx} value={cat}>{cat}</option>))}
          </select>
        </div>
        {filteredCourses.length === 0 ? <p className="text-center">No courses available in this category.</p> : (
          <div className="row">
            {filteredCourses.map((course, idx) => (
              <div key={idx} className="col-md-4 mb-4">
                <div className="card shadow-lg h-100 text-center p-3 rounded-4 course-card" style={{ background: "#ffffffcc", transition: "all 0.3s ease-in-out", cursor: "pointer" }}>
                  <div className="d-flex justify-content-center align-items-center">
                    <div style={{ width: 72, height: 72, display: "flex", alignItems:"center", justifyContent:"center", borderRadius: 12, background: "linear-gradient(135deg,#f8fbff,#ffffff)" }}>
                      {renderIconForCategory(course.category)}
                    </div>
                  </div>
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{course.title}</h5>
                    <p className="card-text">{course.description}</p>
                    {course.videoUrl && (
                      <div className="ratio ratio-16x9 mb-3">
                        <iframe src={course.videoUrl} title={course.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                      </div>
                    )}
                    <button className="btn btn-primary w-100 course-btn" onClick={() => { setSelectedCourse(course); setPage("courseDetails"); }}>View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const extractYouTubeID = (url) => {
    if (!url) return null;
    const regExp = /(?:youtube\.com\/(?:watch\?.*v=|embed\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regExp);
    return match ? match[1] : null;
  };

  const CourseDetails = () => {
    const [progress, setProgress] = useState(0);
    const playerRef = useRef(null);
    const intervalRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [videoId, setVideoId] = useState(null);

    useEffect(() => {
      if (selectedCourse) {
        const key = `${user?.email}_${selectedCourse.title}`;
        const saved = localStorage.getItem(key) || 0;
        setProgress(Number(saved));
        setVideoId(extractYouTubeID(selectedCourse.videoUrl || ""));
      } else {
        setProgress(0);
        setVideoId(null);
      }
    }, [selectedCourse, user]);

    useEffect(() => {
      if (!selectedCourse || !videoId) return;

      const cleanupPlayer = () => {
        if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
        if (playerRef.current && playerRef.current.destroy) playerRef.current.destroy();
        playerRef.current = null;
      };

      const initPlayer = () => {
        cleanupPlayer();
        playerRef.current = new window.YT.Player("yt-player", {
          videoId,
          playerVars: { rel: 0, modestbranding: 1, controls: 1 },
          events: {
            onStateChange: (event) => {
              const YT = window.YT;
              if (!YT) return;
              const key = `${user?.email}_${selectedCourse.title}`;
              if (event.data === YT.PlayerState.PLAYING) {
                setIsPlaying(true);
                if (!intervalRef.current) {
                  intervalRef.current = setInterval(() => {
                    try {
                      const duration = playerRef.current.getDuration();
                      const currentTime = playerRef.current.getCurrentTime();
                      if (duration > 0) {
                        const newProgress = Math.min(Math.round((currentTime / duration) * 100), 100);
                        setProgress(newProgress);
                        localStorage.setItem(key, newProgress);
                        if (newProgress === 100) {
                          clearInterval(intervalRef.current);
                          intervalRef.current = null;
                        }
                      }
                    } catch (err) {}
                  }, 1000);
                }
              } else if (event.data === YT.PlayerState.PAUSED) {
                setIsPlaying(false);
                if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
              } else if (event.data === YT.PlayerState.ENDED) {
                setIsPlaying(false);
                setProgress(100);
                localStorage.setItem(key, 100);
                if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
              }
            },
          },
        });
      };

      if (!window.YT) {
        if (!document.getElementById("youtube-iframe-api")) {
          const tag = document.createElement("script");
          tag.id = "youtube-iframe-api";
          tag.src = "https://www.youtube.com/iframe_api";
          document.body.appendChild(tag);
        }
        window.onYouTubeIframeAPIReady = () => initPlayer();
      } else {
        initPlayer();
      }

      return () => cleanupPlayer();
    }, [selectedCourse, videoId, user]);

    const handleOverlayPlay = () => {
      try {
        if (playerRef.current && playerRef.current.playVideo) playerRef.current.playVideo();
      } catch (e) {}
    };

    return (
      <div className="container py-5">
        {selectedCourse ? (
          <>
            <h2 className="text-primary fw-bold">{selectedCourse.title}</h2>
            <p><strong>Category:</strong> {selectedCourse.category}</p>
            <p>{selectedCourse.description}</p>
            {selectedCourse.videoUrl && (
              <div className={`ratio ratio-16x9 mb-3 player-frame ${isPlaying ? "playing" : ""}`} style={{ position: "relative" }}>
                <div id="yt-player" style={{ width: "100%", height: "100%" }} />
                {!isPlaying && (
                  <div className="play-overlay" onClick={handleOverlayPlay} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <div style={{ textAlign: "center" }}>
                      <FaPlayCircle size={72} className="text-white" />
                      <div className="mt-2 text-white fw-bold">Play</div>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div className="mb-3">
              <label className="form-label"><strong>Progress:</strong> {progress}%</label>
              <div className="progress">
                <div className="progress-bar" role="progressbar" style={{ width: `${progress}%` }} aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100" />
              </div>
            </div>
            <button className="btn btn-success fw-bold mt-3" onClick={() => downloadCertificate(selectedCourse.title)} disabled={progress < 100}>🎓 Download Certificate</button>
            <style>{`
              .player-frame { border-radius: 10px; overflow: hidden; box-shadow: 0 12px 30px rgba(10,30,80,0.08); transition: box-shadow .2s ease; }
              .player-frame.playing { box-shadow: 0 20px 50px rgba(102,16,242,0.18); outline: 2px solid rgba(102,16,242,0.05); }
              .play-overlay { background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.45)); }
            `}</style>
          </>
        ) : <p>No course selected.</p>}
      </div>
    );
  };

  const Profile = () => {
    const [profilePic, setProfilePic] = useState(null);
    const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => { setProfilePic(reader.result); };
        reader.readAsDataURL(file);
      }
    };

    const courseProgress = courses.map((c) => {
      const key = `${user?.email}_${c.title}`;
      return { title: c.title, progress: Number(localStorage.getItem(key)) || 0, category: c.category };
    });

    const completedCourses = courseProgress.filter((c) => c.progress === 100);
    const inProgressCourses = courseProgress.filter((c) => c.progress > 0 && c.progress < 100);

    return (
      <div className="container py-5">
        <div className="card shadow-lg border-0" style={{ borderRadius: "20px", background: "linear-gradient(135deg, #e0f7fa, #f1f8e9)", padding: "40px" }}>
          <div className="text-center mb-4">
            {profilePic ? (
              <img src={profilePic} alt="profile" className="rounded-circle shadow-lg border border-3 border-white" style={{ width: "130px", height: "130px", objectFit: "cover" }} />
            ) : <FaUserCircle size={130} className="text-secondary" />}
            <div className="mt-3"><input type="file" onChange={handleFileChange} className="form-control w-50 mx-auto" /></div>
          </div>
          {user ? (
            <>
              <h3 className="text-center fw-bold text-primary">{user.name}</h3>
              <p className="text-center text-muted">{user.email}</p>
              <hr />
              <div className="row text-center mb-4">
                <div className="col-md-4"><h4 className="fw-bold text-success">{completedCourses.length}</h4><p className="text-muted">Completed</p></div>
                <div className="col-md-4"><h4 className="fw-bold text-info">{courses.length}</h4><p className="text-muted">Total Courses</p></div>
                <div className="col-md-4"><h4 className="fw-bold text-warning">{inProgressCourses.length}</h4><p className="text-muted">In Progress</p></div>
              </div>
              <h4 className="fw-bold text-dark mb-3">📘 My Courses Progress</h4>
              {courseProgress.length > 0 ? (
                <ul className="list-group list-group-flush">
                  {courseProgress.map((c, i) => (
                    <li key={i} className="list-group-item d-flex flex-column align-items-start">
                      <div className="d-flex align-items-center w-100 justify-content-between">
                        <div className="d-flex align-items-center gap-3">
                          <div style={{ width:48, height:48, display:"flex", alignItems:"center", justifyContent:"center", borderRadius:8, background:"#fff"}}>{renderIconForCategory(c.category)}</div>
                          <span className="fw-bold">{c.title}</span>
                        </div>
                        {c.progress === 100 && <button className="btn btn-sm btn-success fw-bold" onClick={() => downloadCertificate(c.title)}>🎓 Certificate</button>}
                      </div>
                      <div className="progress mt-2 w-100" style={{ height: "8px" }}>
                        <div className={`progress-bar ${c.progress === 100 ? "bg-success" : c.progress > 0 ? "bg-warning" : ""}`} role="progressbar" style={{ width: `${c.progress}%` }}></div>
                      </div>
                      <small className="text-muted mt-1">{c.progress}% completed</small>
                    </li>
                  ))}
                </ul>
              ) : <p className="text-muted">No courses found.</p>}
            </>
          ) : <p className="text-center">No user logged in</p>}
        </div>
      </div>
    );
  };


  // ========== About & Contact (unchanged visually) ==========
  const About = () => (
    <div className="container py-5">
      <div className="card shadow-lg p-5 border-0" style={{ borderRadius: "20px", background: "linear-gradient(135deg, #e0f7fa, #bbdefb)" }}>
        <div className="text-center mb-4">
          <FaInfoCircle size={50} className="text-primary mb-3" />
          <h2 className="fw-bold text-primary">About Us</h2>
          <p className="text-muted">Get to know more about what we do</p>
        </div>
        <p className="fs-5 text-dark" style={{ lineHeight: "1.8" }}>
          We are dedicated to providing high-quality online courses designed to help you build practical skills, stay updated with technology, and grow in your career.
        </p>
        <p className="fs-5 text-dark" style={{ lineHeight: "1.8" }}>
          Our mission is to make learning accessible, engaging, and effective for everyone — whether you are a beginner or a professional looking to upgrade your expertise.
        </p>
      </div>
    </div>
  );


const Contact = () => {
  const formRef = useRef();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("Sending...");

    emailjs
      .sendForm(
        "service_276w0ha",    // your service ID
        "template_q8479yk",   // your template ID
        formRef.current,
        "hi9jl5enFz9Oj6TWH"   // your PUBLIC key
      )
      .then((result) => {
        console.log("SUCCESS:", result.text);
        setStatus("✅ Email sent successfully!");
        setSending(false);
        formRef.current.reset();
      })
      .catch((error) => {
        console.error("FAILED TO SEND EMAIL:", error);
        let errorMsg = "❌ Failed to send. Try again.";
        if (error?.status === 400) errorMsg = "❌ Bad request. Check Service ID, Template ID, or Public Key.";
        if (error?.status === 401) errorMsg = "❌ Unauthorized. Invalid Public Key.";
        if (error?.status === 403) errorMsg = "❌ Forbidden. You may not have permission.";
        if (error?.status === 404) errorMsg = "❌ Service not found. Check your Service ID.";
        if (error?.status === 422) errorMsg = "❌ Unprocessable Entity. Check template variables.";
        if (error?.status === 500) errorMsg = "❌ Server error. Try again later.";
        setStatus(errorMsg);
        setSending(false);
      });
  };

  const inputStyle = {
    paddingLeft: "40px",
  };

  const iconStyle = {
    position: "absolute",
    top: "50%",
    left: "10px",
    transform: "translateY(-50%)",
    color: "#0d6efd",
  };

  const formGroupStyle = {
    position: "relative",
    marginBottom: "1rem",
  };

  return (
    <div className="container py-5">
      <div
        className="card shadow-lg p-4 border-0"
        style={{
          borderRadius: "20px",
          background: "linear-gradient(135deg, #e0f7fa, #bbdefb)",
        }}
      >
        <h2 className="fw-bold text-primary text-center mb-3">📩 Contact Us</h2>
        <form ref={formRef} onSubmit={sendEmail}>
          {/* Name */}
          <div style={formGroupStyle}>
            <FaUser style={iconStyle} />
            <input
              type="text"
              name="name"
              className="form-control"
              style={inputStyle}
              placeholder="Enter your name"
              required
            />
          </div>
          {/* Email */}
          <div style={formGroupStyle}>
            <FaEnvelope style={iconStyle} />
            <input
              type="email"
              name="email"
              className="form-control"
              style={inputStyle}
              placeholder="Enter your email"
              required
            />
          </div>
          {/* Subject */}
          <div style={formGroupStyle}>
            <FaTag style={iconStyle} />
            <input
              type="text"
              name="subject"
              className="form-control"
              style={inputStyle}
              placeholder="Enter subject"
              required
            />
          </div>
          {/* Message */}
          <div style={formGroupStyle}>
            <FaCommentDots style={iconStyle} />
            <textarea
              name="message"
              className="form-control"
              style={{ ...inputStyle, paddingTop: "12px" }}
              placeholder="Type your message here..."
              rows="5"
              required
            ></textarea>
          </div>
          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary w-100 fw-bold"
            disabled={sending}
          >
            {sending ? "Sending..." : "Send Mail"}
          </button>
        </form>
        {status && <p className="text-center mt-3 fw-bold">{status}</p>}
      </div>
    </div>
  );
};



  const Footer = () => (
    <footer
      className="text-white mt-5"
      style={{
        background: "linear-gradient(to right, #6610f2, #6f42c1)",
        padding: "40px 20px",
        width: "100%"
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">About Us</h5>
            <p>🎓 My Courses is your ultimate online learning platform to boost skills and achieve your goals.</p>
          </div>
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li><button className="btn btn-link text-white p-0" onClick={() => setPage("home")}>Home</button></li>
              <li><button className="btn btn-link text-white p-0" onClick={() => setPage("courses")}>Courses</button></li>
              <li><button className="btn btn-link text-white p-0" onClick={() => setPage("profile")}>Profile</button></li>
            </ul>
          </div>
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Contact</h5>
            <p>Email: support@mycourses.com</p>
            <p>Phone: +91 12345 67890</p>
            <div className="d-flex gap-3 mt-2">
              <i className="bi bi-facebook fs-4"></i>
              <i className="bi bi-twitter fs-4"></i>
              <i className="bi bi-instagram fs-4"></i>
              <i className="bi bi-linkedin fs-4"></i>
            </div>
          </div>
        </div>
        <div className="text-center mt-3">
          &copy; {new Date().getFullYear()} My Courses. All rights reserved.
        </div>
      </div>
    </footer>
  )

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", overflowX: "hidden", background: "linear-gradient(to right, #f0f4ff, #e3f2fd)" }}>
      <style>{`
        .course-card:hover { transform: translateY(-10px); box-shadow: 0 15px 30px rgba(0,0,0,0.18); }
        .course-btn:hover { transform: scale(1.03); background-color: #6610f2; border-color: #6610f2; transition: all 0.2s ease-in-out; }
      `}</style>

      {/* Main content grows to fill space */}
      <div style={{ flex: 1 }}>
        {page !== "login" && <Navbar />}
        <BackButton />
        {page === "login" && <Login />}
        {page === "home" && <Home />}
        {page === "courses" && <Courses />}
        {page === "courseDetails" && <CourseDetails />}
        {page === "about" && <About />}
        {page === "contact" && <Contact />}
        {page === "profile" && <Profile />}
      </div>

      {/* Footer always at the bottom */}
      {page !== "login" && <Footer />}
    </div>
  );
}
