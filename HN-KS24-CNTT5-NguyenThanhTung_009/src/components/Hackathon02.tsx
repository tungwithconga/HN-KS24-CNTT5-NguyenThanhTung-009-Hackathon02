import React, { useState } from "react";
import { FaBook } from "react-icons/fa";
import { CiBoxList } from "react-icons/ci";
import { FaPlus } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";
import { FaRegTrashAlt } from "react-icons/fa";
interface Vocabulary {
  id: number;
  english: string;
  vietnamese: string;
}

export default function Hackathon02() {
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [english, setEnglish] = useState("");
  const [vietnamese, setVietnamese] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!english.trim() || !vietnamese.trim()) {
      setError("Không được để trống!");
      return;
    }
    const isDuplicate = vocabularies.some(
      (v) =>
        v.english.toLowerCase() === english.toLowerCase() && v.id !== editingId
    );
    if (isDuplicate) {
      setError("Từ tiếng Anh đã tồn tại!");
      return;
    }

    const newVocab: Vocabulary = {
      id: editingId ?? Date.now(),
      english: english.trim(),
      vietnamese: vietnamese.trim(),
    };

    if (editingId) {
      setVocabularies((prev) =>
        prev.map((v) => (v.id === editingId ? newVocab : v))
      );
    } else {
      setVocabularies((prev) => [...prev, newVocab]);
    }

    setEnglish("");
    setVietnamese("");
    setEditingId(null);
    setError("");
  };

  const handleEdit = (vocab: Vocabulary) => {
    setEnglish(vocab.english);
    setVietnamese(vocab.vietnamese);
    setEditingId(vocab.id);
    setError("");
  };
  const handleDelete = (id: number) => {
    setDeleteId(id);
  };
  const confirmDelete = () => {
    if (deleteId !== null) {
      setVocabularies((prev) => prev.filter((v) => v.id !== deleteId));
      setDeleteId(null);
    }
  };
  const cancelDelete = () => {
    setDeleteId(null);
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-5">
      <div className="bg-green-700 text-white rounded-lg p-5 text-center font-semibold text-xl flex items-center justify-center gap-2">
        <span><FaBook /></span>Quản Lý Từ Vựng
      </div>
      <div className="bg-white shadow rounded-lg mt-6 p-5">
        <h2 className="font-semibold text-green-700 mb-3 flex items-center gap-2">
          <span className="text-green-700 font-bold"><FaPlus /></span>Thêm từ mới
        </h2>
        {error && (
          <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">{error}</div>
        )}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-3"
          noValidate
        >
          <input
            type="text"
            placeholder="Từ tiếng Anh"
            className="border border-gray-300 rounded px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={english}
            onChange={(e) => setEnglish(e.target.value)}
          />
          <input
            type="text"
            placeholder="Nghĩa tiếng Việt"
            className="border border-gray-300 rounded px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={vietnamese}
            onChange={(e) => setVietnamese(e.target.value)}
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-5 rounded hover:bg-green-700 transition"
          >
            {editingId ? "Cập nhật" : "Thêm"}
          </button>
        </form>
      </div>

      <div className="bg-white shadow rounded-lg mt-8 p-5">
        <h2 className="font-semibold text-green-700 mb-3 flex items-center gap-2">
          <span><CiBoxList /></span> Danh sách từ vựng
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-gray-700">
            <thead className="bg-green-100">
              <tr>
                <th className="py-2 px-3 font-medium">Từ tiếng Anh</th>
                <th className="py-2 px-3 font-medium">Nghĩa tiếng Việt</th>
                <th className="py-2 px-3 font-medium">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {vocabularies.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="text-center py-4 text-gray-400 italic"
                  >
                    Chưa có từ vựng nào
                  </td>
                </tr>
              ) : (
                vocabularies.map((vocab) => (
                  <tr
                    key={vocab.id}
                    className="border-b border-gray-200 hover:bg-green-50"
                  >
                    <td className="py-2 px-3">{vocab.english}</td>
                    <td className="py-2 px-3">{vocab.vietnamese}</td>
                    <td className="py-2 px-3 flex gap-2">
                      <button
                        onClick={() => handleEdit(vocab)}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition flex items-center gap-1"
                      >
                        <span><FaPencilAlt/></span>Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(vocab.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition flex items-center gap-1"
                      >
                        <span><FaRegTrashAlt/></span>Xóa
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {deleteId !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Xác nhận</h3>
            <p className="mb-6">Bạn có chắc muốn xóa từ này không?</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={cancelDelete}
                className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 transition"
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
