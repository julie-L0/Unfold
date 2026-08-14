export function TextInputScreen({ inputText, onInputChange, onSubmit }) {
  return (
    <div className="container">
      <div className="card">
        <textarea
          value={inputText}
          onChange={event => onInputChange(event.target.value)}
          placeholder="描述让你焦虑的事情...想到什么说什么，不需要整理逻辑"
          rows={6}
        />
        <button className="submit-btn" onClick={onSubmit} disabled={!inputText.trim()}>✓</button>
      </div>
    </div>
  )
}
