export default function TodoFooter({ activeCount, onClearCompleted }) {
  return (
    <div className="footer">
      <span className="count">{activeCount} item{activeCount !== 1 ? 's' : ''} Added</span>
      <button className="btn-clear" onClick={onClearCompleted}>Clear completed</button>
    </div>
  )
}