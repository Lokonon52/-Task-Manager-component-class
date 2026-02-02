// src/pages/Dashboard.js
import React from 'react';
import { withAuth } from '../context/AuthContext';
import { taskAPI } from '../api/index';
import Header from '../components/Header';
import TaskList from '../components/TaskList';
import Pagination from '../components/Pagination';
import TaskModal from '../components/TaskModal';
import Loader from '../components/Loader';

class Dashboard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [],
      loading: true,
      error: '',
      currentPage: 1,
      totalPages: 1,
      searchQuery: '',
      showModal: false,
      editingTask: null,
      totalTasks: 0
    };
  }

  componentDidMount() {
 console.log('🔍 Dashboard - componentDidMount');
  console.log('🔍 auth.user:', this.props.auth.user);
  console.log('🔍 auth.user.id:', this.props.auth.user?.id);
  console.log('🔍 Type de id:', typeof this.props.auth.user?.id);
    this.fetchTasks();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.currentPage !== this.state.currentPage || 
        prevState.searchQuery !== this.state.searchQuery) {
      this.fetchTasks();
    }
  }

  fetchTasks = async () => {
    const { auth } = this.props;
    const { currentPage, searchQuery } = this.state;

    if (!auth.user) return;

    this.setState({ loading: true });
    try {
      const response = await taskAPI.getTasks(
        auth.user.id, 
        currentPage, 
        5, 
        searchQuery
      );
      
      const totalCount = response.headers['x-total-count'] || response.data.length;
      
      this.setState({
        tasks: response.data,
        totalTasks: parseInt(totalCount),
        totalPages: Math.ceil(totalCount / 5),
        error: ''
      });
    } catch (err) {
      this.setState({ error: 'Erreur lors du chargement des tâches' });
      console.error(err);
    } finally {
      this.setState({ loading: false });
    }
  };

  handleAddTask = () => {
    this.setState({ editingTask: null, showModal: true });
  };

  handleEditTask = (task) => {
    this.setState({ editingTask: task, showModal: true });
  };

  handleDeleteTask = async (taskId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      return;
    }

    try {
      await taskAPI.deleteTask(taskId);
      this.fetchTasks();
    } catch (err) {
      this.setState({ error: 'Erreur lors de la suppression' });
    }
  };

  handleToggleComplete = async (taskId) => {
    try {
      const task = this.state.tasks.find(t => t.id === taskId);
      await taskAPI.updateTask(taskId, { 
        ...task, 
        completed: !task.completed 
      });
      this.fetchTasks();
    } catch (err) {
      this.setState({ error: 'Erreur lors de la mise à jour' });
    }
  };

  handleSearch = (query) => {
    this.setState({ searchQuery: query, currentPage: 1 });
  };

  handleModalClose = () => {
    this.setState({ showModal: false, editingTask: null });
  };

  handleTaskSave = async (taskData) => {
    const { auth } = this.props;
    const { editingTask } = this.state;

    try {
      const taskToSave = {
        ...taskData,
        userId: auth.user.id,
        createdAt: taskData.createdAt || new Date().toISOString().split('T')[0]
      };

      if (editingTask) {
        await taskAPI.updateTask(editingTask.id, taskToSave);
      } else {
        await taskAPI.createTask(taskToSave);
      }

      this.fetchTasks();
      this.handleModalClose();
    } catch (err) {
      this.setState({ error: 'Erreur lors de la sauvegarde' });
    }
  };

  render() {
    const { 
      tasks, 
      loading, 
      error, 
      currentPage, 
      totalPages, 
      searchQuery, 
      showModal, 
      editingTask, 
      totalTasks 
    } = this.state;

    const { auth } = this.props;

    if (loading && tasks.length === 0) {
      return <Loader />;
    }

    return (
      <div className="min-h-screen bg-gray-100">
        <Header 
          onAddTask={this.handleAddTask}
          onSearch={this.handleSearch}
          searchQuery={searchQuery}
        />
        
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600">{error}</p>
              </div>
            )}
            
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-gray-900">
                  Mes tâches ({totalTasks})
                </h2>
                {searchQuery && (
                  <span className="text-sm text-gray-500">
                    Recherche : "{searchQuery}"
                  </span>
                )}
              </div>
            </div>
            
            {loading ? (
              <Loader />
            ) : (
              <>
                <TaskList
                  tasks={tasks}
                  onEdit={this.handleEditTask}
                  onDelete={this.handleDeleteTask}
                  onToggleComplete={this.handleToggleComplete}
                />
                
                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => this.setState({ currentPage: page })}
                  />
                )}
              </>
            )}
          </div>
        </main>

        {showModal && (
          <TaskModal
            task={editingTask}
            onClose={this.handleModalClose}
            onSave={this.handleTaskSave}
          />
        )}
      </div>
    );
  }
}

export default withAuth(Dashboard);