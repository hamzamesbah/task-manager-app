import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTasks, deleteTask } from '../services/api';

const Home = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('Tous');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const data = await getTasks();
            setTasks(data);
        } catch (error) {
            console.error('Erreur lors du chargement des tâches:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
            try {
                await deleteTask(id);
                setTasks(tasks.filter(task => task.id !== id));
            } catch (error) {
                console.error('Erreur lors de la suppression:', error);
            }
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Terminé':
                return 'bg-green-500/20 text-green-300 border-green-500/50';
            case 'En cours':
                return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
            case 'À faire':
                return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
            default:
                return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
        }
    };

    const filteredTasks = filter === 'Tous'
        ? tasks
        : tasks.filter(task => task.status === filter);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="glass-card p-8">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    Mes Tâches
                </h1>
                <p className="text-gray-300 text-lg">
                    Gérez vos tâches efficacement et restez organisé
                </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-3">
                {['Tous', 'À faire', 'En cours', 'Terminé'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilter(status)}
                        className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${filter === status
                                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                                : 'bg-white/10 text-gray-300 hover:bg-white/20'
                            }`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {/* Tasks Grid */}
            {filteredTasks.length === 0 ? (
                <div className="glass-card p-12 text-center">
                    <svg className="w-24 h-24 mx-auto mb-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <h3 className="text-2xl font-semibold text-gray-400 mb-2">Aucune tâche trouvée</h3>
                    <p className="text-gray-500 mb-6">Commencez par créer votre première tâche</p>
                    <Link to="/ajouter" className="btn-primary inline-block">
                        Créer une tâche
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTasks.map((task) => (
                        <div key={task.id} className="task-card group">
                            {/* Status Badge */}
                            <div className="flex items-center justify-between mb-4">
                                <span className={`px-4 py-1 rounded-full text-sm font-medium border ${getStatusColor(task.status)}`}>
                                    {task.status}
                                </span>
                                <span className="text-gray-500 text-sm">#{task.id}</span>
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-purple-400 transition-colors">
                                {task.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 mb-6 line-clamp-3">
                                {task.description || 'Aucune description'}
                            </p>

                            {/* Actions */}
                            <div className="flex gap-3">
                                <Link
                                    to={`/modifier/${task.id}`}
                                    className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-semibold py-2 px-4 rounded-lg transition-all duration-300 text-center border border-blue-500/50"
                                >
                                    Modifier
                                </Link>
                                <button
                                    onClick={() => handleDelete(task.id)}
                                    className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 font-semibold py-2 px-4 rounded-lg transition-all duration-300 border border-red-500/50"
                                >
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add Task Button (Floating) */}
            <Link
                to="/ajouter"
                className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group"
                title="Ajouter une tâche"
            >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
            </Link>
        </div>
    );
};

export default Home;
