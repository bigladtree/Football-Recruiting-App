/* Developer: Chris Cantin
  Requirements:
  Ability to Mark To Do options on and off -> Will make list a separate file later
  To Do completion saves across app sessions
  To Do completion is unique to each account
  "Complete To Do List" sort of button that notifies coach to review completion -> LOCKS to do for players, will ask for confirmation!
  Coach can review to do completion and manually mark whole account as complete or flag certain options to be reviewed by the player

  COACH VS PLAYER VIEWS
  Players can mark To Do options as complete and incomplete
  Players have a button that will flag their account for to do list review and will lock the ability to unmark to do options. This button is only able to be clicked when everything is marked.
  Coaches can mark TO Do options as complete and incomplete when notified that the player has finished their to do list
  Coaches have the ability to unlock players to do lists back to its original state if they have more to do.
*/
"use client";
import { useState } from 'react';
import './Todo.css';

//  Task List!! TEMPORARY -> will not be static in final version.
const TODO_TASKS = [
  'Register for Classes',
  'Set up CMU Housing',
  'Sign up for Orientation',
  'Set up a meeting with your Academic Advisor',
  'Fill out NCAA Eligibility Forms',
  'Fill out Consent Forms',
  'Finish Health Information/Insurance Forms',
  'Complete Pre-Season Physical Exam',
];

export default function Todo() {
  // TEMPORARY -> tracks when something has been checked. Only works with static lists, I don't think it will work when we add coaches ability to add tasks. 
  const [taskCompletion, setTaskCompletion] = useState(TODO_TASKS.map(() => false));

  //mark something checked or unchecked. 
  const toggleTask = (taskIndex) => {
    setTaskCompletion((previousCompletion) => {
      const updatedCompletion = [...previousCompletion];
      updatedCompletion[taskIndex] = !updatedCompletion[taskIndex];
      return updatedCompletion;
    });
  };

  // Number of tasks checked so far
  const completedTaskCount = taskCompletion.filter(Boolean).length;

  // Percentage of tasks done, used to set the progress bar width

  const completionPercentage = (completedTaskCount / TODO_TASKS.length) * 100;
  
  const allTasksComplete = completedTaskCount === TODO_TASKS.length;

  return (
    <div className="content-card">

      <h1>To-Do</h1>
      <h2>Welcome to CMU! Please complete all the things below.</h2>

      {/* Completion tracker */}

      <div className="todo-progress">
        <div className="todo-progress-text">
          {completedTaskCount} of {TODO_TASKS.length} complete{allTasksComplete ? '! 🎉' : ''}
        </div>

        <div className="todo-progress-bar">
          <div
            className="todo-progress-fill"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      <ul className="todo-list">
        {TODO_TASKS.map((taskLabel, taskIndex) => (
          <li key={taskLabel}>
            
            <input
              id={`todo-${taskIndex}`}
              type="checkbox"
              checked={taskCompletion[taskIndex]}
              onChange={() => toggleTask(taskIndex)}
            />

            <label className="todo-label" htmlFor={`todo-${taskIndex}`}>
              {taskLabel}
            </label>
          </li>
        ))}
      </ul>
      
      <button type = 'button' id ='submitButton'>Submit to Coach</button> 
      
    </div>
  );
}
