import "./App.css";
import EHeader from "./elements/EHeader";
import Thing from "./fc/FCFirst";

function App() {
  return (
    <div>
      {EHeader}
      Kol tuv! <br />
      <Thing name={"Simcha"} />
    </div>
  );
}

export default App;
