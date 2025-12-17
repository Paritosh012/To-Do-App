import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addtoTask,
  deleteTask,
  completeTask,
  IncompleteTask,
  editdataSave,
} from "./todoSlice";

const App = () => {
  const [text, setText] = useState("");
  const [taskId, setTaskId] = useState("");
  const [btnStatus, setBtnStatus] = useState(true);

  const tasks = useSelector((state) => state.todo.task);
  const dispatch = useDispatch();

  const editTask = (id, work) => {
    setText(work);
    setBtnStatus(false);
    setTaskId(id);
  };

  const myEditData = () => {
    dispatch(editdataSave({ id: taskId, work: text }));
    setBtnStatus(true);
    setText("");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "800px" }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="mb-3 fw-bold">📝 Redux Todo Manager</h4>

          {/* Input Section */}
          <div className="d-flex gap-2 mb-4">
            <input
              type="text"
              className="form-control"
              placeholder="Enter your task..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />

            {btnStatus ? (
              <button
                className="btn btn-primary px-4"
                disabled={!text.trim()}
                onClick={() =>
                  dispatch(
                    addtoTask({
                      id: Date.now(),
                      work: text,
                      status: "Incomplete",
                    })
                  )
                }
              >
                Add
              </button>
            ) : (
              <button
                className="btn btn-warning px-4"
                onClick={myEditData}
              >
                Save
              </button>
            )}
          </div>

          {/* Table */}
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Task</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>

            <tbody>
              {tasks.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-4">
                    No tasks added yet
                  </td>
                </tr>
              )}

              {tasks.map((task, index) => (
                <tr key={task.id}>
                  <td>{index + 1}</td>

                  <td
                    style={{
                      textDecoration:
                        task.status === "Complete"
                          ? "line-through"
                          : "none",
                      color:
                        task.status === "Complete" ? "#999" : "#000",
                    }}
                  >
                    {task.work}
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        task.status === "Complete"
                          ? "bg-success"
                          : "bg-secondary"
                      }`}
                    >
                      {task.status}
                    </span>
                  </td>

                  <td className="text-end">
                    <div className="btn-group btn-group-sm">
                      <button
                        className="btn btn-outline-success"
                        onClick={() => dispatch(completeTask(task.id))}
                      >
                        ✓
                      </button>

                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => dispatch(IncompleteTask(task.id))}
                      >
                        ↺
                      </button>

                      <button
                        className="btn btn-outline-warning"
                        onClick={() => editTask(task.id, task.work)}
                      >
                        ✎
                      </button>

                      <button
                        className="btn btn-outline-danger"
                        onClick={() => dispatch(deleteTask(task.id))}
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;
