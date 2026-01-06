import "./App.css";
import { Button } from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert type="error" />
        <Alert type="success" />
        <Alert type="info" />
        <Alert type="warning" />
      </div>
      <hr />
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button type="primary" text="Primary" />
        <Button type="secondary" text="Secondary" />
        <Button type="error" text="Error" />
        <Button type="success" text="Success" />
      </div>
    </div>
  );
}

export default App;
