export default function TodoCard({ task }) {
  return (
    <li>
      <span>{task}</span>
      <button>Delete</button>
    </li>
  )
}
