import { useEffect, useState } from 'react'
import mockData from '../services/mockData'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#FF512F','#FF8A65','#FFD54F','#90CAF9']

export default function Analytics(){
  const [data,setData] = useState([])

  useEffect(()=>{ async function load(){ const d = await mockData.getMacros(); setData(d) } load() },[])

  return (
    <section>
      <h2 style={{color:'var(--brand)'}}>Analytics</h2>
      <div className="card" style={{height:300,marginTop:12}}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} label>
              {data.map((entry, index) => (<Cell key={`c-${index}`} fill={COLORS[index % COLORS.length]} />))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
