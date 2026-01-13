const TodoItem = ({ text, onDelete }) => {
  return (
    <li className="list-group-item todo-item">
      <span>{text}</span>
      <span className="delete-btn" onClick={onDelete}>
        ×

      </span>
    </li>
  );
};

export default TodoItem;
