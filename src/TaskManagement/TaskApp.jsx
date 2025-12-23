import React from 'react';
import AddTaskForm from './AddTaskForm';
import TaskTable from './TaskTable';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Tab, Tabs } from 'react-bootstrap';
import HistoryTable from './HistoryTable';

function TaskApp() {
    return (
        <Container className="py-4">
            <h1 className="text-center mb-4">TMS</h1>
            <AddTaskForm />

            <Tabs defaultActiveKey="todo" id="task-tabs" className="mb-3">
                <Tab eventKey="todo" title="To Do">
                    <TaskTable taskType="todo" />
                </Tab>
                <Tab eventKey="in-progress" title="In Progress">
                    <TaskTable taskType="in-progress" />
                </Tab>
                <Tab eventKey="completed" title="Completed">
                    <TaskTable taskType="completed" />
                </Tab>
                <Tab eventKey="deleted" title="Deleted">
                    <TaskTable taskType="deleted" />
                </Tab>
                <Tab eventKey="history" title="History">
                    <HistoryTable />
                </Tab>
            </Tabs>
        </Container>
    );
}

export default TaskApp;