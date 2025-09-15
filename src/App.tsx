import { Link, Outlet } from "react-router"


function App() {

  return (
    <>
      <h1 className="bg-cyan-600 text-5xl text-center">React Router </h1>

      <nav className="flex gap-6 justify-center items-center mt-16">
        <Link className="py-2 px-5 border bg-green-500 text-white" to="/">Main</Link>
        <Link className="py-2 px-5 border bg-green-500 text-white" to="/home">Home</Link>
        <Link className="py-2 px-5 border bg-green-500 text-white" to="/about">About</Link>
        <Link className="py-2 px-5 border bg-green-500 text-white" to="/contact">Contact</Link>
      </nav>
      <div className="bg-fuchsia-700 text-center py-3 text-white text-2xl">
        <Outlet />
      </div>
    </>
  )
}

export default App
