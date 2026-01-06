// Start coding here

export function Button({ type, text }) {
  const style = {
    primary: {
      backgroundColor: "#074EE8",
      color: "white",
      padding: "10px 16px",
      borderRadius: "4px",
      border: "none",
      cursor: "pointer",
      boxSizing: "border-box",
      width: "171.18959045410156px",
      height: "50px",
    },
    secondary: {
      backgroundColor: "#07A4E8",
      color: "white",
      padding: "10px 16px",
      borderRadius: "4px",
      border: "none",
      cursor: "pointer",
      boxSizing: "border-box",
      width: "171.18959045410156px",
      height: "50px",
    },
    error: {
      backgroundColor: "#DE5753",
      color: "white",
      padding: "10px 16px",
      borderRadius: "4px",
      border: "none",
      cursor: "pointer",
      boxSizing: "border-box",
      width: "171.18959045410156px",
      height: "50px",
    },
    success: {
      backgroundColor: "#26B795",
      color: "white",
      padding: "10px 16px",
      borderRadius: "4px",
      border: "none",
      cursor: "pointer",
      boxSizing: "border-box",
      width: "171.18959045410156px",
      height: "50px",
    },
  };
  return <button style={style[type]}>{text}</button>;
}
