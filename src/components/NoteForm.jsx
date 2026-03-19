import { useState } from "react";

const NoteForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    priority: "Medium",
    category: "Work",
    description: "",
  });

  const handleFormData = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form className="mb-6">
      <div className="mb-4">
        <label htmlFor="title" className="bold font-semibold">
          Title
        </label>
        <input
          name="title"
          type="text"
          className="w-full p-2 rounded-lg border"
          value={formData.title}
          onChange={handleFormData}
        />
      </div>
      <div className="mb-4">
        <label htmlFor="priority" className="bold font-semibold">
          Priority
        </label>
        <select
          name="priority"
          type="text"
          className="w-full p-2 rounded-lg border"
          value={formData.priority}
          onChange={handleFormData}
        >
          <option value="High">🔴 High</option>
          <option value="Medium">🟠 Medium</option>
          <option value="Low">🟢 Low</option>
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="category" className="bold font-semibold">
          Category
        </label>
        <select
          name="category"
          type="text"
          className="w-full p-2 rounded-lg border"
          value={formData.category}
          onChange={handleFormData}
        >
          <option value="Work">📂 Work</option>
          <option value="Personal">🏠 Personal</option>
          <option value="Ideas">💡 Ideas</option>
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="description" className="bold font-semibold">
          Description
        </label>
        <textarea
          name="description"
          type="text"
          className="w-full p-2 rounded-lg border"
          value={handleFormData.description}
          onChange={handleFormData}
        ></textarea>
      </div>
      <button className="w-full bg-purple-500 text-white py-2 rounded-lg cursor-pointer hover: bg-purple-600">
        Add Note
      </button>
    </form>
  );
};

export default NoteForm;
