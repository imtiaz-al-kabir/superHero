
import Header from "./components/Header";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-screen md:h-[calc(100vh-2rem)] m-0 md:m-4 bg-[#f5f5f5] rounded-none md:rounded-4xl overflow-y-auto md:overflow-hidden relative shadow-none md:shadow-2xl">
      <Header />
      <main className="h-full">
        <Hero />
      </main>
    </div>
  );
}

export default App;
