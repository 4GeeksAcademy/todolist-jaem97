import React, { useState } from "react";

const TodoItem = ({ text, onDelete }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <li
            className="list-group-item py-3 px-4 d-flex justify-content-between align-items-center fs-4 fw-light text-secondary border-bottom"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ minHeight: "65px" }}
        >
            <span>{text}</span>


            {isHovered && (
                <button
                    onClick={onDelete}
                    className="btn btn-link text-danger p-0 border-0 fs-4 lh-1"
                    style={{ textDecoration: "none" }}
                >
                    &times;
                </button>
            )}
        </li>
    );
};

export default TodoItem;