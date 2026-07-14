import React, { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addStudent, removeStudent } from "./slices/studentSlice";

function Students() {
  const students = useSelector((state) => state.students);
  const dispatch = useDispatch();
  const inputRef = useRef();
  return (
    <div>
      <div style={{ width: "45%", float: "left" }}>
        <h1>Students Add</h1>
        <input type="text" ref={inputRef} />
        <button
          onClick={() => {
            dispatch(addStudent(inputRef.current.value));
          }}
        >
          Add Student
        </button>
      </div>
      <div style={{ width: "45%", float: "left" }}>
        <h1>Students List</h1>
        <ul>
          {students.map((stu) => (
            <li>
              {stu.name} -{" "}
              <button
                onClick={() => {
                  dispatch(removeStudent(stu.id));
                }}
              >
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Students;
