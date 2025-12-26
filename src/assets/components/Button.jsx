import "./button.css";

export default function Button({
  variant,
  children,
  className = "",
  onClickLogic = "",
}) {
  return (
    <>
      <button
        onClick={onClickLogic}
        className={`btn btn-${variant} ${className}`}
      >
        {children}
      </button>
    </>
  );
}
