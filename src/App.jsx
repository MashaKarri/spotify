import { Sidebar } from "./components/Sidebar.jsx";
import { TrackList } from "./components/TrackList.jsx";
import { AudioProvider } from "./context/AudioContext.jsx";

import { Layout } from "./App.styled.js";

function App() {
  return (
    <AudioProvider>
      <Layout>
        <Sidebar />
        <TrackList />
      </Layout>
    </AudioProvider>
  );
}

export default App;
