import StatCard from "../all components/statcard"

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

function Dashboard() {

const data = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 22000 },
  { month: "May", revenue: 28000 },
  { month: "Jun", revenue: 32000 }
]

const activities = [
  
]

  return (

    <div>

      <h1>Dashboard</h1>

      
      <div className="stats">
        <StatCard title="Total Users" value="5646" />
        <StatCard title="Total Sales" value="7878" />
        <StatCard title="Revenue" value="₹6,79,000" />
        <StatCard title="Growth" value="+19%" />
      </div>

      <div className="dashboard-bottom">

        <div className="card">
          <h3>Revenue Chart</h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3}/>
            </LineChart>
          </ResponsiveContainer>

        </div>

        {}
        <div className="card">
          <h3>Recent Activity</h3>

          <ul>
            {activities.map((item,index)=>(
              <li key={index}>{item}</li>
            ))}
          </ul>

        </div>

      </div>

    </div>
  )
}

export default Dashboard