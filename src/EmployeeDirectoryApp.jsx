import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, X, Users, Mail, Phone, Briefcase, Building } from 'lucide-react';

const EmployeeDirectoryApp = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    hire_date: ''
  });

  const initialEmployees = [
    { id: 1, first_name: 'John', last_name: 'Doe', email: 'john.doe@company.com', phone: '+1 (555) 123-4567', department: 'Engineering', position: 'Senior Software Engineer', hire_date: '2022-03-15' },
    { id: 2, first_name: 'Jane', last_name: 'Smith', email: 'jane.smith@company.com', phone: '+1 (555) 234-5678', department: 'Marketing', position: 'Marketing Manager', hire_date: '2021-06-20' },
    { id: 3, first_name: 'Mike', last_name: 'Johnson', email: 'mike.johnson@company.com', phone: '+1 (555) 345-6789', department: 'Engineering', position: 'Frontend Developer', hire_date: '2023-01-10' },
  ];

  useEffect(() => {
    setEmployees(initialEmployees);
    setFilteredEmployees(initialEmployees);
  }, []);

  useEffect(() => {
    let results = employees;
    if (searchTerm) {
      results = results.filter(emp =>
        emp.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (departmentFilter !== 'all') {
      results = results.filter(emp => emp.department === departmentFilter);
    }
    setFilteredEmployees(results);
  }, [searchTerm, departmentFilter, employees]);

  const departments = ['all', ...new Set(employees.map(emp => emp.department))];

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setFormData({ first_name:'', last_name:'', email:'', phone:'', department:'', position:'', hire_date:'' });
    setShowModal(true);
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setFormData(employee);
    setShowModal(true);
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm('Delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  const handleSubmit = () => {
    if (editingEmployee) {
      setEmployees(employees.map(emp => emp.id === editingEmployee.id ? { ...formData, id: emp.id } : emp));
    } else {
      setEmployees([...employees, { ...formData, id: Date.now() }]);
    }
    setShowModal(false);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="app">
      <h1>Employee Directory</h1>
      <button onClick={handleAddEmployee}>Add Employee</button>
      {filteredEmployees.map(emp => (
        <div key={emp.id}>
          <strong>{emp.first_name} {emp.last_name}</strong> - {emp.position}
          <button onClick={() => handleEditEmployee(emp)}>Edit</button>
          <button onClick={() => handleDeleteEmployee(emp.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default EmployeeDirectoryApp;
