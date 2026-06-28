import { useEffect, useState } from "react";
import { getAllCourses } from "../../services/apiClient";
import CourseCard from "../../features/courses/components/CourseCard";
import { useUser } from "../../features/auth/context/UserContext";
import "./Courses.css";

export default function Courses() {
  const { user } = useUser();
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedTrack, setSelectedTrack] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadCourses();
    }
  }, [user]);

  useEffect(() => {
    filterCourses();
  }, [courses, searchQuery, selectedLevel, selectedTrack]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await getAllCourses(user?.currentLevel || 1);
      setCourses(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const filterCourses = () => {
    let filtered = [...courses];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((course) =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Level filter
    if (selectedLevel !== "all") {
      filtered = filtered.filter((course) => course.level === parseInt(selectedLevel));
    }

    // Track filter
    if (selectedTrack !== "all") {
      filtered = filtered.filter((course) => course.track === selectedTrack);
    }

    setFilteredCourses(filtered);
  };

  const getTrackLabel = (track) => {
    const tracks = {
      "spring-forest": "🌱 Spring Forest",
      "boot-mountain": "🚀 Boot Mountain",
      "data-dungeon": "🗄️ Data Dungeon",
      "ai-lab": "🤖 AI Lab",
      "agent-arena": "🧠 Agent Arena"
    };
    return tracks[track] || track;
  };

  const stats = {
    total: courses.length,
    completed: courses.filter(c => c.progress === 100).length,
    inProgress: courses.filter(c => c.progress > 0 && c.progress < 100).length,
    locked: courses.filter(c => c.locked).length
  };

  if (loading) {
    return (
      <div className="courses-loading">
        <div className="spinner"></div>
        <p>Loading courses...</p>
      </div>
    );
  }

  return (
    <div className="courses-page-enhanced">
      {/* Header Section */}
      <div className="courses-header">
        <div className="header-content">
          <h1 className="heading-lg gradient-text">Explore Courses</h1>
          <p className="text-lg">Master Spring Boot, build real-world projects, and level up your skills</p>
        </div>

        {/* Stats Overview */}
        <div className="courses-stats">
          <div className="stat-box">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total Courses</span>
          </div>
          <div className="stat-box completed">
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-box progress">
            <span className="stat-value">{stats.inProgress}</span>
            <span className="stat-label">In Progress</span>
          </div>
          <div className="stat-box locked">
            <span className="stat-value">{stats.locked}</span>
            <span className="stat-label">Locked</span>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="courses-filters">
        <div className="search-box">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M17.5 17.5l-4.5-4.5M15 9a6 6 0 11-12 0 6 6 0 0112 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery("")}>
              ✕
            </button>
          )}
        </div>

        <div className="filter-group">
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Levels</option>
            <option value="1">Level 1</option>
            <option value="2">Level 2</option>
            <option value="3">Level 3</option>
            <option value="4">Level 4</option>
            <option value="5">Level 5</option>
            <option value="6">Level 6</option>
          </select>

          <select
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Tracks</option>
            <option value="spring-forest">🌱 Spring Forest</option>
            <option value="boot-mountain">🚀 Boot Mountain</option>
            <option value="data-dungeon">🗄️ Data Dungeon</option>
            <option value="ai-lab">🤖 AI Lab</option>
            <option value="agent-arena">🧠 Agent Arena</option>
          </select>
        </div>

        <div className="results-count">
          Showing <strong>{filteredCourses.length}</strong> of {courses.length} courses
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No courses found</h3>
          <p>Try adjusting your search or filters</p>
          <button className="btn btn-secondary" onClick={() => {
            setSearchQuery("");
            setSelectedLevel("all");
            setSelectedTrack("all");
          }}>
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}