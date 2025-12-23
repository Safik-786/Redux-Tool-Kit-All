import React from 'react';
import { useSelector } from 'react-redux';
import { Table, Badge } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa';

const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleString();
};

const calculateTimeDifference = (history, index) => {
  if (index === 0) return 'First action';
  
  const currentTime = new Date(history[index].timestamp);
  const previousTime = new Date(history[index - 1].timestamp);
  const diff = currentTime - previousTime;
  
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  
  return `${hours}h ${minutes}m ${seconds}s`;
};

const HistoryTable = () => {
  const history = useSelector((state) => state.tasks.history);
  
  const getStatusBadge = (status) => {
    switch(status) {
      case 'todo':
        return <Badge bg="secondary">To Do</Badge>;
      case 'in-progress':
        return <Badge bg="primary">In Progress</Badge>;
      case 'completed':
        return <Badge bg="success">Completed</Badge>;
      case 'deleted':
        return <Badge bg="danger">Deleted</Badge>;
      default:
        return <Badge bg="light" text="dark">{status}</Badge>;
    }
  };

  return (
    <div className="mb-5">
      <h2 className="mb-3">Task History</h2>
      
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Task ID</th>
            <th>Task Name</th>
            <th>From</th>
            <th>To</th>
            <th>Timestamp</th>
            <th>Time Since Last Action</th>
          </tr>
        </thead>
        <tbody>
          {history.map((record, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{record.taskId}</td>
              <td>{record.taskName}</td>
              <td>{record.from ? getStatusBadge(record.from) : 'New'}</td>
              <td>
                <div className="d-flex align-items-center">
                  {record.from && <FaArrowRight className="mx-2" />}
                  {getStatusBadge(record.to)}
                </div>
              </td>
              <td>{formatTime(record.timestamp)}</td>
              <td>{calculateTimeDifference(history, index)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      
      {history.length === 0 && <p>No history records found.</p>}
    </div>
  );
};

export default HistoryTable;