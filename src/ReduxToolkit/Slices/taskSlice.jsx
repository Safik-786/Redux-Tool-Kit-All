import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  inProgressTasks: [],
  completedTasks: [],
  deletedTasks: [],
  history: [],
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Add a new task to the todo list
    addTask: (state, action) => {
      const newTask = {
        id: nanoid(),
        name: action.payload.name,
        description: action.payload.description,
        timeline: action.payload.timeline,
        createdAt: new Date().toISOString(),
        status: 'todo',
      };
      state.tasks.push(newTask);

      // Add to history
      state.history.push({
        taskId: newTask.id,
        taskName: newTask.name,
        from: null,
        to: 'todo',
        timestamp: new Date().toISOString(),
      });
    },

    // Move tasks from todo to in-progress or Completed to in-progress
    moveToProgress: (state, action) => {
      console.log("this move to progress execute....", action.payload)
      const taskIds = action.payload;
      taskIds.forEach(id => {
        const taskIndex = state.completedTasks.findIndex(task => task.id === id);
        console.log(taskIndex)
        if (taskIndex !== -1) {
          const task = state.completedTasks[taskIndex];
          console.log("task....", task)
          state.completedTasks.splice(taskIndex, 1);
          state.inProgressTasks.push({
            ...task,
            status: 'in-progress',
            startTime: new Date().toISOString(),
          });

          // Add to history
          state.history.push({
            taskId: task.id,
            taskName: task.name,
            from: 'todo',
            to: 'in-progress',
            timestamp: new Date().toISOString(),
          });
        }
      });


      taskIds.forEach(id => {
        const taskIndex = state.tasks.findIndex(task => task.id === id);
        console.log(taskIndex)
        if (taskIndex !== -1) {
          const task = state.tasks[taskIndex];
          console.log("task....", task)
          state.tasks.splice(taskIndex, 1);
          state.inProgressTasks.push({
            ...task,
            status: 'in-progress',
            startTime: new Date().toISOString(),
          });

          // Add to history
          state.history.push({
            taskId: task.id,
            taskName: task.name,
            from: 'todo',
            to: 'in-progress',
            timestamp: new Date().toISOString(),
          });
        }
      });
    },

    // Move tasks from in-progress back to todo
    moveToTodo: (state, action) => {
      const taskIds = action.payload;
      taskIds.forEach(id => {
        const taskIndex = state.inProgressTasks.findIndex(task => task.id === id);
        if (taskIndex !== -1) {
          const task = state.inProgressTasks[taskIndex];
          state.inProgressTasks.splice(taskIndex, 1);
          state.tasks.push({
            ...task,
            status: 'todo',
            startTime: null, // Reset start time
          });

          // Add to history
          state.history.push({
            taskId: task.id,
            taskName: task.name,
            from: 'in-progress',
            to: 'todo',
            timestamp: new Date().toISOString(),
          });
        }
      });
    },

    // Move tasks to completed (from either todo or in-progress)
    moveToCompleted: (state, action) => {
      const taskIds = action.payload;
      taskIds.forEach(id => {
        // Check in inProgressTasks first
        let taskIndex = state.inProgressTasks.findIndex(task => task.id === id);
        if (taskIndex !== -1) {
          const task = state.inProgressTasks[taskIndex];
          state.inProgressTasks.splice(taskIndex, 1);
          state.completedTasks.push({
            ...task,
            status: 'completed',
            endTime: new Date().toISOString(),
          });

          state.history.push({
            taskId: task.id,
            taskName: task.name,
            from: 'in-progress',
            to: 'completed',
            timestamp: new Date().toISOString(),
          });
          return;
        }

        // Check in tasks (todo)
        taskIndex = state.tasks.findIndex(task => task.id === id);
        if (taskIndex !== -1) {
          const task = state.tasks[taskIndex];
          state.tasks.splice(taskIndex, 1);
          state.completedTasks.push({
            ...task,
            status: 'completed',
            startTime: new Date().toISOString(), // Set start time if coming from todo
            endTime: new Date().toISOString(),
          });

          state.history.push({
            taskId: task.id,
            taskName: task.name,
            from: 'todo',
            to: 'completed',
            timestamp: new Date().toISOString(),
          });
        }
      });
    },

    // Move tasks to deleted (from any status)
    moveToDeleted: (state, action) => {
      const taskIds = action.payload;
      taskIds.forEach(id => {
        // Check in tasks (todo)
        let taskIndex = state.tasks.findIndex(task => task.id === id);
        if (taskIndex !== -1) {
          const task = state.tasks[taskIndex];
          state.tasks.splice(taskIndex, 1);
          state.deletedTasks.push({
            ...task,
            status: 'deleted',
            deletedAt: new Date().toISOString(),
          });

          state.history.push({
            taskId: task.id,
            taskName: task.name,
            from: 'todo',
            to: 'deleted',
            timestamp: new Date().toISOString(),
          });
          return;
        }

        // Check in inProgressTasks
        taskIndex = state.inProgressTasks.findIndex(task => task.id === id);
        if (taskIndex !== -1) {
          const task = state.inProgressTasks[taskIndex];
          state.inProgressTasks.splice(taskIndex, 1);
          state.deletedTasks.push({
            ...task,
            status: 'deleted',
            deletedAt: new Date().toISOString(),
          });

          state.history.push({
            taskId: task.id,
            taskName: task.name,
            from: 'in-progress',
            to: 'deleted',
            timestamp: new Date().toISOString(),
          });
          return;
        }

        // Check in completedTasks
        taskIndex = state.completedTasks.findIndex(task => task.id === id);
        if (taskIndex !== -1) {
          const task = state.completedTasks[taskIndex];
          state.completedTasks.splice(taskIndex, 1);
          state.deletedTasks.push({
            ...task,
            status: 'deleted',
            deletedAt: new Date().toISOString(),
          });

          state.history.push({
            taskId: task.id,
            taskName: task.name,
            from: 'completed',
            to: 'deleted',
            timestamp: new Date().toISOString(),
          });
        }
      });
    },

    // Restore tasks from deleted back to their original status
    restoreTask: (state, action) => {
      const taskIds = action.payload;
      taskIds.forEach(id => {
        const taskIndex = state.deletedTasks.findIndex(task => task.id === id);
        if (taskIndex !== -1) {
          const task = state.deletedTasks[taskIndex];
          state.deletedTasks.splice(taskIndex, 1);

          // Determine where to restore the task based on its original status
          if (task.status === 'in-progress') {
            state.inProgressTasks.push(task);
          } else if (task.status === 'completed') {
            state.completedTasks.push(task);
          } else {
            state.tasks.push(task);
          }

          // Add to history
          state.history.push({
            taskId: task.id,
            taskName: task.name,
            from: 'deleted',
            to: task.status,
            timestamp: new Date().toISOString(),
          });
        }
      });
    },

    // Permanently delete tasks from the deleted list
    deleteTaskPermanently: (state, action) => {
      const taskIds = action.payload;
      state.deletedTasks = state.deletedTasks.filter(task => !taskIds.includes(task.id));
    },
  },
});

// Export all action creators
export const {
  addTask,
  moveToProgress,
  moveToTodo,
  moveToCompleted,
  moveToDeleted,
  restoreTask,
  deleteTaskPermanently,
} = taskSlice.actions;

export default taskSlice.reducer;





// const Data = {
//   taskdata: {
//     taskId: task.id,
//     taskName: task.name,
//     from: 'in-progress',
//     to: 'todo',
//     timestamp: new Date().toISOString(),
//   },
//   from: "progress"
// }


// addtoprogress(data)


