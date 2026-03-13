import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { addUser, deleteUser, editUser } from "./reducers/counterSlice";
import { useState } from "react";
import { useFormik } from "formik";
import { Input, Modal } from "antd";

function App() {
  let { data } = useSelector((store) => store.counter);

  let dispatch = useDispatch();

  let [idx, setIdx] = useState(null);
  let [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setIdx(null);
  };

  let { handleChange, handleSubmit, setFieldValue, values, resetForm } =
    useFormik({
      initialValues: {
        name: "",
        age: "",
        email: "",
      },
      onSubmit: (value) => {
        if (idx === null) {
          dispatch(
            addUser({
              name: value.name,
              age: value.age,
              email: value.email,
              id: Date.now(),
            }),
          );
        } else {
          dispatch(
            editUser({
              id: idx,
              name: value.name,
              age: value.age,
              email: value.email,
            }),
          );
          setIsModalOpen(false);
          setIdx(null);
        }
        resetForm();
      },
    });

  function handleUser(user) {
    setIdx(user.id);
    setFieldValue("name", user.name);
    setFieldValue("age", user.age);
    setFieldValue("email", user.email);
    showModal();
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <form
        onSubmit={handleSubmit}
        className="flex gap-3 mb-6 bg-gray-100 p-4 rounded-lg shadow"
      >
        <input
          className="border p-2 rounded w-full"
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          className="border p-2 rounded w-32"
          type="text"
          name="age"
          value={values.age}
          onChange={handleChange}
          placeholder="Age"
        />

        <input
          className="border p-2 rounded w-full"
          type="text"
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <button className="bg-blue-500 text-white px-4 rounded">
          Add
        </button>
      </form>

      <input
        className="border p-2 rounded w-full mb-4"
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="w-full border shadow rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Age</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {data
            .filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
            .map((e) => (
              <tr key={e.id} className="text-center">
                <td className="p-2 border">{e.id}</td>
                <td className="p-2 border">{e.name}</td>
                <td className="p-2 border">{e.age}</td>
                <td className="p-2 border">{e.email}</td>

                <td className="p-2 border flex justify-center gap-2">
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() => dispatch(deleteUser(e.id))}
                  >
                    Delete
                  </button>

                  <button
                    className="bg-green-500 text-white px-3 py-1 rounded"
                    onClick={() => handleUser(e)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* MODAL */}
      <Modal
        title="Edit User"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Name"
          />

          <Input
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder="Email"
          />

          <Input
            name="age"
            value={values.age}
            onChange={handleChange}
            placeholder="Age"
          />

          <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded">
            Save
          </button>
        </form>
      </Modal>
    </div>
  );
}

export default App;
