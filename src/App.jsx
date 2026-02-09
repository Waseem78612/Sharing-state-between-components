import "./App.css";
import IndependentPanelsWithLocalState from "./Components/IndependentPanelsWithLocalState";
import SharingStateBetweenComponents from "./Components/SharingStateBetweenComponents";
import SyncedInputs from "./Components/syncedInputs";
import FilteringList from "./Components/FilteringList";
function App() {
  return (
    <>
      <h1 className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent text-6xl font-bold tracking-tight mb-4">
        Sharing State Between Components
      </h1>
      <IndependentPanelsWithLocalState />
      <SharingStateBetweenComponents />
      <SyncedInputs />
      <FilteringList />
    </>
  );
}

export default App;
