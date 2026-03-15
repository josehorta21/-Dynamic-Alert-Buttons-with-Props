function AlertButton({ message, children }) {
    const handleClick = () => {
      alert(message);
      console.log(message);
    };
  
    return (
      <button className="alert-button" onClick={handleClick}>
        {children}
      </button>
    );
  }
  
  export default AlertButton;