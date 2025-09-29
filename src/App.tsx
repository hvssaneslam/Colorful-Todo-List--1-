import React from 'react';
import { TodoCategory, Category, Todo } from './components/TodoCategory';

export default function App() {
  const [categories, setCategories] = React.useState<Category[]>([
    {
      id: '1',
      name: 'Personal',
      color: '#FF6B6B',
      icon: '🏠',
      todos: [
        { id: '1-1', text: 'Call mom', completed: false },
        { id: '1-2', text: 'Buy groceries', completed: true },
        { id: '1-3', text: 'Read a book', completed: false },
      ]
    },
    {
      id: '2',
      name: 'Work',
      color: '#4ECDC4',
      icon: '💼',
      todos: [
        { id: '2-1', text: 'Finish project presentation', completed: false },
        { id: '2-2', text: 'Team meeting at 3 PM', completed: true },
        { id: '2-3', text: 'Code review', completed: false },
      ]
    },
    {
      id: '3',
      name: 'Health',
      color: '#45B7D1',
      icon: '💪',
      todos: [
        { id: '3-1', text: 'Morning workout', completed: true },
        { id: '3-2', text: 'Drink 8 glasses of water', completed: false },
        { id: '3-3', text: 'Take vitamins', completed: false },
      ]
    },
    {
      id: '4',
      name: 'Learning',
      color: '#96CEB4',
      icon: '📚',
      todos: [
        { id: '4-1', text: 'Complete React course', completed: false },
        { id: '4-2', text: 'Practice Spanish', completed: true },
        { id: '4-3', text: 'Watch design tutorials', completed: false },
      ]
    },
    {
      id: '5',
      name: 'Hobbies',
      color: '#FECA57',
      icon: '🎨',
      todos: [
        { id: '5-1', text: 'Paint landscape', completed: false },
        { id: '5-2', text: 'Practice guitar', completed: false },
        { id: '5-3', text: 'Photography walk', completed: true },
      ]
    },
    {
      id: '6',
      name: 'Travel',
      color: '#FF9FF3',
      icon: '✈️',
      todos: [
        { id: '6-1', text: 'Book flight tickets', completed: false },
        { id: '6-2', text: 'Research destinations', completed: true },
        { id: '6-3', text: 'Pack travel essentials', completed: false },
      ]
    }
  ]);

  const handleAddTodo = (categoryId: string, text: string) => {
    setCategories(prev => prev.map(category => 
      category.id === categoryId 
        ? {
            ...category,
            todos: [...category.todos, {
              id: `${categoryId}-${Date.now()}`,
              text,
              completed: false
            }]
          }
        : category
    ));
  };

  const handleToggleTodo = (categoryId: string, todoId: string) => {
    setCategories(prev => prev.map(category => 
      category.id === categoryId 
        ? {
            ...category,
            todos: category.todos.map(todo =>
              todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
            )
          }
        : category
    ));
  };

  const handleDeleteTodo = (categoryId: string, todoId: string) => {
    setCategories(prev => prev.map(category => 
      category.id === categoryId 
        ? {
            ...category,
            todos: category.todos.filter(todo => todo.id !== todoId)
          }
        : category
    ));
  };

  const totalTodos = categories.reduce((sum, category) => sum + category.todos.length, 0);
  const completedTodos = categories.reduce((sum, category) => 
    sum + category.todos.filter(todo => todo.completed).length, 0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                My Todo Lists
              </h1>
              <p className="text-gray-600 mt-1">
                {completedTodos} of {totalTodos} tasks completed
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0}%
              </div>
              <div className="text-sm text-gray-500">Complete</div>
            </div>
          </div>
          
          {/* Overall Progress Bar */}
          <div className="mt-4 w-full bg-white/50 rounded-full h-3">
            <div 
              className="h-3 rounded-full bg-black transition-all duration-500"
              style={{ 
                width: totalTodos > 0 ? `${(completedTodos / totalTodos) * 100}%` : '0%'
              }}
            />
          </div>
        </div>
      </div>

      {/* Todo Categories Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <TodoCategory
              key={category.id}
              category={category}
              onAddTodo={handleAddTodo}
              onToggleTodo={handleToggleTodo}
              onDeleteTodo={handleDeleteTodo}
            />
          ))}
        </div>

        {/* Empty State */}
        {categories.every(category => category.todos.length === 0) && (
          <div className="text-center py-16">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">✨</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">All done!</h3>
            <p className="text-gray-600">You have no pending tasks. Time to add some new goals!</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white/50 backdrop-blur-md border-t border-white/20 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center">
          <p className="text-gray-500 text-sm">
            Stay organized, stay productive! 🚀
          </p>
        </div>
      </div>
    </div>
  );
}