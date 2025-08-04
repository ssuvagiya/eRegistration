// // DepartmentViewDashboard.jsx – Upgraded look + popup modal for action buttons
// import React, { useState } from 'react';
// import DataTable from 'react-data-table-component';
// import { Button, Input, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

// const departmentUsers = [
//   { name: 'उद्योग विभाग', deptKey: 'उद्योग विभाग' },
//   { name: 'पर्यावरण विभाग', deptKey: 'पर्यावरण विभाग' },
//   { name: 'अन्न व औषध प्रशासन', deptKey: 'अन्न व औषध प्रशासन' }
// ];

// const sampleApplications = [
//   { id: 'APP001', entityName: 'साई इंडस्ट्रीज', applicant: 'राम कदम', activity: 'उत्पादन', mobile: '9876543210', department: 'उद्योग विभाग', status: 'pending', remarks: '' },
//   { id: 'APP002', entityName: 'शिवम सर्व्हिसेस', applicant: 'सीता नाईक', activity: 'सेवा', mobile: '9123456789', department: 'पर्यावरण विभाग', status: 'pending', remarks: '' },
//   { id: 'APP003', entityName: 'ज्ञानदीप फार्मा', applicant: 'अर्जुन पाटील', activity: 'उत्पादन', mobile: '9988776655', department: 'उद्योग विभाग', status: 'pending', remarks: '' },
//   { id: 'APP004', entityName: 'जनसेवा फूड्स', applicant: 'नीलम मोरे', activity: 'सेवा', mobile: '9012345678', department: 'अन्न व औषध प्रशासन', status: 'pending', remarks: '' }
// ];

// const DepartmentViewDashboard = () => {
//   const [departmentUser, setDepartmentUser] = useState(departmentUsers[0]);
//   const [appList, setAppList] = useState(() => {
//     const local = localStorage.getItem('dept_apps');
//     return local ? JSON.parse(local) : sampleApplications;
//   });
//   const [expandedId, setExpandedId] = useState(null);
//   const [activeApp, setActiveApp] = useState(null);
//   const [modal, setModal] = useState(false);

//   const toggleModal = () => setModal(!modal);

//   const handleAction = (action) => {
//     const updated = appList.map((app) =>
//       app.id === activeApp.id ? { ...app, status: action, remarks: activeApp.remarks } : app
//     );
//     setAppList(updated);
//     localStorage.setItem('dept_apps', JSON.stringify(updated));
//     toggleModal();
//   };

//   const handleRemarkChange = (value) => {
//     setActiveApp({ ...activeApp, remarks: value });
//   };

//   const getStatusBadge = (status) => {
//     const bg = status === 'accepted' ? '#16a34a' : status === 'rejected' ? '#dc2626' : '#f59e0b';
//     const label = status === 'accepted' ? 'स्वीकृत' : status === 'rejected' ? 'नाकारणे' : 'प्रलंबित';
//     return <span style={{ background: bg, color: 'white', padding: '2px 12px', borderRadius: '20px', fontSize: '12px' }}>{label}</span>;
//   };

//   const filteredApps = appList.filter(app => app.department === departmentUser.deptKey);

//   const columns = [
//     { name: 'अर्ज क्रमांक', selector: row => row.id, sortable: true },
//     { name: 'संस्थेचे नाव', selector: row => row.entityName },
//     { name: 'अर्जदार', selector: row => row.applicant },
//     { name: 'प्रकार', selector: row => row.activity },
//     { name: 'मोबाईल', selector: row => row.mobile },
//     { name: 'स्थिती', cell: row => getStatusBadge(row.status) },
//     {
//       name: 'क्रिया',
//       cell: row => (
//         <Button
//           color="primary"
//           size="sm"
//           style={{ background: '#1e3a8a', borderColor: '#1e3a8a' }}
//           onClick={() => { setActiveApp(row); toggleModal(); }}
//         >
//           कृती
//         </Button>
//       )
//     }
//   ];

//   return (
//     <div style={{ padding: '30px', backgroundColor: '#eef2f7', minHeight: '100vh' }}>
//       <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//         <h2 style={{ color: '#1e3a8a' }}>{departmentUser.name} साठी अर्ज डॅशबोर्ड</h2>
//         <div>
//           <label><strong>विभाग लॉगिन:</strong></label>
//           <select
//             value={departmentUser.deptKey}
//             onChange={(e) => setDepartmentUser(departmentUsers.find(d => d.deptKey === e.target.value))}
//             style={{ marginLeft: '10px', padding: '6px', borderRadius: '4px' }}
//           >
//             {departmentUsers.map((user, idx) => (
//               <option key={idx} value={user.deptKey}>{user.name}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       <div style={{ background: 'white', borderRadius: '10px', padding: '20px', boxShadow: '0 0 12px rgba(0,0,0,0.05)' }}>
//         <DataTable
//           columns={columns}
//           data={filteredApps}
//           highlightOnHover
//           pagination
//           striped
//         />
//       </div>

//       {/* Action Modal */}
//       <Modal isOpen={modal} toggle={toggleModal}>
//         <ModalHeader toggle={toggleModal}>अर्ज तपशील</ModalHeader>
//         <ModalBody>
//           {activeApp && (
//             <>
//               <p><strong>अर्ज क्रमांक:</strong> {activeApp.id}</p>
//               <p><strong>संस्था:</strong> {activeApp.entityName}</p>
//               <p><strong>अर्जदार:</strong> {activeApp.applicant}</p>
//               <p><strong>प्रकार:</strong> {activeApp.activity}</p>
//               <p><strong>मोबाईल:</strong> {activeApp.mobile}</p>
//               <Input
//                 type="textarea"
//                 placeholder="टीप लिहा..."
//                 value={activeApp.remarks}
//                 onChange={(e) => handleRemarkChange(e.target.value)}
//               />
//             </>
//           )}
//         </ModalBody>
//         <ModalFooter>
//           <Button color="success" onClick={() => handleAction('accepted')}>स्वीकारा</Button>{' '}
//           <Button color="danger" onClick={() => handleAction('rejected')}>नाकारणे</Button>{' '}
//           <Button color="secondary" onClick={toggleModal}>बंद</Button>
//         </ModalFooter>
//       </Modal>
//     </div>
//   );
// };

// export default DepartmentViewDashboard;

// DepartmentViewDashboard.jsx – Upgraded look + popup modal for action buttons + logout
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

const departmentUsers = [
  { name: 'उद्योग विभाग', deptKey: 'उद्योग विभाग' },
  { name: 'पर्यावरण विभाग', deptKey: 'पर्यावरण विभाग' },
  { name: 'अन्न व औषध प्रशासन', deptKey: 'अन्न व औषध प्रशासन' }
];

const sampleApplications = [
  { id: 'APP001', entityName: 'साई इंडस्ट्रीज', applicant: 'राम कदम', activity: 'उत्पादन', mobile: '9876543210', department: 'उद्योग विभाग', status: 'pending', remarks: '' },
  { id: 'APP002', entityName: 'शिवम सर्व्हिसेस', applicant: 'सीता नाईक', activity: 'सेवा', mobile: '9123456789', department: 'पर्यावरण विभाग', status: 'pending', remarks: '' },
  { id: 'APP003', entityName: 'ज्ञानदीप फार्मा', applicant: 'अर्जुन पाटील', activity: 'उत्पादन', mobile: '9988776655', department: 'उद्योग विभाग', status: 'pending', remarks: '' },
  { id: 'APP004', entityName: 'जनसेवा फूड्स', applicant: 'नीलम मोरे', activity: 'सेवा', mobile: '9012345678', department: 'अन्न व औषध प्रशासन', status: 'pending', remarks: '' }
];

const DepartmentViewDashboard = () => {
  const [departmentUser, setDepartmentUser] = useState(departmentUsers[0]);
  const [appList, setAppList] = useState(() => {
    const local = localStorage.getItem('dept_apps');
    return local ? JSON.parse(local) : sampleApplications;
  });
  const [expandedId, setExpandedId] = useState(null);
  const [activeApp, setActiveApp] = useState(null);
  const [modal, setModal] = useState(false);

  const toggleModal = () => setModal(!modal);

  const handleAction = (action) => {
    const updated = appList.map((app) =>
      app.id === activeApp.id ? { ...app, status: action, remarks: activeApp.remarks } : app
    );
    setAppList(updated);
    localStorage.setItem('dept_apps', JSON.stringify(updated));
    toggleModal();
  };

  const handleRemarkChange = (value) => {
    setActiveApp({ ...activeApp, remarks: value });
  };
  const Navigate = useNavigate()

  const handleLogout = () => {
    setDepartmentUser(null);
    Navigate("/")
  };

  const getStatusBadge = (status) => {
    const bg = status === 'accepted' ? '#16a34a' : status === 'rejected' ? '#dc2626' : '#f59e0b';
    const label = status === 'accepted' ? 'स्वीकृत' : status === 'rejected' ? 'नाकारणे' : 'प्रलंबित';
    return <span style={{ background: bg, color: 'white', padding: '2px 12px', borderRadius: '20px', fontSize: '12px' }}>{label}</span>;
  };

  const filteredApps = appList.filter(app => app.department === departmentUser?.deptKey);

  const columns = [
    { name: 'अर्ज क्रमांक', selector: row => row.id, sortable: true },
    { name: 'संस्थेचे नाव', selector: row => row.entityName },
    { name: 'अर्जदार', selector: row => row.applicant },
    { name: 'प्रकार', selector: row => row.activity },
    { name: 'मोबाईल', selector: row => row.mobile },
    { name: 'स्थिती', cell: row => getStatusBadge(row.status) },
    {
      name: 'क्रिया',
      cell: row => (
        <Button
          color="primary"
          size="sm"
          style={{ background: '#1e3a8a', borderColor: '#1e3a8a' }}
          onClick={() => { setActiveApp(row); toggleModal(); }}
        >
          कृती
        </Button>
      )
    }
  ];

  if (!departmentUser) {
    return (
      <div style={{ padding: '30px' }}>
        <h2>कृपया विभाग लॉगिन निवडा:</h2>
        <select
          onChange={(e) => setDepartmentUser(departmentUsers.find(d => d.deptKey === e.target.value))}
          style={{ padding: '8px', borderRadius: '6px', marginTop: '10px' }}
        >
          <option value="">विभाग निवडा</option>
          {departmentUsers.map((user, idx) => (
            <option key={idx} value={user.deptKey}>{user.name}</option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', backgroundColor: '#eef2f7', minHeight: '100vh' }}>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ color: '#1e3a8a' }}>{departmentUser.name} साठी अर्ज डॅशबोर्ड</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label><strong>विभाग लॉगिन:</strong></label>
          <select
            value={departmentUser.deptKey}
            onChange={(e) => setDepartmentUser(departmentUsers.find(d => d.deptKey === e.target.value))}
            style={{ padding: '6px', borderRadius: '4px' }}
          >
            {departmentUsers.map((user, idx) => (
              <option key={idx} value={user.deptKey}>{user.name}</option>
            ))}
          </select>
          <Button color="secondary" size="sm" onClick={handleLogout}>लॉगआउट</Button>
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: '10px', padding: '20px', boxShadow: '0 0 12px rgba(0,0,0,0.05)' }}>
        <DataTable
          columns={columns}
          data={filteredApps}
          highlightOnHover
          pagination
          striped
        />
      </div>

      {/* Action Modal */}
      <Modal isOpen={modal} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>अर्ज तपशील</ModalHeader>
        <ModalBody>
          {activeApp && (
            <>
              <p><strong>अर्ज क्रमांक:</strong> {activeApp.id}</p>
              <p><strong>संस्था:</strong> {activeApp.entityName}</p>
              <p><strong>अर्जदार:</strong> {activeApp.applicant}</p>
              <p><strong>प्रकार:</strong> {activeApp.activity}</p>
              <p><strong>मोबाईल:</strong> {activeApp.mobile}</p>
              <Input
                type="textarea"
                placeholder="टीप लिहा..."
                value={activeApp.remarks}
                onChange={(e) => handleRemarkChange(e.target.value)}
              />
            </>
          )}
        </ModalBody>
        <ModalFooter>
          <Button color="success" onClick={() => handleAction('accepted')}>स्वीकारा</Button>{' '}
          <Button color="danger" onClick={() => handleAction('rejected')}>नाकारणे</Button>{' '}
          <Button color="secondary" onClick={toggleModal}>बंद</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default DepartmentViewDashboard;
