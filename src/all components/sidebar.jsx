import { Link } from "react-router-dom"

function Sidebar() {

  return (

    <div className="sidebar">

      <h2>Admin Dashboard</h2>

      <nav>

        <Link to="/">Dashboard</Link>

        <Link to="/users">Users</Link>

        <Link to="/products">Products</Link>

        <Link to="/settings">Settings</Link>

      </nav>

    </div>

  )

}

export default Sidebar