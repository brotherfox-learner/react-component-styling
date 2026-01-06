// Start coding here
import errorIcon from "../assets/frown.svg";
import successIcon from "../assets/check-circle.svg";
import infoIcon from "../assets/alert-circle.svg";
import warningIcon from "../assets/alert-triangle.svg";

function Alert({ type }) {
  const style = {
    error: {
      backgroundColor: "#F9C7C7",
      color: "black",
      padding: "10px 16px",
      borderRadius: "4px",
      border: "none",
      boxSizing: "border-box",
      width: "400px",
      height: "50px",
      display: "flex",
      alignItems: "center",
      justifyContent: "start",
      textAlign: "center",
      gap: "10px",
    },
    success: {
      backgroundColor: "#CEF7CD",
      color: "black",
      padding: "10px 16px",
      borderRadius: "4px",
      border: "none",
      boxSizing: "border-box",
      width: "400px",
      height: "50px",
      display: "flex",
      alignItems: "center",
      justifyContent: "start",
      textAlign: "center",
      gap: "10px",
    },
    info: {
      backgroundColor: "#F9EBC7",
      color: "black",
      padding: "10px 16px",
      borderRadius: "4px",
      border: "none",
      boxSizing: "border-box",
      width: "400px",
      height: "50px",
      display: "flex",
      alignItems: "center",
      justifyContent: "start",
      textAlign: "center",
      gap: "10px",
    },
    warning: {
      backgroundColor: "#F9D9C7",
      color: "black",
      padding: "10px 16px",
      borderRadius: "4px",
      border: "none",
      boxSizing: "border-box",
      width: "400px",
      height: "50px",
      display: "flex",
      alignItems: "center",
      justifyContent: "start",
      textAlign: "center",
      gap: "10px",
    },
    img: {
      error: {
        src: errorIcon,
        filter:
          "brightness(0) saturate(100%) invert(27%) sepia(95%) saturate(1352%) hue-rotate(331deg) brightness(91%) contrast(88%)", // #DE5753
      },
      success: {
        src: successIcon,
        filter:
          "brightness(0) saturate(100%) invert(64%) sepia(47%) saturate(1234%) hue-rotate(118deg) brightness(95%) contrast(86%)", // #26B795
      },
      info: {
        src: infoIcon,
        filter:
          "brightness(0) saturate(100%) invert(60%) sepia(97%) saturate(1234%) hue-rotate(1deg) brightness(102%) contrast(95%)", // #074EE8
      },
      warning: {
        src: warningIcon,
        filter:
          "brightness(0) saturate(80%) invert(17%) sepia(90%) saturate(1000%) hue-rotate(300deg) brightness(90%) contrast(90%)", // #F39800
      },
    },
  };
  return (
    <div style={style[type]}>
      <img
        src={style.img[type].src}
        style={{ filter: style.img[type].filter }}
        alt={`${type} alert icon`}
      />
      This is {type} alert box
    </div>
  );
}

export default Alert;
