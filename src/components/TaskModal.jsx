// src/components/TaskModal.js
import React from 'react';
import ReactDOM from 'react-dom';

class TaskModal extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: '',
      description: '',
      completed: false,
      errors: {}
    };
    this.modalRef = React.createRef();
    this.titleInputRef = React.createRef();
  }

  componentDidMount() {
    if (this.props.task) {
      this.setState({
        title: this.props.task.title,
        description: this.props.task.description || '',
        completed: this.props.task.completed
      });
    }

    // Focus sur le champ titre
    if (this.titleInputRef.current) {
      this.titleInputRef.current.focus();
    }

    // Gérer la fermeture avec la touche Escape
    this.handleEscape = (e) => {
      if (e.key === 'Escape') {
        this.props.onClose();
      }
    };
    
    document.addEventListener('keydown', this.handleEscape);
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleEscape);
  }

  validateForm = () => {
    const errors = {};
    
    if (!this.state.title.trim()) {
      errors.title = 'Le titre est obligatoire';
    }
    
    this.setState({ errors });
    return Object.keys(errors).length === 0;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    
    if (this.validateForm()) {
      this.props.onSave({
        title: this.state.title.trim(),
        description: this.state.description.trim(),
        completed: this.state.completed
      });
    }
  };

  handleChange = (e) => {
    this.setState({ 
      [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value 
    });
  };

  handleBackdropClick = (e) => {
    if (this.modalRef.current && !this.modalRef.current.contains(e.target)) {
      this.props.onClose();
    }
  };

  render() {
    const { task, onClose } = this.props;
    const { title, description, completed, errors } = this.state;

    const modalContent = (
      <div 
        className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50"
        onClick={this.handleBackdropClick}
      >
        <div 
          ref={this.modalRef}
          className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              {task ? 'Modifier la tâche' : 'Nouvelle tâche'}
            </h3>
          </div>
          
          <form onSubmit={this.handleSubmit} className="px-6 py-4">
            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  Titre *
                </label>
                <input
                  ref={this.titleInputRef}
                  type="text"
                  id="title"
                  name="title"
                  value={title}
                  onChange={this.handleChange}
                  className={`mt-1 block w-full px-3 py-2 border ${
                    errors.title ? 'border-red-300' : 'border-gray-300'
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="3"
                  value={description}
                  onChange={this.handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="completed"
                  name="completed"
                  checked={completed}
                  onChange={this.handleChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="completed" className="ml-2 block text-sm text-gray-900">
                  Tâche terminée
                </label>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {task ? 'Mettre à jour' : 'Créer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );

    return ReactDOM.createPortal(
      modalContent,
      document.getElementById('modal-root')
    );
  }
}

export default TaskModal;