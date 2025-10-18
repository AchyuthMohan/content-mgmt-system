import React, { useEffect, useState, FormEvent } from "react";
import axios from "axios";
import "./App.css";

// Types from OpenAPI spec
interface AddContentRequestModel {
  key: string;
  content: string;
}

interface ContentDataModel {
  key: string;
  content: string;
}

interface ContentModel {
  id: number;
  data: ContentDataModel;
}

interface AddedContentResponseModel {
  code: string;
  message: string;
}

interface DeleteResponseModel {
  code: string;
  message: string;
}

const App: React.FC = () => {
  const [contents, setContents] = useState<ContentModel[]>([]);
  const [formData, setFormData] = useState<AddContentRequestModel>({
    key: "",
    content: "",
  });
  const [editId, setEditId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const BASE_URL = "http://localhost:8080/contents";

  // Fetch all contents
  const fetchContents = async () => {
    try {
      const res = await axios.get<ContentModel[]>(BASE_URL);
      setContents(res.data);
    } catch (err) {
      console.error("Error fetching contents:", err);
    }
  };

  useEffect(() => {
    fetchContents();
  }, []);

  // Open modal for add or edit
  const openModal = (content?: ContentModel) => {
    if (content) {
      setEditId(content.id);
      setFormData({
        key: content.data.key,
        content: content.data.content,
      });
    } else {
      setEditId(null);
      setFormData({ key: "", content: "" });
    }
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  // Submit form
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.patch<AddedContentResponseModel>(
          `${BASE_URL}/${editId}`,
          formData
        );
      } else {
        await axios.post<AddedContentResponseModel>(BASE_URL, formData);
      }
      setFormData({ key: "", content: "" });
      setEditId(null);
      closeModal();
      fetchContents();
    } catch (err) {
      console.error("Error saving content:", err);
    }
  };

  // Delete content
  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this content?")) return;
    try {
      await axios.delete<DeleteResponseModel>(`${BASE_URL}/${id}`);
      fetchContents();
    } catch (err) {
      console.error("Error deleting content:", err);
    }
  };

  return (
    <div className="app-container">
      <h1>Content Admin Dashboard</h1>

      <button className="add-btn" onClick={() => openModal()}>
        Add New Content
      </button>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Key</th>
              <th>Content</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contents.length ? (
              contents.map((c, idx) => (
                <tr key={c.id} className={idx % 2 === 0 ? "even-row" : "odd-row"}>
                  <td>{c.id}</td>
                  <td>{c.data?.key}</td>
                  <td>{c.data?.content}</td>
                  <td>
                    <button className="edit-btn" onClick={() => openModal(c)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(c.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} style={{ textAlign: "center", color: "#666" }}>
                  No contents found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{editId ? "Edit Content" : "Add New Content"}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Key"
                value={formData.key}
                onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                required
              />
              <textarea
                placeholder="Content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                required
              />
              <div className="modal-buttons">
                <button type="submit">{editId ? "Update" : "Add"}</button>
                <button type="button" className="cancel-btn" onClick={closeModal}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
