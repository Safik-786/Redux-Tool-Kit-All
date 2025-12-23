import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  moveToProgress,
  moveToCompleted,
  moveToDeleted,
  restoreTask,
  deleteTaskPermanently,
  moveToTodo,
} from '../ReduxToolkit/Slices/taskSlice';
import { Button, Table, Form, Badge } from 'react-bootstrap';
import { FaPlay, FaCheck, FaTrash, FaUndo, FaHistory, FaArrowLeft } from 'react-icons/fa';

const TaskTable = ({ taskType }) => {
  const dispatch = useDispatch();
  const [selectedTasks, setSelectedTasks] = useState([]);
  
  useEffect(()=>{
    console.log("selectedTasks,,,,", selectedTasks)
  })

  const tasks = useSelector((state) => {
    switch (taskType) {
      case 'todo':
        return state.tasks.tasks;
      case 'in-progress':
        return state.tasks.inProgressTasks;
      case 'completed':
        return state.tasks.completedTasks;
      case 'deleted':
        return state.tasks.deletedTasks;
      default:
        return [];
    }
  });

  const handleMoveToProgress = () => {
    dispatch(moveToProgress(selectedTasks));
    setSelectedTasks([]);
  };

  const handleMoveToCompleted = () => {
    dispatch(moveToCompleted(selectedTasks));
    setSelectedTasks([]);
  };

  const handleMoveToDeleted = () => {
    dispatch(moveToDeleted(selectedTasks));
    setSelectedTasks([]);
  };

  const handleRestore = () => {
    dispatch(restoreTask(selectedTasks));
    setSelectedTasks([]);
  };

  const handleDeletePermanently = () => {
    dispatch(deleteTaskPermanently(selectedTasks));
    setSelectedTasks([]);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedTasks(tasks.map(task => task.id));
    } else {
      setSelectedTasks([]);
    }
  };

  const toggleTaskSelection = (taskId) => {
    if (selectedTasks.includes(taskId)) {
      setSelectedTasks(selectedTasks.filter(id => id !== taskId));
    } else {
      setSelectedTasks([...selectedTasks, taskId]);
    }
  };

  const calculateDuration = (startTime, endTime) => {
    if (!startTime) return 'Not started';
    const start = new Date(startTime);
    const end = endTime ? new Date(endTime) : new Date();
    const diff = end - start;

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const handleMoveToTodo = () => {
    dispatch(moveToTodo(selectedTasks));
    setSelectedTasks([]);
  };

  return (
    <div className="mb-5">
      <h2 className="mb-3">
        {taskType === 'todo' && 'To Do Tasks'}
        {taskType === 'in-progress' && 'In Progress Tasks'}
        {taskType === 'completed' && 'Completed Tasks'}
        {taskType === 'deleted' && 'Deleted Tasks'}
      </h2>

      <div className="mb-3">
        {taskType === 'todo' && (
          <>
            <Button variant="success" onClick={handleMoveToProgress} disabled={selectedTasks.length === 0} className="me-2">
              <FaPlay className="me-1" /> Start Progress
            </Button>
            <Button variant="primary" onClick={handleMoveToCompleted} disabled={selectedTasks.length === 0} className="me-2">
              <FaCheck className="me-1" /> Mark Completed
            </Button>
            <Button variant="danger" onClick={handleMoveToDeleted} disabled={selectedTasks.length === 0}>
              <FaTrash className="me-1" /> Delete
            </Button>
          </>
        )}

        {taskType === 'in-progress' && (
          <>
            <Button variant="warning" onClick={handleMoveToTodo} disabled={selectedTasks.length === 0} className="me-2">
              <FaArrowLeft className="me-1" /> Move to To Do
            </Button>
            <Button variant="primary" onClick={handleMoveToCompleted} disabled={selectedTasks.length === 0} className="me-2">
              <FaCheck className="me-1" /> Mark Completed
            </Button>
            <Button variant="danger" onClick={handleMoveToDeleted} disabled={selectedTasks.length === 0}>
              <FaTrash className="me-1" /> Delete
            </Button>
          </>
        )}

        {taskType === 'completed' && (
          <>
            <Button variant="secondary" onClick={handleMoveToProgress} disabled={selectedTasks.length === 0} className="me-2">
              <FaHistory className="me-1" /> Move To Progress
            </Button>
            <Button variant="danger" onClick={handleMoveToDeleted} disabled={selectedTasks.length === 0}>
              <FaTrash className="me-1" /> Delete
            </Button>
          </>
        )}

        {taskType === 'deleted' && (
          <>
            <Button variant="warning" onClick={handleRestore} disabled={selectedTasks.length === 0} className="me-2">
              <FaUndo className="me-1" /> Restore
            </Button>
            <Button variant="danger" onClick={handleDeletePermanently} disabled={selectedTasks.length === 0}>
              <FaTrash className="me-1" /> Delete Permanently
            </Button>
          </>
        )}
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>
              <Form.Check
                type="checkbox"
                onChange={handleSelectAll}
                checked={tasks.length > 0 && selectedTasks.length === tasks.length}
              />
            </th>
            <th>Name</th>
            <th>Description</th>
            <th>Timeline</th>
            {taskType === 'in-progress' && <th>Duration</th>}
            {taskType === 'completed' && <th>Time Taken</th>}
            {taskType === 'completed' && <th>Status</th>}
            {taskType === 'deleted' && <th>Deleted At</th>}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>
                <Form.Check
                  type="checkbox"
                  checked={selectedTasks.includes(task.id)}
                  onChange={() => toggleTaskSelection(task.id)}
                />
              </td>
              <td>{task.name}</td>
              <td>{task.description}</td>
              <td>{task.timeline}</td>
              {taskType === 'in-progress' && <td>{calculateDuration(task.startTime)}</td>}
              {taskType === 'completed' && <td>{calculateDuration(task.startTime, task.endTime)}</td>}
              {taskType === 'completed' && (
                <td>
                  <Badge bg="success">Completed</Badge>
                </td>
              )}
              {taskType === 'deleted' && <td>{new Date(task.deletedAt).toLocaleString()}</td>}
              <td>
                {taskType === 'todo' && (
                  <>
                    <Button
                      variant="success"
                      size="sm"
                      className="me-2"
                      onClick={() => dispatch(moveToProgress([task.id]))}
                    >
                      <FaPlay />
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      className="me-2"
                      onClick={() => dispatch(moveToCompleted([task.id]))}
                    >
                      <FaCheck />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => dispatch(moveToDeleted([task.id]))}
                    >
                      <FaTrash />
                    </Button>
                  </>
                )}

                {taskType === 'in-progress' && (
                  <>
                    <Button
                      variant="primary"
                      size="sm"
                      className="me-2"
                      onClick={() => dispatch(moveToCompleted([task.id]))}
                    >
                      <FaCheck />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => dispatch(moveToDeleted([task.id]))}
                    >
                      <FaTrash />
                    </Button>
                  </>
                )}

                {taskType === 'completed' && (
                  <>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="me-2"
                      onClick={() => dispatch(moveToProgress([task.id]))}
                    >
                      <FaHistory />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => dispatch(moveToDeleted([task.id]))}
                    >
                      <FaTrash />
                    </Button>
                  </>
                )}

                {taskType === 'deleted' && (
                  <>
                    <Button
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => dispatch(restoreTask([task.id]))}
                    >
                      <FaUndo />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => dispatch(deleteTaskPermanently([task.id]))}
                    >
                      <FaTrash />
                    </Button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {tasks.length === 0 && <p>No tasks found.</p>}
    </div>
  );
};

export default TaskTable;

