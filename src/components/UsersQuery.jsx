import React, { useState, useEffect } from 'react';
import { useAddUserMutation, useGetUsersQuery } from '../ReduxToolkit/Slices/usersQuery';
import Loader from './Loader';
import { FixedSizeGrid as Grid } from 'react-window';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, Form } from 'react-bootstrap';

function AlbumQuery() {
  const { data, error, isLoading:UserDataLoading } = useGetUsersQuery();
  const [addUser, {isLoading:submitLoading}]= useAddUserMutation();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    companyName: '',
    catchPhrase: ''
  });

  const handleClose = () => {
    setShowModal(false);
    // Reset form when closing
    setFormData({
      name: '',
      email: '',
      phone: '',
      website: '',
      companyName: '',
      catchPhrase: ''
    });
  };

  const handleShow = () => setShowModal(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formatedFormData = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      company: {
        name: formData.companyName,
        catchPhrase: formData.catchPhrase
      }
    }
    await addUser(formatedFormData)

    // Here you would typically dispatch an action to save the data
    console.log('Form submitted:', formatedFormData);
    // Close modal after submission
    handleClose();
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (UserDataLoading) {
    return (
      <div style={{ height: '100vh' }} className='d-flex justify-content-center align-items-center'>
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className='alert alert-danger m-3'>
        Something Went Wrong: {error.message}
      </div>
    );
  }

  const COLUMN_COUNT = 3;
  const availableWidth = windowWidth;
  const columnWidth = availableWidth / COLUMN_COUNT;

  const Cell = ({ columnIndex, rowIndex, style }) => {
    const index = rowIndex * COLUMN_COUNT + columnIndex;
    if (index >= data.length) return null;

    const item = data[index];
    return (
      <div style={{ ...style, overflow: 'hidden' }} className='p-2'>
        <div className='shadow h-100 p-2'>
          <div>id: {item.name}</div>
          <div>Title: {item.email}</div>
          <div>Title: {item.phone}</div>
          <div className='text-truncate'>Website Url: {item.website}</div>
          <div className='text-truncate'>Company Name: {item.company.name}</div>
          <div className='text-truncate'>Company catchPhrase: {item.company.catchPhrase}</div>
          <div className='mt-2'>
            <button className='m-2 btn btn-warning btn-sm'>Edit</button>
            <button className='m-2 btn btn-danger btn-sm'>Delete</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className='container-fluid px-0 my-0' style={{ overflowX: 'hidden' }}>
      <div>
        <Button variant="primary" size="sm" className='m-4' onClick={handleShow}>
          Add Data
        </Button>
      </div>

      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Record</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Website</Form.Label>
              <Form.Control
                type="text"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Company Name</Form.Label>
              <Form.Control
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Company Catch Phrase</Form.Label>
              <Form.Control
                type="text"
                name="catchPhrase"
                value={formData.catchPhrase}
                onChange={handleInputChange}
                required
              />
            </Form.Group>


          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" type="submit">
              {submitLoading ? "Saving..." : "Save"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {data && (
        <Grid
          columnCount={COLUMN_COUNT}
          columnWidth={columnWidth}
          height={600}
          rowCount={Math.ceil(data.length / COLUMN_COUNT)}
          rowHeight={250}
          width={availableWidth}
          style={{ overflowX: 'hidden' }}
        >
          {Cell}
        </Grid>
      )}
    </div>
  );
}

export default AlbumQuery;