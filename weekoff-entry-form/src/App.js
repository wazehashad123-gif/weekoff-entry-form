import React from "react";

const days = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday"
];
const columns = ["All", "1st", "2nd", "3rd", "4th", "5th"];
const dropdownOptions = ["Full Day", "1st Half", "2nd Half"];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-8">
      <div className="w-full max-w-5xl bg-white rounded shadow p-6">
        <div className="mb-6 text-xl font-semibold">Add Work Calendar</div>
        <div className="mb-2 flex items-center">
          <input type="checkbox" id="halfWeekend" className="mr-2" />
          <label htmlFor="halfWeekend" className="font-medium">
            Half working day & half weekend
          </label>
        </div>
        <div className="overflow-auto">
          <table className="min-w-full border">
            <thead>
              <tr className="bg-gray-100 text-sm">
                <th className="py-2 px-3 border w-32"> </th>
                {columns.map(col => (
                  <th key={col} className="py-2 px-3 border">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map(day => (
                <tr key={day} className="text-sm">
                  <td className="py-2 px-3 border font-medium">{day}</td>
                  {columns.map((col, ci) => (
                    <td key={ci} className="py-2 px-3 border">
                      {/* Checkbox for the simple view */}
                      <input type="checkbox" className="mr-2" />
                      {/* Dropdown for Full Day, 1st Half, 2nd Half (just shown for demo, you may enhance as needed) */}
                      <select className="border rounded px-2 py-1 ml-1">
                        {dropdownOptions.map(option => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex gap-3">
          <button className="bg-blue-500 text-white px-5 py-2 rounded shadow hover:bg-blue-600">
            Save
          </button>
          <button className="bg-gray-300 px-5 py-2 rounded shadow hover:bg-gray-400">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;


