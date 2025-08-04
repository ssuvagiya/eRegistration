// import React, { useState } from 'react';
// import applications from '../application.json'

// const TrackingPage = () => {
//   const [appId, setAppId] = useState('');
//   const [application, setApplication] = useState(null);

//   const fetchApp = () => {
//     const found = applications.find((a) => a.appId === appId);
//     setApplication(found || null);
//   };

//   return (
//     <div className="pt-24 p-6 max-w-xl mx-auto">
//       <h2 className="text-xl font-semibold mb-4">Track Your Application</h2>
//       <h5 className=" font-semibold mb-4">Back To Home</h5>
//       <input
//         className="w-full border p-2 mb-4"
//         placeholder="Enter Application ID"
//         value={appId}
//         onChange={(e) => setAppId(e.target.value)}
//       />
//       <button onClick={fetchApp} className="bg-blue-600 text-white px-4 py-2 rounded">
//         Track
//       </button>

//       {application && (
//         <div className="mt-6 p-4 border bg-white rounded shadow">
//           <h3 className="font-semibold mb-2">Application ID: {application.appId}</h3>
//           <p>Status: {application.status}</p>
//           <h4 className="mt-4 font-semibold">Department Responses:</h4>
//           <ul className="list-disc ml-6 text-sm mt-2">
//             {Object.entries(application.departmentResponses).map(([dept, res]) => (
//               <li key={dept}>
//                 {dept}: {res ? (res.approved ? '✅ Approved' : '❌ Rejected') : '⏳ Pending'}
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TrackingPage;

import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import applications from '../application.json';

const TrackingPage = () => {
  const [appId, setAppId] = useState('');
  const [application, setApplication] = useState(null);

  const fetchApp = () => {
    const found = applications.find((a) => a.appId === appId.trim());
    setApplication(found || null);
  };

  const columns = [
    {
      name: 'विभाग',
      selector: row => row.department,
      sortable: true,
    },
    {
      name: 'स्थिती',
      selector: row => row.status,
      cell: row => {
        if (!row.response) return '⏳ प्रलंबित';
        return row.response.approved ? '✅ मंजूर' : '❌ नाकारले';
      },
    },
    // {
    //   name: 'शेरा',
    //   selector: row => row.response?.remark || '—',
    // }
  ];

  const responseData = application
    ? Object.entries(application.departmentResponses || {}).map(([dept, res]) => ({
        department: dept,
        response: res
      }))
    : [];

  return (
    <div className="pt-24 p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">तुमचा अर्ज ट्रॅक करा</h2>
      <button
        className="text-blue-600 underline mb-4"
        onClick={() => window.location.href = '/'}
      >
        मुख्य पानावर परत जा
      </button>

      <input
        className="w-full border p-2 mb-4 rounded"
        placeholder="अर्ज क्रमांक टाका (App ID)"
        value={appId}
        onChange={(e) => setAppId(e.target.value)}
      />
      <button onClick={fetchApp} className="bg-blue-600 text-white px-4 py-2 rounded">
        ट्रॅक करा
      </button>

      {application ? (
        <div className="mt-6 p-4 border bg-white rounded shadow">
          <h3 className="font-semibold mb-2">अर्ज क्रमांक: {application.appId}</h3>
          <p className="mb-4">सध्याची स्थिती: <strong>{application.status === 'forwarded' ? 'पाठवले' : 'प्रलंबित'}</strong></p>

          <h4 className="font-semibold mb-2">विभाग प्रतिसाद:</h4>
          <DataTable
            columns={columns}
            data={responseData}
            noHeader
            pagination
            highlightOnHover
            dense
          />
        </div>
      ) : appId && (
        <p className="mt-4 text-red-600">अर्ज सापडला नाही. कृपया अचूक App ID टाका.</p>
      )}
    </div>
  );
};

export default TrackingPage;
