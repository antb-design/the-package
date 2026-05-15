export default function ChoiceUI({ question, choices, visible, onChoice }) {
  return (
    <div id="choice-ui" className={visible ? 'show' : ''}>
      <div className="choice-eyebrow">Choose</div>
      <div className="choice-q">{question}</div>
      <div className="choice-btns">
        {choices && choices.map((c, i) => (
          <button
            key={i}
            className="choice-btn"
            onClick={() => onChoice(c)}
          >
            {c.text}
          </button>
        ))}
      </div>
    </div>
  );
}
