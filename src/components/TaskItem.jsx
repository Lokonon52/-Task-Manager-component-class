// src/components/TaskItem.js
import React from 'react';

class TaskItem extends React.Component {
  formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  render() {
    const { task, onEdit, onDelete, onToggleComplete } = this.props;

    return (
      <div className={`bg-white rounded-lg shadow p-4 ${task.completed ? 'opacity-75' : ''}`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleComplete(task.id)}
                className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <h3 className={`ml-3 text-lg font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                {task.title}
              </h3>
            </div>
            
            {task.description && (
              <p className="mt-2 text-gray-600">{task.description}</p>
            )}
            
            <div className="mt-3 flex items-center text-sm text-gray-500">
              <span>Créée le {this.formatDate(task.createdAt)}</span>
              {task.completed && (
                <span className="ml-4 px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  Terminée
                </span>
              )}
            </div>
          </div>
          
          <div className="ml-4 flex space-x-2">
            <button
              onClick={() => onEdit(task)}
              className="text-blue-600 hover:text-blue-900 px-2 py-1"
            >
              Éditer
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="text-red-600 hover:text-red-900 px-2 py-1"
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default TaskItem;