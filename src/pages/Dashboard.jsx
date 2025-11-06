import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { MoreVertical } from "lucide-react";

export default function Dashboard() {
  const data = [
    { month: "Jan", attendance: 20 },
    { month: "Feb", attendance: 50 },
    { month: "Mar", attendance: 70 },
    { month: "Apr", attendance: 80 },
    { month: "May", attendance: 70 },
    { month: "Jun", attendance: 65 },
    { month: "Jul", attendance: 40 },
    { month: "Aug", attendance: 75 },
    { month: "Sep", attendance: 60 },
    { month: "Oct", attendance: 50 },
    { month: "Nov", attendance: 30 },
    { month: "Dec", attendance: 80 },
  ];

  const attendanceDetails = [
    { date: 3, status: "Present" },
    { date: 4, status: "Absent" },
    { date: 5, status: "Present" },
    { date: 6, status: "Present" },
    { date: 7, status: "Present" },
    { date: 8, status: "Present" },
    { date: 9, status: "Present" },
    { date: 10, status: "Present" },
    { date: 11, status: "Absent" },
    { date: 13, status: "Present" },
    { date: 14, status: "Present" },
    { date: 15, status: "Present" },
    { date: 16, status: "Present" },
    { date: 17, status: "Present" },
    { date: 18, status: "Present" },
    { date: 19, status: "Present" },
  ];

  const presentDays = attendanceDetails.filter((a) => a.status === "Present").map((a) => a.date);
  const absentDays = attendanceDetails.filter((a) => a.status === "Absent").map((a) => a.date);

  const cols = [[], [], []];
  attendanceDetails.forEach((row, i) => cols[i % 3].push(row));

  return (
    <div className="h-screen overflow-hidden p-4 bg-gray-50">
      <div className="h-full grid grid-cols-12 gap-4">
        <div className="col-span-3 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 relative h-full">
            <div className="absolute top-3 right-3 text-gray-400 cursor-pointer">
              <MoreVertical size={16} />
            </div>

            <h4 className="text-gray-800 font-semibold mb-3">Your Profile</h4>
            <div className="text-center">
              <img
                src="https://via.placeholder.com/80"
                alt="Profile"
                className="w-20 h-20 rounded-full mx-auto mb-2"
              />
              <h3 className="font-semibold text-gray-800 text-base">Welcome Student</h3>
              <p className="text-gray-500 text-sm break-words">Class 5th B • Roll No: 21</p>
            </div>

            <div className="mt-4 space-y-2">
              <div className="bg-purple-50 flex justify-between items-center p-2 rounded-xl text-sm font-medium text-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-100 rounded-full" />
                  Assignments
                </div>
                <span className="text-purple-600 font-semibold">2/8 Completed</span>
              </div>

              <div className="bg-purple-50 flex justify-between items-center p-2 rounded-xl text-sm font-medium text-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-100 rounded-full" />
                  Fees
                </div>
                <span className="text-red-500 font-semibold">Pending</span>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600">
              <h4 className="text-gray-800 font-semibold mb-2">Holidays & Events</h4>
              <ul className="space-y-2">
                <li>
                  Republic Day <br />
                  <span className="text-gray-400 text-xs">26/01/2025</span>
                </li>
                <li>
                  Shivjayanti <br />
                  <span className="text-gray-400 text-xs">19/02/2025</span>
                </li>
                <li>
                  Maha Shivratri <br />
                  <span className="text-gray-400 text-xs">26/02/2025</span>
                </li>
                <li>
                  Dhulivandan <br />
                  <span className="text-gray-400 text-xs">14/03/2025</span>
                </li>
              </ul>
              <button className="mt-3 w-full py-2 bg-purple-100 hover:bg-purple-200 text-purple-600 rounded-xl font-medium text-sm">
                See All
              </button>
            </div>
          </div>
        </div>

        <div className="col-span-9 flex flex-col gap-4 h-full">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex justify-between items-start">
              <h3 className="font-semibold text-gray-700">Attendance Summary</h3>
              <div className="text-gray-400"><MoreVertical size={16} /></div>
            </div>

            <div className="mt-3" style={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  {/* gradient */}
                  <defs>
                    <linearGradient id="purpleGrad" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#c4b5fd" stopOpacity="1" />
                      <stop offset="50%" stopColor="#a78bfa" stopOpacity="1" />
                      <stop offset="100%" stopColor="#7c3aed" stopOpacity="1" />
                    </linearGradient>
                  </defs>

                  <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} />
                  <YAxis tick={{ fontSize: 12 }} axisLine={false} />
                  <Tooltip />
                  <Bar dataKey="attendance" fill="url(#purpleGrad)" radius={[8,8,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* stats row */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { title: "Lectures Attended", value: "19/23" },
              { title: "Attendance %", value: "75%" },
              { title: "Total Leaves", value: "12" },
            ].map((s, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-3 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{s.title}</p>
                  <h4 className="text-gray-800 font-semibold mt-1">{s.value}</h4>
                </div>
                <div className="text-gray-400"><MoreVertical size={14} /></div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 items-stretch h-full">
            <div className="w-1/3 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-700">October 2025</h3>
                <div className="text-gray-400"><MoreVertical size={14} /></div>
              </div>

              <div className="grid grid-cols-7 text-center text-xs font-medium text-gray-600 mb-2">
                {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d => <div key={d}>{d}</div>)}
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-sm">
                {Array.from({length:31},(_,i)=>i+1).map(day => {
                  const isPresent = presentDays.includes(day);
                  const isAbsent = absentDays.includes(day);
                  return (
                    <div key={day} className={`mx-auto inline-flex items-center justify-center w-7 h-7 rounded-full text-sm
                      ${isPresent ? "border-2 border-purple-300 text-purple-600 font-semibold" : ""}
                      ${isAbsent ? "border-2 border-red-300 text-red-500 font-semibold" : "text-gray-400"}`}>
                      {day}
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="w-2/3 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-gray-700">October 2025</h3>
                <div className="text-gray-400"><MoreVertical size={14} /></div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-b pb-2 mb-3 text-sm font-semibold text-gray-600">
                <div>Date</div>
                <div>Present</div>
                <div>Date</div>
              </div>

              <div className="flex gap-4 flex-1">
                {cols.map((col, ci) => (
                  <div key={ci} className="flex-1 space-y-2">
                    {col.map(row => (
                      <div key={row.date} className={`flex items-center justify-between px-4 py-2 rounded-lg
                        ${row.status === "Absent" ? "bg-red-50 text-red-600" : "bg-purple-50 text-purple-700"}`}>
                        <span>{row.date}</span>
                        <span className="font-medium">{row.status}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
