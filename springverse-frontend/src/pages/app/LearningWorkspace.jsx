import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import LearnSidebar from "../../features/learning/components/LearnSidebar";
import LessonViewer from "../../features/learning/components/LessonViewer";
import AITutor from "../../features/ai/components/AITutor";
import ProgressBar from "../../features/learning/components/ProgressBar";

import { useUser } from "../../features/auth/context/UserContext";

import {
  getSections,
  getLessons,
  completeLesson,
  getCourseProgress,
} from "../../services/apiClient";

export default function LearningWorkspace() {
  const { courseId } = useParams();
  const { user, refreshUser } = useUser();

  const [sections, setSections] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    if (courseId && user?.id) {
      loadWorkspace();
    }
  }, [courseId, user?.id]);

  const loadWorkspace = async () => {
    try {
      setLoading(true);

      const rawSections = await getSections(courseId);
      const progressData = await getCourseProgress(user.id, courseId);
      const completedIds = new Set(progressData.completedLessonIds || []);

      const sectionsWithLessons = await Promise.all(
        rawSections.map(async (section) => {
          const lessons = await getLessons(section.id);

          return {
            ...section,
            lessons: lessons.map((lesson) => ({
              ...lesson,
              completed: completedIds.has(lesson.id),
            })),
          };
        })
      );

      setSections(sectionsWithLessons);
      setProgress(progressData);

      const allLessons = sectionsWithLessons.flatMap(
        (section) => section.lessons || []
      );

      const firstIncompleteLesson = allLessons.find(
        (lesson) => !lesson.completed
      );

      setActiveLesson(firstIncompleteLesson || allLessons[0] || null);
    } catch (error) {
      console.error("Failed to load workspace:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteLesson = async (lessonId) => {
    if (!lessonId || !user?.id) return;

    try {
      setCompleting(true);

      await completeLesson(user.id, lessonId);
      await refreshUser();

      const progressData = await getCourseProgress(user.id, courseId);
      const completedIds = new Set(progressData.completedLessonIds || []);

      setProgress(progressData);

      setSections((prevSections) =>
        prevSections.map((section) => ({
          ...section,
          lessons: section.lessons.map((lesson) => ({
            ...lesson,
            completed: completedIds.has(lesson.id),
          })),
        }))
      );

      setActiveLesson((prev) =>
        prev
          ? {
              ...prev,
              completed: completedIds.has(prev.id),
            }
          : prev
      );
    } catch (error) {
      console.error("Failed to complete lesson:", error);
      alert("Failed to complete lesson");
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="workspace-loading">
        <div className="loader-card">
          <div className="loader-spinner" />
          <p>Loading your learning workspace...</p>
        </div>
      </div>
    );
  }

  return (

  <div className="learning-shell">

<section className="course-hero">

  <div className="course-info">

    <span className="course-tag">
      🚀 Active Course
    </span>

    <h1>
      React Mastery
    </h1>

    <p>
      Build production-grade React applications
      and modern frontend systems.
    </p>

  </div>

  {progress && (
    <div className="hero-metrics">

      <div className="metric-card">
        <strong>
          {progress.progressPercent}%
        </strong>
        <span>Complete</span>
      </div>

      <div className="metric-card">
        <strong>
          {progress.completedLessons}
        </strong>
        <span>Finished</span>
      </div>

      <div className="metric-card">
        <strong>
          {progress.totalLessons}
        </strong>
        <span>Total Lessons</span>
      </div>

    </div>
  )}

</section>

{/* WORKSPACE */}
<div className="learning-workspace">

  <LearnSidebar
    sections={sections}
    activeLesson={activeLesson}
    onSelect={setActiveLesson}
  />

  <main className="learning-main">

    {progress && (
      <div className="learning-progress-card">

        <div className="progress-card-header">

          <div>
            <h4>Course Progress</h4>

            <p>
              {progress.completedLessons}
              {" / "}
              {progress.totalLessons}
              lessons completed
            </p>
          </div>

          <strong>
            {progress.progressPercent}%
          </strong>

        </div>

        <ProgressBar
          percent={progress.progressPercent}
        />

      </div>
    )}

    <LessonViewer
      lesson={activeLesson}
      onComplete={handleCompleteLesson}
      completing={completing}
    />

  </main>

  <AITutor currentLesson={activeLesson} />

</div>


  </div>
);

}