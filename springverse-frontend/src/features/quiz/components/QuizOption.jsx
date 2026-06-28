export default function QuizOption({
  option,
  selected,
  disabled,
  result,
  onSelect,
}) {
  const isCorrectOption = result?.correctOptionId === option.id;
  const isSelectedWrong =
    result && selected && selected === option.id && !result.correct;

  let optionClass = "quiz-option";

  if (selected === option.id) {
    optionClass += " selected";
  }

  if (isCorrectOption) {
    optionClass += " correct";
  }

  if (isSelectedWrong) {
    optionClass += " wrong";
  }

  return (
    <button
      type="button"
      className={optionClass}
      disabled={disabled}
      onClick={() => onSelect(option.id)}
      style={{
        width: "100%",
        textAlign: "left",
        padding: "12px 14px",
        borderRadius: "12px",
        border: selected === option.id ? "2px solid #4f46e5" : "1px solid #e2e8f0",
        background: isCorrectOption
          ? "#dcfce7"
          : isSelectedWrong
            ? "#fee2e2"
            : selected === option.id
              ? "#eef2ff"
              : "#ffffff",
        color: "#0f172a",
        fontWeight: 700,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {option.text}
    </button>
  );
}
