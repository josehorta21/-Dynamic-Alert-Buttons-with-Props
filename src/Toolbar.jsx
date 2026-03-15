import AlertButton from "./AlertButton";

function Toolbar() {
  const buttons = [
    { id: 1, message: "Downloading!", children: "Download File" },
    { id: 2, message: "Sharing!", children: "Share Document" },
    { id: 3, message: "Saving changes!", children: "Save Changes" },
    { id: 4, message: "Uploading image!", children: "Upload Image" },
  ];

  return (
    <section className="toolbar-wrapper">
      <div className="info-card">
        <h1>Dynamic Toolbar Assignment</h1>
        <p>
          This React application demonstrates dynamic rendering using the
          <strong> .map() </strong>
          function, passing object properties as props, and using the
          <strong> key </strong>
          prop when rendering lists.
        </p>
      </div>

      <div className="toolbar">
        {buttons.map((button) => (
          <AlertButton
            key={button.id}
            message={button.message}
          >
            {button.children}
          </AlertButton>
        ))}
      </div>

      <div className="instructions-card">
        <h2>How it works</h2>
        <ul>
          <li>The buttons are generated from an array of objects.</li>
          <li>Each object passes data as props to AlertButton.</li>
          <li>The button label is rendered using the children prop.</li>
          <li>Each rendered component has a unique key prop.</li>
        </ul>
      </div>
    </section>
  );
}

export default Toolbar;