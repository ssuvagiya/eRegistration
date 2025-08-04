// // DepartmentDashboard.jsx - styled table view with colored status
// import { LogOut } from 'lucide-react';
// import React, { useState } from 'react';
// import DataTable from 'react-data-table-component';
// import { Link, useNavigate } from 'react-router-dom';
// import { Button, Input } from 'reactstrap';

// const sampleApplications = [
//   {
//     id: 'APP001',
//     entityName: 'साई इंडस्ट्रीज',
//     applicant: 'राम कदम',
//     mobile: '9876543210',
//     district: 'पुणे',
//     activity: 'उत्पादन',
//     status: 'pending',
//     department: ''
//   },
//   {
//     id: 'APP002',
//     entityName: 'शिवम सर्व्हिसेस',
//     applicant: 'सीता नाईक',
//     mobile: '9123456789',
//     district: 'नाशिक',
//     activity: 'सेवा',
//     status: 'pending',
//     department: ''
//   },
//   {
//     id: 'APP003',
//     entityName: 'ज्ञानदीप फार्मा',
//     applicant: 'अर्जुन पाटील',
//     mobile: '9988776655',
//     district: 'सातारा',
//     activity: 'उत्पादन',
//     status: 'pending',
//     department: ''
//   }
// ];

// const departments = [
//   'पर्यावरण विभाग',
//   'अन्न व औषध प्रशासन',
//   'नगर परिषद',
//   'महसूल विभाग',
//   'उद्योग विभाग'
// ];

// const DepartmentDashboard = () => {
//   const [applications, setApplications] = useState(sampleApplications);

//   const handleDepartmentChange = (e, appId) => {
//     const updated = applications.map((app) =>
//       app.id === appId ? { ...app, department: e.target.value, status: 'forwarded' } : app
//     );
//     setApplications(updated);
//   };
// const Navigate =  useNavigate()
//   const logout = ()=>{
//     Navigate("/")

//   }

//   const getStatusBadge = (status) => {
//     const style = {
//       padding: '4px 10px',
//       borderRadius: '20px',
//       fontSize: '12px',
//       fontWeight: 'bold',
//       color: 'white',
//       backgroundColor: status === 'forwarded' ? '#16a34a' : '#f59e0b'
//     };
//     return <span style={style}>{status === 'forwarded' ? 'पाठवले' : 'प्रलंबित'}</span>;
//   };

//   const columns = [
//     { name: 'अर्ज क्रमांक', selector: row => row.id, sortable: true },
//     { name: 'संस्थेचे नाव', selector: row => row.entityName, sortable: true },
//     { name: 'अर्जदाराचे नाव', selector: row => row.applicant },
//     { name: 'जिल्हा', selector: row => row.district },
//     { name: 'प्रकार', selector: row => row.activity },
//     { name: 'मोबाईल', selector: row => row.mobile },
//     { name: 'स्थिती', cell: row => getStatusBadge(row.status) },
//     {
//       name: 'विभाग पाठवा',
//       cell: row => (
//         <Input
//           type="select"
//           style={{ minWidth: '160px', backgroundColor: '#f0f9ff' }}
//           value={row.department}
//           onChange={(e) => handleDepartmentChange(e, row.id)}
//         >
//           <option value="">विभाग निवडा</option>
//           {departments.map((dept, index) => (
//             <option key={index} value={dept}>{dept}</option>
//           ))}
//         </Input>
//       )
//     }
//   ];

//   return (
//     <div style={{ padding: '30px', backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
//       <div className='flex justify-end'>
        
//     <Button color='success' onClick={logout}>
      
//        Logout
//       </Button> 
//       </div>
//       <div style={{ background: '#1e3a8a', padding: '15px 30px', borderRadius: '8px', marginBottom: '20px' }}>
//         <h2 style={{ color: 'white', margin: 0 }}>विभाग प्रमुख डॅशबोर्ड</h2>
//       </div>
//       <div style={{ background: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
//         <DataTable
//           columns={columns}
//           data={applications}
//           pagination
//           highlightOnHover
//           persistTableHead
//         />
//       </div>
//     </div>
//   );
// };

// export default DepartmentDashboard;

import { LogOut } from 'lucide-react';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Input } from 'reactstrap';

const sampleApplications = [
  {
    id: 'APP001',
    entityName: 'साई इंडस्ट्रीज',
    applicant: 'राम कदम',
    mobile: '9876543210',
    district: 'पुणे',
    activity: 'उत्पादन',
    status: 'pending',
    department: ''
  },
  {
    id: 'APP002',
    entityName: 'शिवम सर्व्हिसेस',
    applicant: 'सीता नाईक',
    mobile: '9123456789',
    district: 'नाशिक',
    activity: 'सेवा',
    status: 'pending',
    department: ''
  },
  {
    id: 'APP003',
    entityName: 'ज्ञानदीप फार्मा',
    applicant: 'अर्जुन पाटील',
    mobile: '9988776655',
    district: 'सातारा',
    activity: 'उत्पादन',
    status: 'pending',
    department: ''
  }
];

const departments = [
  'पर्यावरण विभाग',
  'अन्न व औषध प्रशासन',
  'नगर परिषद',
  'महसूल विभाग',
  'उद्योग विभाग'
];

const DepartmentDashboard = () => {
  const [applications, setApplications] = useState(sampleApplications);
  const [modal, setModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [selectedDepts, setSelectedDepts] = useState([]);

  const navigate = useNavigate();

  const logout = () => {
    navigate('/');
  };

  const toggleModal = () => {
    setModal(!modal);
    if (!modal) {
      setSelectedDepts([]);
    }
  };

  const openSendModal = (app) => {
    setSelectedApp(app);
    setSelectedDepts(app.department ? app.department.split(', ') : []);
    setModal(true);
  };

  const handleSend = () => {
    if (selectedDepts.length === 0 || !selectedApp) return;

    const updated = applications.map((app) =>
      app.id === selectedApp.id
        ? { ...app, department: selectedDepts.join(', '), status: 'forwarded' }
        : app
    );
    setApplications(updated);
    setModal(false);
  };

  const getStatusBadge = (status) => {
    const style = {
      padding: '4px 10px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 'bold',
      color: 'white',
      backgroundColor: status === 'forwarded' ? '#16a34a' : '#f59e0b'
    };
    return <span style={style}>{status === 'forwarded' ? 'पाठवले' : 'प्रलंबित'}</span>;
  };

  const columns = [
    { name: 'अर्ज क्रमांक', selector: row => row.id, sortable: true },
    { name: 'संस्थेचे नाव', selector: row => row.entityName, sortable: true },
    { name: 'अर्जदाराचे नाव', selector: row => row.applicant },
    { name: 'जिल्हा', selector: row => row.district },
    { name: 'प्रकार', selector: row => row.activity },
    { name: 'मोबाईल', selector: row => row.mobile },
    { name: 'विभाग', selector: row => row.department || '-', sortable: false },
    { name: 'स्थिती', cell: row => getStatusBadge(row.status) },
    {
      name: 'कारवाई',
      cell: row => (
        <Button color="primary" size="sm" onClick={() => openSendModal(row)}>
          पाठवा
        </Button>
      )
    }
  ];

  return (
    <div style={{ padding: '30px', backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
      <div className='flex justify-end mb-3'>
        <Button color='success' onClick={logout}>
          Logout
        </Button>
      </div>

      <div style={{ background: '#1e3a8a', padding: '15px 30px', borderRadius: '8px', marginBottom: '20px' }}>
        <h2 style={{ color: 'white', margin: 0 }}>विभाग प्रमुख डॅशबोर्ड</h2>
      </div>

      <div style={{ background: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <DataTable
          columns={columns}
          data={applications}
          pagination
          highlightOnHover
          persistTableHead
        />
      </div>

      {/* Modal for selecting multiple departments */}
      <Modal isOpen={modal} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>विभाग निवडा</ModalHeader>
        <ModalBody>
          {departments.map((dept, index) => (
            <div key={index} className="form-check mb-2">
              <Input
                id={`dept-${index}`}
                type="checkbox"
                className="form-check-input"
                checked={selectedDepts.includes(dept)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedDepts([...selectedDepts, dept]);
                  } else {
                    setSelectedDepts(selectedDepts.filter((d) => d !== dept));
                  }
                }}
              />
              <label htmlFor={`dept-${index}`} className="form-check-label">
                {dept}
              </label>
            </div>
          ))}
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={handleSend} disabled={selectedDepts.length === 0}>
            पाठवा
          </Button>{' '}
          <Button color="secondary" onClick={toggleModal}>
            रद्द करा
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default DepartmentDashboard;
