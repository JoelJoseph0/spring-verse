import { useState } from "react";
import { createCourse } from "../../services/apiClient";
import { useNavigate } from "react-router-dom";

export default function CreateCourse() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    level: "BEGINNER",
    track: "JAVA",
    requiredLevel: 1,
    xpReward: 500,
    orderNo: 1,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!form.title.trim()) {
      alert("Title is required");
      return;
    }

    try {
      setLoading(true);

      await createCourse(form);

      alert("✅ Course created successfully!");

      navigate("/courses"); // redirect after create
    } catch (err) {
      console.error(err);
      alert("❌ Failed to create course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-course-page">

      <h1>Create New Course</h1>

      <div className="form-group">
        <input
          placeholder="Course Title"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />
      </div>

      <div className="form-group">
        <textarea
          placeholder="Course Description"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Level</label>
        <select
          value={form.level}
          onChange={(e) => handleChange("level", e.target.value)}
        >
          <option value="BEGINNER">BEGINNER</option>
          <option value="INTERMEDIATE">INTERMEDIATE</option>
          <option value="ADVANCED">ADVANCED</option>
        </select>
      </div>

      <div className="form-group">
        <label>Track</label>
        <select
          value={form.track}
          onChange={(e) => handleChange("track", e.target.value)}
        >
          <option value="JAVA">JAVA</option>
          <option value="SPRING_CORE">SPRING CORE</option>
          <option value="SPRING_BOOT">SPRING BOOT</option>
          <option value="REST_JPA">REST & JPA</option>
          <option value="SPRING_AI">SPRING AI</option>
          <option value="AGENTIC_AI">AGENTIC AI</option>
        </select>
      </div>

      <div className="form-group">
        <label>Required Level</label>
        <input
          type="number"
          value={form.requiredLevel}
          onChange={(e) =>
            handleChange("requiredLevel", Number(e.target.value))
          }
        />
      </div>

      <div className="form-group">
        <label>XP Reward</label>
        <input
          type="number"
          value={form.xpReward}
          onChange={(e) =>
            handleChange("xpReward", Number(e.target.value))
          }
        />
      </div>

      <div className="form-group">
        <label>Order</label>
        <input
          type="number"
          value={form.orderNo}
          onChange={(e) =>
            handleChange("orderNo", Number(e.target.value))
          }
        />
      </div>

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Creating..." : "Create Course"}
      </button>

    </div>
  );
}