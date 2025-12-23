import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../ReduxToolkit/Slices/taskSlice';
import { Button, Form, Modal } from 'react-bootstrap';

const AddTaskForm = () => {
  const [show, setShow] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [timeline, setTimeline] = useState('');
  
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addTask({ name, description, timeline }));
    setName('');
    setDescription('');
    setTimeline('');
    setShow(false);
  };

  return (
    <>
      <Button variant="primary" onClick={() => setShow(true)} className="mb-3">
        Add Task
      </Button>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit} autoComplete="on">
            <Form.Group className="mb-3">
              <Form.Label>Task Name</Form.Label>
              <Form.Control
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Timeline</Form.Label>
              <Form.Control
                type="date"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                required
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              Save Task
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AddTaskForm;