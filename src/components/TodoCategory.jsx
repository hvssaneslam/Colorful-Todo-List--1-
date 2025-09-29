import React from 'react';
import { Plus, Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function TodoCategory({ category, onAddTodo, onToggleTodo, onDeleteTodo }) {
  const [isAdding, setIsAdding] = React.useState(false);
  const [newTodoText, setNewTodoText] = React.useState('');

  const handleAddTodo = () => {
    if (newTodoText.trim()) {
      onAddTodo(category.id, newTodoText.trim());
      setNewTodoText('');
      setIsAdding(false);
    }
  };

  const completedCount = category.todos.filter(todo => todo.completed).length;
  const totalCount = category.todos.length;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 min-h-[300px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: category.color }}
          >
            <span className="text-white text-xl">{category.icon}</span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{category.name}</h3>
            <p className="text-sm text-gray-500">{completedCount}/{totalCount} completed</p>
          </div>
        </div>
        <Button
          onClick={() => setIsAdding(true)}
          className="w-10 h-10 rounded-full p-0 shadow-lg"
          style={{ backgroundColor: category.color }}
        >
          <Plus className="w-5 h-5 text-white" />
        </Button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-100 rounded-full h-2 mb-6">
        <div 
          className="h-2 rounded-full transition-all duration-300"
          style={{ 
            backgroundColor: category.color,
            width: totalCount > 0 ? `${(completedCount / totalCount) * 100}%` : '0%'
          }}
        />
      </div>

      {/* Add Todo Input */}
      {isAdding && (
        <div className="flex gap-2 mb-4">
          <Input
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 border-2 rounded-xl"
            style={{ borderColor: category.color }}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
            autoFocus
          />
          <Button
            onClick={handleAddTodo}
            className="w-10 h-10 rounded-xl p-0"
            style={{ backgroundColor: category.color }}
          >
            <Check className="w-4 h-4 text-white" />
          </Button>
          <Button
            onClick={() => {
              setIsAdding(false);
              setNewTodoText('');
            }}
            variant="outline"
            className="w-10 h-10 rounded-xl p-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Todo List */}
      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {category.todos.map((todo) => (
          <div
            key={todo.id}
            className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 ${
              todo.completed 
                ? 'bg-gray-50 border-gray-200' 
                : 'bg-white border-gray-100 hover:border-gray-200'
            }`}
          >
            <button
              onClick={() => onToggleTodo(category.id, todo.id)}
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                todo.completed
                  ? 'border-gray-300 bg-gray-300'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{
                backgroundColor: todo.completed ? category.color : 'transparent',
                borderColor: todo.completed ? category.color : undefined
              }}
            >
              {todo.completed && <Check className="w-3 h-3 text-white" />}
            </button>
            <span 
              className={`flex-1 transition-all duration-200 ${
                todo.completed 
                  ? 'text-gray-500 line-through' 
                  : 'text-gray-900'
              }`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => onDeleteTodo(category.id, todo.id)}
              className="w-6 h-6 rounded-full bg-red-100 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-200 transition-all duration-200"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
        
        {category.todos.length === 0 && !isAdding && (
          <div className="text-center py-8 text-gray-400">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">{category.icon}</span>
            </div>
            <p>No tasks yet</p>
            <p className="text-sm">Tap + to add your first task</p>
          </div>
        )}
      </div>
    </div>
  );
}