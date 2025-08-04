import React, { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, LabelList,
  PieChart, Pie, Cell, Legend, LineChart, Line, ScatterChart, Scatter,
  AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A569BD', '#E74C3C', '#17A2B8', '#28A745'];

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Using the provided JSON data directly since we don't have an actual API
    const jsonData = [
      {
        "account_id": "123456",
        "account_status": "ACTIVE",
        "age": 30,
        "amount_spent": 2000.75,
        "balance": 1500.25,
        "business_city": "Mumbai",
        "business_name": "ABC Corp",
        "business_street": "MG Road",
        "business_street2": "Andheri",
        "capabilities0": true,
        "capabilities1": false,
        "capabilities2": false,
        "capabilities3": true,
        "capabilities4": false,
        "capabilities5": false,
        "capabilities6": false,
        "capabilities7": true,
        "capabilities8": false,
        "capabilities9": false,
        "capabilities10": false,
        "capabilities11": true,
        "created_time": "2022-06-15T10:30:00",
        "currency": "INR",
        "id": "acc_987654",
        "is_personal": false,
        "name": "ABC Main Account",
        "offsite_pixels_tos_accepted": true,
        "spend_cap": 10000,
        "category": "Retail"
      },
      {
        "account_id": "123457",
        "account_status": "ACTIVE",
        "age": 32,
        "amount_spent": 6500.75,
        "balance": 1800.50,
        "business_city": "Delhi",
        "business_name": "XYZ Ltd",
        "business_street": "Ring Road",
        "business_street2": "South Ex",
        "capabilities0": true,
        "capabilities1": true,
        "capabilities2": false,
        "capabilities3": false,
        "capabilities4": true,
        "capabilities5": false,
        "capabilities6": false,
        "capabilities7": false,
        "capabilities8": false,
        "capabilities9": true,
        "capabilities10": true,
        "capabilities11": false,
        "created_time": "2023-01-10T09:00:00",
        "currency": "INR",
        "id": "acc_123456",
        "is_personal": true,
        "name": "XYZ Business",
        "offsite_pixels_tos_accepted": true,
        "spend_cap": 12000,
        "category": "Finance"
      },
      {
        "account_id": "123458",
        "account_status": "INACTIVE",
        "age": 28,
        "amount_spent": 4500.75,
        "balance": 2100.25,
        "business_city": "Goa",
        "business_name": "DEF Pvt Ltd",
        "business_street": "Church Street",
        "business_street2": "Panaji",
        "capabilities0": false,
        "capabilities1": false,
        "capabilities2": false,
        "capabilities3": false,
        "capabilities4": true,
        "capabilities5": true,
        "capabilities6": false,
        "capabilities7": true,
        "capabilities8": false,
        "capabilities9": false,
        "capabilities10": true,
        "capabilities11": false,
        "created_time": "2021-11-20T12:15:00",
        "currency": "INR",
        "id": "acc_111222",
        "is_personal": false,
        "name": "DEF Branch",
        "offsite_pixels_tos_accepted": false,
        "spend_cap": 9000,
        "category": "Tourism"
      },
      {
        "account_id": "123459",
        "account_status": "ACTIVE",
        "age": 35,
        "amount_spent": 7200.00,
        "balance": 1000.00,
        "business_city": "Bangalore",
        "business_name": "GHI Solutions",
        "business_street": "IT Park Road",
        "business_street2": "Whitefield",
        "capabilities0": true,
        "capabilities1": true,
        "capabilities2": true,
        "capabilities3": true,
        "capabilities4": true,
        "capabilities5": true,
        "capabilities6": true,
        "capabilities7": true,
        "capabilities8": true,
        "capabilities9": true,
        "capabilities10": true,
        "capabilities11": true,
        "created_time": "2024-02-01T08:00:00",
        "currency": "INR",
        "id": "acc_333444",
        "is_personal": false,
        "name": "GHI Hub",
        "offsite_pixels_tos_accepted": true,
        "spend_cap": 20000,
        "category": "IT"
      },
      {
        "account_id": "123460",
        "account_status": "ACTIVE",
        "age": 40,
        "amount_spent": 5000.25,
        "balance": 2500.00,
        "business_city": "Chennai",
        "business_name": "JKL Textiles",
        "business_street": "Textile Street",
        "business_street2": "T. Nagar",
        "capabilities0": false,
        "capabilities1": true,
        "capabilities2": false,
        "capabilities3": false,
        "capabilities4": false,
        "capabilities5": false,
        "capabilities6": false,
        "capabilities7": false,
        "capabilities8": false,
        "capabilities9": false,
        "capabilities10": false,
        "capabilities11": false,
        "created_time": "2022-08-18T14:20:00",
        "currency": "INR",
        "id": "acc_555666",
        "is_personal": true,
        "name": "JKL Main",
        "offsite_pixels_tos_accepted": true,
        "spend_cap": 8000,
        "category": "Textile"
      },
      // Adding more rows for better visualization
      {
        "account_id": "123461",
        "account_status": "ACTIVE",
        "age": 29,
        "amount_spent": 3200.50,
        "balance": 1200.75,
        "business_city": "Pune",
        "business_name": "MNO Tech",
        "business_street": "Tech Street",
        "business_street2": "Baner",
        "capabilities0": true,
        "capabilities1": false,
        "capabilities2": true,
        "capabilities3": false,
        "capabilities4": true,
        "capabilities5": false,
        "capabilities6": true,
        "capabilities7": false,
        "capabilities8": true,
        "capabilities9": false,
        "capabilities10": true,
        "capabilities11": false,
        "created_time": "2023-05-12T11:45:00",
        "currency": "INR",
        "id": "acc_777888",
        "is_personal": false,
        "name": "MNO Tech Hub",
        "offsite_pixels_tos_accepted": true,
        "spend_cap": 15000,
        "category": "Technology"
      },
      {
        "account_id": "123462",
        "account_status": "ACTIVE",
        "age": 38,
        "amount_spent": 8500.00,
        "balance": 3200.00,
        "business_city": "Hyderabad",
        "business_name": "PQR Healthcare",
        "business_street": "Medical Street",
        "business_street2": "Hitec City",
        "capabilities0": true,
        "capabilities1": true,
        "capabilities2": false,
        "capabilities3": true,
        "capabilities4": false,
        "capabilities5": true,
        "capabilities6": false,
        "capabilities7": true,
        "capabilities8": false,
        "capabilities9": true,
        "capabilities10": false,
        "capabilities11": true,
        "created_time": "2023-09-30T16:20:00",
        "currency": "INR",
        "id": "acc_999000",
        "is_personal": true,
        "name": "PQR Health",
        "offsite_pixels_tos_accepted": true,
        "spend_cap": 18000,
        "category": "Healthcare"
      },
      {
        "account_id": "123463",
        "account_status": "INACTIVE",
        "age": 45,
        "amount_spent": 1800.25,
        "balance": 500.00,
        "business_city": "Kolkata",
        "business_name": "STU Manufacturing",
        "business_street": "Industrial Area",
        "business_street2": "Salt Lake",
        "capabilities0": false,
        "capabilities1": false,
        "capabilities2": false,
        "capabilities3": true,
        "capabilities4": false,
        "capabilities5": false,
        "capabilities6": true,
        "capabilities7": false,
        "capabilities8": false,
        "capabilities9": false,
        "capabilities10": false,
        "capabilities11": true,
        "created_time": "2021-03-15T13:10:00",
        "currency": "INR",
        "id": "acc_111000",
        "is_personal": false,
        "name": "STU Factory",
        "offsite_pixels_tos_accepted": false,
        "spend_cap": 6000,
        "category": "Manufacturing"
      }
    ];

    setData(jsonData);
  }, []);

  // Process data for different visualizations
  const categoryData = data.reduce((acc, item) => {
    const existing = acc.find(cat => cat.category === item.category);
    if (existing) {
      existing.amount_spent += item.amount_spent;
      existing.count += 1;
    } else {
      acc.push({
        category: item.category,
        amount_spent: item.amount_spent,
        count: 1
      });
    }
    return acc;
  }, []);

  const statusData = data.reduce((acc, item) => {
    const existing = acc.find(status => status.account_status === item.account_status);
    if (existing) {
      existing.count += 1;
      existing.total_spent += item.amount_spent;
    } else {
      acc.push({
        account_status: item.account_status,
        count: 1,
        total_spent: item.amount_spent
      });
    }
    return acc;
  }, []);

  const ageVsSpendData = data.map(item => ({
    age: item.age,
    amount_spent: item.amount_spent,
    balance: item.balance,
    business_name: item.business_name
  }));

  const capabilityData = data.map(item => {
    const capabilityCount = Object.keys(item)
      .filter(key => key.startsWith('capabilities') && item[key] === true)
      .length;
    return {
      business_name: item.business_name.split(' ')[0], // Short name
      capabilities: capabilityCount,
      amount_spent: item.amount_spent,
      spend_cap: item.spend_cap
    };
  });

  const timelineData = data.map(item => ({
    created_date: new Date(item.created_time).toLocaleDateString(),
    amount_spent: item.amount_spent,
    balance: item.balance,
    business_name: item.business_name.split(' ')[0]
  })).sort((a, b) => new Date(a.created_date) - new Date(b.created_date));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow">
          <p className="font-semibold">{`${label}`}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {`${entry.dataKey}: ${typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Business Intelligence Dashboard
        </h1>
        
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-600">Total Accounts</h3>
            <p className="text-3xl font-bold text-blue-600">{data.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-600">Total Spent</h3>
            <p className="text-3xl font-bold text-green-600">
              ₹{data.reduce((sum, item) => sum + item.amount_spent, 0).toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-600">Active Accounts</h3>
            <p className="text-3xl font-bold text-purple-600">
              {data.filter(item => item.account_status === 'ACTIVE').length}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-600">Avg Age</h3>
            <p className="text-3xl font-bold text-orange-600">
              {Math.round(data.reduce((sum, item) => sum + item.age, 0) / data.length)}
            </p>
          </div>
        </div>

        {/* Chart Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* 1. Bar Chart - Amount Spent by City */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Amount Spent by City</h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="business_city" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="amount_spent" fill="#3B82F6">
                  <LabelList
                    dataKey="amount_spent"
                    position="top"
                    style={{ fill: '#1F2937', fontWeight: 'bold', fontSize: 12 }}
                    formatter={(value) => `₹${value.toLocaleString()}`}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 2. Pie Chart - Category Distribution */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Spending by Category</h2>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Pie
                  data={categoryData}
                  dataKey="amount_spent"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label={({ category, amount_spent }) => 
                    `${category}: ₹${amount_spent.toLocaleString()}`
                  }
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* 3. Scatter Plot - Age vs Amount Spent */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Age vs Amount Spent</h2>
            <ResponsiveContainer width="100%" height={350}>
              <ScatterChart data={ageVsSpendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="age" name="Age" />
                <YAxis dataKey="amount_spent" name="Amount Spent" />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  content={<CustomTooltip />}
                />
                <Scatter name="Accounts" dataKey="amount_spent" fill="#10B981" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          {/* 4. Area Chart - Timeline Analysis */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Account Creation Timeline</h2>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="created_date" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="amount_spent" 
                  stackId="1"
                  stroke="#8B5CF6" 
                  fill="#8B5CF6" 
                  fillOpacity={0.6}
                />
                <Area 
                  type="monotone" 
                  dataKey="balance" 
                  stackId="2"
                  stroke="#F59E0B" 
                  fill="#F59E0B" 
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* 5. Line Chart - Capabilities vs Performance */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Capabilities vs Spending</h2>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={capabilityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="business_name" />
                <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="capabilities" 
                  stroke="#EF4444" 
                  strokeWidth={3}
                  dot={{ fill: '#EF4444', strokeWidth: 2, r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="amount_spent" 
                  stroke="#06B6D4" 
                  strokeWidth={3}
                  dot={{ fill: '#06B6D4', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 6. Radar Chart - Account Status Analysis */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Account Status Overview</h2>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={statusData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="account_status" />
                <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} />
                <Radar
                  name="Count"
                  dataKey="count"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.3}
                />
                <Radar
                  name="Total Spent"
                  dataKey="total_spent"
                  stroke="#82ca9d"
                  fill="#82ca9d"
                  fillOpacity={0.3}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Account Details</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-2 text-left">Business Name</th>
                  <th className="px-4 py-2 text-left">City</th>
                  <th className="px-4 py-2 text-left">Category</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-right">Amount Spent</th>
                  <th className="px-4 py-2 text-right">Balance</th>
                  <th className="px-4 py-2 text-right">Spend Cap</th>
                  <th className="px-4 py-2 text-center">Age</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-2 font-medium">{item.business_name}</td>
                    <td className="px-4 py-2">{item.business_city}</td>
                    <td className="px-4 py-2">{item.category}</td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        item.account_status === 'ACTIVE' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {item.account_status}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right">₹{item.amount_spent.toLocaleString()}</td>
                    <td className="px-4 py-2 text-right">₹{item.balance.toLocaleString()}</td>
                    <td className="px-4 py-2 text-right">₹{item.spend_cap.toLocaleString()}</td>
                    <td className="px-4 py-2 text-center">{item.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;



// import React, { useEffect, useState } from 'react';
// import {
//   BarChart, Bar, XAxis, Tooltip, CartesianGrid, ResponsiveContainer, LabelList,
//   PieChart, Pie, Cell, Legend
// } from 'recharts';

// const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A569BD', '#E74C3C'];

// function App() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     fetch('http://localhost:3001/api')
//       .then((res) => res.json())
//       .then((json) => setData(json))
//       .catch((err) => console.error('Error fetching data:', err));
//   }, []);

//   return (
//     <div style={{ padding: '2rem', backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
//       <h2>BI Dashboard</h2>

//       {/* Bar Chart */}
//       <div style={{ marginBottom: '3rem' }}>
//         <ResponsiveContainer width="100%" height={400}>
//           <BarChart data={data}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="business_city" />
//             {/* YAxis removed */}
//             <Tooltip />
//             <Bar dataKey="amount_spent" fill="#8884d8">
//               <LabelList
//                 dataKey="amount_spent"
//                 position="top"
//                 style={{
//                   fill: '#000000',
//                   fontWeight: 'bold',
//                   fontSize: 14
//                 }}
//               />
//             </Bar>
//           </BarChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Pie Chart */}
//       <div>
//         <ResponsiveContainer width="100%" height={400}>
//           <PieChart>
//             <Tooltip />
//             <Legend />
//             <Pie
//               data={data}
//               dataKey="amount_spent"
//               nameKey="business_city"
//               cx="50%"
//               cy="50%"
//               outerRadius={130}
//               label
//             >
//               {data.map((entry, index) => (
//                 <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//               ))}
//             </Pie>
//           </PieChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

// export default App;


